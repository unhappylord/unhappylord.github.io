import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import YAML from 'yaml';
import sharp from 'sharp';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const revision = text => createHash('sha256').update(text).digest('hex');
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
export function ensure(condition, message, status = 400) {
  if (!condition) throw Object.assign(new Error(message), { status });
}
export async function resolveInside(relative, base = root) {
  const resolvedBase = await fs.realpath(base);
  const target = path.resolve(resolvedBase, relative);
  ensure(target.startsWith(resolvedBase + path.sep), '文件路径超出管理目录');
  let ancestor = target;
  while (true) {
    try {
      const actual = await fs.realpath(ancestor);
      ensure(actual === resolvedBase || actual.startsWith(resolvedBase + path.sep), '文件链接指向管理目录之外');
      return target;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      ancestor = path.dirname(ancestor);
    }
  }
}
export async function saveFile(relative, text, expected) {
  const target = await resolveInside(relative);
  let original;
  try { original = await fs.readFile(target, 'utf8'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  ensure(expected === (original === undefined ? null : revision(original)), '文件已在其他地方修改，请重新载入后再保存', 409);
  const backup = path.join(root, '.qa', 'console-backups', Date.now() + '-' + randomUUID(), relative);
  if (original !== undefined) {
    await fs.mkdir(path.dirname(backup), { recursive: true });
    await fs.writeFile(backup, original);
  }
  await fs.mkdir(path.dirname(target), { recursive: true });
  const temporary = target + '.' + randomUUID() + '.tmp';
  try {
    await fs.writeFile(temporary, text, { flag: 'wx' });
    // Recheck after the asynchronous backup to avoid overwriting editor changes.
    const current = await fs.readFile(target, 'utf8').catch(error => {
      if (error.code === 'ENOENT') return undefined;
      throw error;
    });
    ensure(current === original, '保存期间文件发生变化，请重新载入', 409);
    await fs.rename(temporary, target);
  } finally {
    await fs.unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error; });
  }
  return revision(text);
}

function literal(node) {
  if (ts.isStringLiteralLike(node) || ts.isNumericLiteral(node)) {
    return ts.isNumericLiteral(node) ? Number(node.text) : node.text;
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isObjectLiteralExpression(node)) {
    const entries = node.properties.map(property => {
      ensure(ts.isPropertyAssignment(property) && property.name && 'text' in property.name, '该配置含动态表达式，请在源码中编辑');
      return [property.name.text, literal(property.initializer)];
    });
    return Object.fromEntries(entries);
  }
  if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken) return -literal(node.operand);
  ensure(false, '该配置含动态表达式，请在源码中编辑');
}
async function configDocument(kind) {
  const relative = kind === 'albums' ? 'src/config.ts' : 'src/lib/music.ts';
  const source = await fs.readFile(path.join(root, relative), 'utf8');
  const tree = ts.createSourceFile(relative, source, ts.ScriptTarget.Latest, true);
  let initializer;
  for (const statement of tree.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText(tree) === kind) initializer = declaration.initializer;
    }
  }
  ensure(initializer, '找不到配置 ' + kind);
  return { relative, source, initializer, tree, value: literal(initializer), revision: revision(source) };
}
export async function getConfig(kind) {
  const document = await configDocument(kind);
  return { value: document.value, revision: document.revision };
}
function publicUrl(value) {
  ensure(typeof value === 'string', '资源路径必须是文字');
  ensure(!value || /^\/(?:images|music)\/[^\r\n]*$/.test(value) || /^https?:\/\//i.test(value), '请填写 /images/、/music/ 路径或 HTTP 图片地址');
}
export async function saveConfig(kind, value, expected) {
  const document = await configDocument(kind);
  ensure(document.revision === expected, '配置文件已变化，请重新载入', 409);
  if (kind === 'albums') {
    ensure(Array.isArray(value), '相册配置格式错误');
    const slugs = new Set();
    for (const album of value) {
      ensure(typeof album.slug === 'string' && /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(album.slug), '相册地址请用英文字母、数字和短横线');
      ensure(!slugs.has(album.slug), '相册地址重复');
      slugs.add(album.slug);
      ensure(typeof album.title === 'string' && album.title.trim(), '请填写相册名称');
      ensure(Array.isArray(album.photos), '请填写相册照片');
      ensure(!album.date || /^\d{4}-\d{2}-\d{2}$/.test(album.date) && !Number.isNaN(Date.parse(album.date)), '相册日期格式错误');
      publicUrl(album.cover || '');
      for (const photo of album.photos) publicUrl(photo.src);
    }
    // A console creation adds one slug and keeps every existing album.
    if (value.length === document.value.length + 1 && document.value.every(album => slugs.has(album.slug))) {
      const existing = new Set(document.value.map(album => album.slug));
      const addedIndex = value.findIndex(album => !existing.has(album.slug));
      if (addedIndex > 0) value.unshift(value.splice(addedIndex, 1)[0]);
    }
  } else {
    ensure(typeof value.title === 'string' && value.title.trim(), '请填写歌曲名称');
    ensure(typeof value.artist === 'string', '请填写歌手');
    for (const key of ['src', 'cover', 'lyrics']) publicUrl(value[key] || '');
  }
  const updated = document.source.slice(0, document.initializer.getStart(document.tree))
    + JSON.stringify(value, null, 2) + document.source.slice(document.initializer.end);
  return { revision: await saveFile(document.relative, updated, expected) };
}

const postBase = path.join(root, 'src/content/posts');
function validPostId(id) {
  ensure(typeof id === 'string' && id.endsWith('.md') && !id.includes('\\'), '文章路径错误');
}
export async function readPost(id) {
  validPostId(id);
  const filename = await resolveInside(id, postBase);
  const text = await fs.readFile(filename, 'utf8');
  const match = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  ensure(match, '文章缺少 YAML 信息头');
  const document = YAML.parseDocument(match[1]);
  ensure(!document.errors.length, '文章信息头格式错误');
  return { id, data: document.toJS(), body: match[2], revision: revision(text), document };
}
export async function listPosts() {
  const names = await fs.readdir(postBase, { recursive: true });
  const posts = [];
  for (const name of names.filter(name => name.endsWith('.md'))) {
    const id = name.split(path.sep).join('/');
    try {
      const post = await readPost(id);
      posts.push({ id, data: post.data });
    } catch (error) { posts.push({ id, error: error.message, data: { title: id } }); }
  }
  return posts.sort((a, b) => String(b.data.date || '').localeCompare(String(a.data.date || '')));
}
export async function savePost(input) {
  const post = await readPost(input.id);
  ensure(post.revision === input.revision, '文章已在其他地方修改，请重新载入', 409);
  const data = input.data;
  ensure(typeof data.title === 'string' && data.title.trim(), '请填写标题');
  ensure(typeof data.description === 'string', '请填写摘要');
  ensure(['article', 'shuoshuo'].includes(data.type), '内容类型错误');
  ensure(/^\d{4}-\d{2}-\d{2}$/.test(data.date) && !Number.isNaN(Date.parse(data.date)), '日期格式错误');
  ensure(Array.isArray(data.tags) && data.tags.every(tag => typeof tag === 'string'), '标签格式错误');
  ensure(typeof data.draft === 'boolean' && typeof input.body === 'string', '文章内容格式错误');
  publicUrl(data.cover || '');
  for (const key of ['title', 'description', 'date', 'type', 'tags', 'draft', 'cover']) post.document.set(key, data[key]);
  const text = '---\n' + post.document.toString() + '---\n' + input.body;
  return { revision: await saveFile(path.relative(root, path.join(postBase, post.id)), text, input.revision) };
}

export async function listMedia() {
  const files = [];
  for (const folder of ['images', 'music']) {
    const base = path.join(root, 'public', folder);
    for (const name of await fs.readdir(base, { recursive: true })) {
      if (!/\.(webp|png|jpe?g|gif|m4a|mp3|ogg|wav|lrc)$/i.test(name)) continue;
      const filename = await resolveInside(name, base);
      const info = await fs.stat(filename);
      if (info.isFile()) files.push({ url: '/' + folder + '/' + name.split(path.sep).join('/'), bytes: info.size });
    }
  }
  return files;
}
export async function uploadMedia(input) {
  ensure(typeof input.folder === 'string' && /^(images\/(posts|albums|site|backgrounds)(\/[^<>:"|?*\\]+)?|music)$/.test(input.folder), '上传目录错误');
  ensure(typeof input.name === 'string' && input.name && !/[<>:"/\\|?*\x00-\x1f]/.test(input.name) && !/[. ]$/.test(input.name), '文件名称错误');
  const ext = path.extname(input.name).toLowerCase();
  ensure(/\.(png|jpe?g|webp|gif|m4a|mp3|ogg|wav|lrc)$/.test(ext), '不支持该文件格式');
  ensure(typeof input.base64 === 'string', '缺少上传内容');
  const original = Buffer.from(input.base64, 'base64');
  ensure(original.length > 0 && original.length <= 30 * 1024 * 1024, '单个文件最大 30 MB');
  let data = original;
  let name = input.name;
  if (input.compress && /\.(png|jpe?g|webp)$/i.test(ext)) {
    const metadata = await sharp(original).metadata();
    if ((metadata.pages || 1) === 1) {
      const optimized = await sharp(original).rotate().webp({ quality: 85, effort: 5 }).toBuffer();
      if (optimized.length < original.length) {
        data = optimized;
        name = path.parse(name).name + '.webp';
      }
    }
  }
  const base = path.join(root, 'public');
  let target = await resolveInside(input.folder + '/' + name, base);
  try {
    await fs.access(target);
    name = path.parse(name).name + '-' + randomUUID().slice(0, 8) + path.extname(name);
    target = await resolveInside(input.folder + '/' + name, base);
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await fs.mkdir(path.dirname(target), { recursive: true });
  if (data !== original) {
    const backup = path.join(root, '.qa/console-backups', randomUUID(), input.name);
    await fs.mkdir(path.dirname(backup), { recursive: true });
    await fs.writeFile(backup, original, { flag: 'wx' });
  }
  await fs.writeFile(target, data, { flag: 'wx' });
  return { url: '/' + input.folder + '/' + name, before: original.length, after: data.length };
}
