import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  root, ensure, revision, today, resolveInside, saveFile,
  listPosts, readPost, savePost, getConfig, saveConfig, listMedia, uploadMedia,
} from './data.mjs';

const assets = path.dirname(fileURLToPath(import.meta.url));
const mime = { '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.lrc': 'text/plain' };
const astro = path.join(root, 'node_modules/astro/bin/astro.mjs');
const node = process.execPath;

export async function createConsole({ port = 4960, open = true } = {}) {
  const token = randomBytes(32).toString('hex');
  let busy = false;
  let preview;
  const job = { running: false, name: '', log: '', success: null };
  const log = text => { job.log = (job.log + text).slice(-180000); };
  function run(file, args, streamed = false) {
    return new Promise((resolve, reject) => {
      const child = spawn(file, args, { cwd: root, windowsHide: true, env: { ...process.env, FORCE_COLOR: '0' } });
      let output = '';
      child.stdout.on('data', data => { output += data.toString(); if (streamed) log(data.toString()); });
      child.stderr.on('data', data => { output += data.toString(); if (streamed) log(data.toString()); });
      child.on('error', reject);
      child.on('close', code => {
        if (code === 0) resolve(output);
        else reject(new Error(output.trim() || '命令退出，代码 ' + code));
      });
    });
  }
  async function gitStatus() {
    const [branch, status, upstream] = await Promise.all([
      run('git', ['branch', '--show-current']),
      run('git', ['-c', 'core.quotepath=false', 'status', '--short']),
      run('git', ['status', '--short', '--branch']),
    ]);
    return { branch: branch.trim(), status, summary: upstream.split('\n')[0] };
  }
  async function launchJob(action, input) {
    ensure(!job.running, '已有操作正在运行，请等待完成', 409);
    ensure(['check', 'build', 'publish'].includes(action), '未知操作');
    let branch;
    if (action === 'publish') {
      ensure(input.confirm === true && typeof input.message === 'string' && input.message.trim(), '请填写提交说明并确认上传');
      branch = (await run('git', ['branch', '--show-current'])).trim();
      ensure(branch && !branch.startsWith('-'), '请先切换到正常的 Git 分支');
    }
    job.running = true;
    job.name = { check: '检查网站', build: '检查并构建', publish: '提交并上传' }[action];
    job.log = '';
    job.success = null;
    void (async () => {
      try {
        log('正在检查内容和类型…\n');
        await run(node, [astro, 'check'], true);
        if (action !== 'check') {
          log('\n正在生成网站…\n');
          await run(node, [astro, 'build'], true);
        }
        if (action === 'publish') {
          ensure((await run('git', ['branch', '--show-current'])).trim() === branch, '操作期间分支已变化，请重新确认上传');
          await run('git', ['add', '--all'], true);
          const changes = await run('git', ['diff', '--cached', '--name-only']);
          if (changes.trim()) await run('git', ['commit', '-m', input.message.trim()], true);
          else log('\n没有新的文件改动，将推送尚未上传的提交。\n');
          await run('git', ['push', 'origin', branch], true);
          log('\n源码上传成功，GitHub Pages 的部署结果请在 Actions 中查看。\n');
        }
        job.success = true;
        log('\n操作完成。\n');
      } catch (error) {
        job.success = false;
        log('\n操作停止：' + error.message + '\n修复后可以重试，已有本地提交会保留。\n');
      } finally { job.running = false; }
    })();
    return job;
  }
  async function startPreview() {
    if (preview && preview.exitCode === null) return { url: 'http://127.0.0.1:4321/' };
    try {
      const response = await fetch('http://127.0.0.1:4321/', { signal: AbortSignal.timeout(1500) });
      ensure(response.ok, '4321 端口上的预览服务返回错误，请查看原预览终端');
      return { url: 'http://127.0.0.1:4321/', reused: true };
    } catch (error) {
      if (error.status) throw error;
    }
    preview = spawn(node, [astro, 'dev', '--host', '127.0.0.1', '--port', '4321'], {
      cwd: root, windowsHide: true, stdio: 'ignore',
    });
    let failed = false;
    preview.on('error', () => { failed = true; });
    for (let attempt = 0; attempt < 30; attempt++) {
      ensure(!failed && preview.exitCode === null, '预览启动失败，请先检查依赖');
      await new Promise(resolve => setTimeout(resolve, 300));
      try {
        const response = await fetch('http://127.0.0.1:4321/', { signal: AbortSignal.timeout(1000) });
        if (response.ok) return { url: 'http://127.0.0.1:4321/' };
      } catch { /* Wait until Astro has started. */ }
    }
    throw new Error('预览仍未就绪，请稍后重试');
  }
  async function stopPreview() {
    if (!preview || preview.exitCode !== null) return { stopped: false, message: '当前预览由外部终端启动，请在原终端按 Ctrl+C 关闭。' };
    if (process.platform === 'win32') await run('taskkill', ['/PID', String(preview.pid), '/T', '/F']);
    else preview.kill('SIGTERM');
    preview = undefined;
    return { stopped: true, message: '控制台启动的预览已关闭。' };
  }
  async function body(request) {
    const parts = [];
    let size = 0;
    for await (const chunk of request) {
      size += chunk.length;
      ensure(size <= 44 * 1024 * 1024, '请求过大');
      parts.push(chunk);
    }
    try { return JSON.parse(Buffer.concat(parts).toString('utf8')); }
    catch { throw new Error('请求内容不是有效的 JSON'); }
  }
  async function route(url, input) {
    switch (url.pathname) {
      case '/api/state': return { posts: await listPosts(), git: await gitStatus(), today: today(), job };
      case '/api/post': {
        const { document, ...post } = await readPost(url.searchParams.get('id'));
        return post;
      }
      case '/api/save-post': return savePost(input);
      case '/api/new-post': {
        ensure(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug || ''), '文件名请使用小写英文、数字、短横线');
        ensure(['article', 'shuoshuo'].includes(input.type), '类型错误');
        ensure(typeof input.title === 'string' && input.title.trim(), '请填写标题');
        await run(node, ['scripts/new-post.mjs', input.slug, input.title, input.type]);
        const { document, ...post } = await readPost(input.slug + '.md');
        return post;
      }
      case '/api/config': {
        const kind = input?.kind || url.searchParams.get('kind');
        ensure(['albums', 'music'].includes(kind), '配置类型错误');
        return input ? saveConfig(kind, input.value, input.revision) : getConfig(kind);
      }
      case '/api/media': return listMedia();
      case '/api/upload': return uploadMedia(input);
      case '/api/lyrics': {
        const relative = input?.path || url.searchParams.get('path');
        ensure(typeof relative === 'string' && relative.startsWith('/music/') && relative.endsWith('.lrc'), '歌词请放在 /music/ 下');
        const target = await resolveInside(relative.slice(1), path.join(root, 'public'));
        if (input) {
          ensure(typeof input.text === 'string', '歌词格式错误');
          return { revision: await saveFile(path.relative(root, target), input.text, input.revision) };
        }
        const text = await fs.readFile(target, 'utf8').catch(error => {
          if (error.code === 'ENOENT') return null;
          throw error;
        });
        return { text: text || '', revision: text === null ? null : revision(text) };
      }
      case '/api/job': return input ? launchJob(input.action, input) : job;
      case '/api/preview': return startPreview();
      case '/api/stop-preview': return stopPreview();
      default: throw Object.assign(new Error('找不到这个操作'), { status: 404 });
    }
  }
  const server = http.createServer(async (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Content-Security-Policy', "frame-ancestors 'none'");
    try {
      const host = request.headers.host;
      ensure(host === '127.0.0.1:' + server.address().port, '请通过控制台的本机地址访问', 403);
      const url = new URL(request.url, 'http://' + host);
      if (url.pathname.startsWith('/api/')) {
        ensure(request.headers['x-console-token'] === token, '控制台授权已失效，请重新打开启动窗口里的网址', 403);
        ensure(!request.headers.origin || request.headers.origin === 'http://' + host, '请求来源错误', 403);
        ensure(['GET', 'POST'].includes(request.method), '不支持该请求方法', 405);
        const write = request.method === 'POST';
        const readOnly = ['/api/state', '/api/post', '/api/media'];
        const writeOnly = ['/api/save-post', '/api/new-post', '/api/upload', '/api/preview', '/api/stop-preview'];
        ensure(!(write && readOnly.includes(url.pathname)) && !(!write && writeOnly.includes(url.pathname)), '请求方法错误', 405);
        if (write) ensure(!busy && !job.running, '有其他操作正在运行，请稍后重试', 409);
        const input = write ? await body(request) : undefined;
        // Check again after reading uploads so simultaneous requests cannot bypass the lock.
        if (write) { ensure(!busy && !job.running, '有其他操作正在运行', 409); busy = true; }
        let result;
        try {
          result = await route(url, input);
        } finally { if (write) busy = false; }
        response.setHeader('Content-Type', 'application/json; charset=utf-8');
        response.end(JSON.stringify(result));
        return;
      }
      ensure(request.method === 'GET', '请求方法错误', 405);
      if (url.pathname === '/') {
        const html = await fs.readFile(path.join(assets, 'index.html'), 'utf8');
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(html.replace('__CONSOLE_TOKEN__', token));
      } else if (['/app.js', '/style.css'].includes(url.pathname)) {
        response.setHeader('Content-Type', mime[path.extname(url.pathname)] + '; charset=utf-8');
        response.end(await fs.readFile(path.join(assets, url.pathname.slice(1))));
      } else if (url.pathname === '/media') {
        const relative = url.searchParams.get('path');
        ensure(typeof relative === 'string' && /^\/(images|music)\//.test(relative), '资源路径错误');
        const filename = await resolveInside(relative.slice(1), path.join(root, 'public'));
        const type = mime[path.extname(filename).toLowerCase()];
        ensure(type, '不支持的资源类型');
        response.setHeader('Content-Type', type);
        response.end(await fs.readFile(filename));
      } else {
        response.writeHead(404);
        response.end('Not found');
      }
    } catch (error) {
      response.statusCode = error.status || (error.code === 'ENOENT' ? 404 : 400);
      response.setHeader('Content-Type', 'application/json; charset=utf-8');
      response.end(JSON.stringify({ error: error.message }));
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  if (open && process.platform === 'win32') {
    const opener = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { windowsHide: true, stdio: 'ignore' });
    opener.on('error', () => {});
  }
  return { server, url, close: async () => {
    if (preview) await stopPreview();
    await new Promise(resolve => server.close(resolve));
  } };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let instance;
  for (let port = 4960; port < 4970; port++) {
    try { instance = await createConsole({ port, open: !process.argv.includes('--no-open') }); break; }
    catch (error) { if (error.code !== 'EADDRINUSE') throw error; }
  }
  ensure(instance, '4960–4969 端口均被占用，请关闭已有控制台');
  console.log('\n不怡の小屋 · 本地管理台\n' + instance.url + '\n关闭此窗口或按 Ctrl+C 退出控制台。\n');
  process.once('SIGINT', async () => { await instance.close(); process.exit(0); });
  process.once('SIGTERM', async () => { await instance.close(); process.exit(0); });
}
