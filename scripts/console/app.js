export {};

const token = document.querySelector('meta[name=console-token]').content;
const content = document.querySelector('#content');
const notice = document.querySelector('#notice');
const titles = { overview: '总览', posts: '文章与说说', albums: '相册', media: '素材库', music: '音乐与歌词', publish: '检查与发布' };
let tab = 'overview';
let state;
let dirty = false;
let albums;
let music;
let lyricsFile;
let poll;
const mediaPreferences = { folder: 'images/posts/new-note', compress: true, query: '' };
const mediaFolderKey = 'little-home-console-upload-folder';
try {
  mediaPreferences.folder = localStorage.getItem(mediaFolderKey) || mediaPreferences.folder;
} catch { /* Keep the in-page preference when browser storage is unavailable. */ }
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const mediaUrl = url => /^https?:\/\//i.test(url || '') ? url : '/media?path=' + encodeURIComponent(url || '');
const field = (name, label, value = '', type = 'text') => `<label>${label}<input name="${name}" type="${type}" value="${escapeHtml(value)}"></label>`;
const preview = url => url ? `<img class="image-preview" src="${escapeHtml(mediaUrl(url))}" alt="封面预览">` : '';
const dateText = value => String(value || '').slice(0, 10);
const postStatus = post => post.draft ? '草稿' : dateText(post.date) > state.today ? '待日期发布' : '已发布';

async function api(url, data) {
  const response = await fetch(url, {
    method: data === undefined ? 'GET' : 'POST',
    headers: { 'X-Console-Token': token, 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || '操作失败');
  return result;
}
function notify(message, error = false) {
  notice.hidden = false;
  notice.classList.toggle('error', error);
  notice.textContent = message;
}
function report(error) { notify(error.message || String(error), true); }
function listen(selector, event, handler) {
  document.querySelectorAll(selector).forEach(element => element.addEventListener(event, async e => {
    try { await handler(e, element); } catch (error) { report(error); }
  }));
}
function watchForm() {
  content.querySelectorAll('input,textarea,select').forEach(element => {
    element.addEventListener('input', () => { dirty = true; });
  });
}
function canLeave() { return !dirty || confirm('有尚未保存的编辑，确定离开当前页面吗？'); }
async function navigate(next, force = false) {
  if (!force && !canLeave()) return;
  clearTimeout(poll);
  dirty = false;
  tab = next;
  document.querySelector('#page-title').textContent = titles[next];
  document.querySelectorAll('[data-tab]').forEach(button => button.classList.toggle('active', button.dataset.tab === next));
  content.innerHTML = '<p class="muted">正在读取…</p>';
  state = await api('/api/state');
  await ({ overview: showOverview, posts: showPosts, albums: showAlbums, media: showMedia, music: showMusic, publish: showPublish })[next]();
}
function table(posts) {
  if (!posts.length) return '<p class="empty">还没有内容，写一点新的吧。</p>';
  return `<div class="table-wrap"><table><thead><tr><th>标题</th><th>栏目</th><th>日期</th><th>状态</th></tr></thead><tbody>${posts.map(post => `
    <tr><td><button class="title-link" data-edit-post="${escapeHtml(post.id)}">${escapeHtml(post.data.title || post.id)}</button>
    ${post.error ? `<small>${escapeHtml(post.error)}</small>` : ''}</td>
    <td>${post.data.type === 'shuoshuo' ? '说说' : '归档'}</td><td>${escapeHtml(dateText(post.data.date))}</td>
    <td><span class="badge ${post.data.draft ? 'draft' : ''}">${postStatus(post.data)}</span></td></tr>`).join('')}</tbody></table></div>`;
}
function bindPostLinks() { listen('[data-edit-post]', 'click', (_, button) => editPost(button.dataset.editPost)); }
async function showOverview() {
  const albumConfig = await api('/api/config?kind=albums');
  const drafts = state.posts.filter(post => post.data.draft).length;
  content.innerHTML = `
    <section class="card welcome"><h2>今天，给小屋添一点新故事。</h2><p>从一篇笔记、一段日常，或者一组照片开始。</p>
    <div class="actions"><button class="primary" data-create-post>写一篇新内容</button><button class="quiet" data-go="albums">整理相册</button></div></section>
    <div class="stats">${[[state.posts.filter(post => post.data.type !== 'shuoshuo').length, '篇归档'], [state.posts.filter(post => post.data.type === 'shuoshuo').length, '条说说'], [albumConfig.value.length, '本相册'], [drafts, '份草稿']].map(([count, label]) => `<div class="stat"><strong>${count}</strong><span>${label}</span></div>`).join('')}</div>
    <section class="card"><div class="section-head"><h2>最近的内容</h2><button class="quiet" data-go="posts">查看全部</button></div>${table(state.posts.slice(0, 6))}</section>
    <section class="card"><div class="section-head"><h2>本地修改</h2><span class="badge">${escapeHtml(state.git.summary)}</span></div><pre>${escapeHtml(state.git.status || '工作区干净')}</pre></section>`;
  bindCommon();
  bindPostLinks();
}
function bindCommon() {
  listen('[data-go]', 'click', (_, button) => navigate(button.dataset.go));
  listen('[data-create-post]', 'click', () => document.querySelector('#new-post-dialog').showModal());
}
async function showPosts() {
  content.innerHTML = `<div class="section-head"><p class="muted">文章与说说保存在 src/content/posts。</p><button class="primary" data-create-post>新建内容</button></div>
    <section class="card"><div class="filters"><input id="post-filter" placeholder="搜索标题或标签"><select id="type-filter" style="width:130px"><option value="">全部栏目</option value="article">归档</option><option value="shuoshuo">说说</option></select></div><div id="post-results"></div></section>`;
  const filter = () => {
    const query = document.querySelector('#post-filter').value.toLowerCase();
    const type = document.querySelector('#type-filter').value;
    document.querySelector('#post-results').innerHTML = table(state.posts.filter(post =>
      (!type || (post.data.type || 'article') === type) && (post.data.title + ' ' + (post.data.tags || []).join(' ')).toLowerCase().includes(query)));
    bindPostLinks();
  };
  listen('#post-filter,#type-filter', 'input', filter);
  filter();
  bindCommon();
}
async function editPost(id) {
  if (!canLeave()) return;
  const post = await api('/api/post?id=' + encodeURIComponent(id));
  tab = 'posts';
  document.querySelector('#page-title').textContent = '编辑内容';
  content.innerHTML = `<div class="section-head"><button class="quiet" data-go="posts">← 内容列表</button><small>${escapeHtml(post.id)}</small></div>
    <form id="post-editor"><div class="two-col"><section class="card">
    ${preview(post.data.cover)}${field('title', '标题', post.data.title)}
    <label>摘要<textarea name="description" rows="3">${escapeHtml(post.data.description)}</textarea></label>
    <div class="form-grid">${field('date', '发布日期', dateText(post.data.date), 'date')}
    <label>栏目<select name="type"><option value="article">归档</option><option value="shuoshuo">说说</option></select></label></div>
    ${field('tags', '标签，用逗号分隔', (post.data.tags || []).join(', '))}
    ${field('cover', '封面路径', post.data.cover)}
    <label class="check"><input type="checkbox" name="draft" ${post.data.draft ? 'checked' : ''}>保存为草稿</label>
    <button class="primary" type="submit">保存到本地</button>
    <p class="muted" style="margin-top:16px">图片可以在素材库上传，复制路径后填入封面或正文。</p>
    </section><section class="card"><h2>Markdown 正文</h2><textarea class="markdown" name="body" aria-label="Markdown 正文">${escapeHtml(post.body)}</textarea></section></div></form>`;
  document.querySelector('#post-editor [name=type]').value = post.data.type || 'article';
  dirty = false;
  watchForm();
  bindCommon();
  listen('#post-editor', 'submit', async event => {
    event.preventDefault();
    const form = event.target.elements;
    const data = {
      title: form.title.value, description: form.description.value, date: form.date.value,
      type: form.type.value, tags: form.tags.value.split(/[,，]/).map(s => s.trim()).filter(Boolean),
      draft: form.draft.checked, cover: form.cover.value.trim(),
    };
    const saved = await api('/api/save-post', { id: post.id, data, body: form.body.value, revision: post.revision });
    post.revision = saved.revision;
    dirty = false;
    notify('已保存到本地。确认预览效果后，可在“检查与发布”上传。');
  });
}

async function showAlbums() {
  albums = await api('/api/config?kind=albums');
  content.innerHTML = `<div class="section-head"><p class="muted">照片按相册中的顺序展示。</p><button class="primary" id="new-album">新建相册</button></div>
    <div class="album-list">${albums.value.map((album, index) => `<button class="album-tile" data-album="${index}">
      ${album.cover || album.photos[0]?.src
        ? `<img src="${escapeHtml(mediaUrl(album.cover || album.photos[0].src))}" alt="" loading="lazy">`
        : '<div class="media-file">暂无照片</div>'}
      <h3>${escapeHtml(album.title)}</h3><small>${album.photos.length} 张照片 · ${escapeHtml(album.date || '未设置日期')}</small></button>`).join('')}</div>`;
  listen('[data-album]', 'click', (_, button) => editAlbum(Number(button.dataset.album)));
  listen('#new-album', 'click', () => {
    albums.value.push({ slug: '', title: '', date: state.today, description: '', cover: '', photos: [] });
    editAlbum(albums.value.length - 1);
    dirty = true;
  });
}
function editAlbum(index) {
  const album = albums.value[index];
  content.innerHTML = `<div class="section-head"><button class="quiet" data-go="albums">← 相册列表</button><span class="badge">${album.photos.length} 张照片</span></div>
    <form id="album-editor"><section class="card"><div class="form-grid">
      ${field('title', '相册名称', album.title)}${field('slug', '相册地址（英文、数字、短横线）', album.slug)}
      ${field('date', '发布日期', album.date, 'date')}${field('cover', '封面路径，留空使用第一张照片', album.cover)}
      <label class="wide">描述<textarea name="description" rows="2">${escapeHtml(album.description)}</textarea></label>
    </div><button class="primary" type="submit">保存相册配置</button></section></form>
    <section class="card"><div class="section-head"><h2>照片顺序</h2><label class="secondary" style="margin:0;cursor:pointer">上传并加入照片<input id="album-upload" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden></label></div>
    <p class="muted">上传图片自动压缩，加入列表后点击“保存相册配置”。移出只影响相册列表。</p>
    <div class="photo-list">${album.photos.map((photo, position) => `<div class="photo"><img src="${escapeHtml(mediaUrl(photo.src))}" alt="" loading="lazy">
      <div class="photo-bar"><small>${position + 1}</small><div><button class="quiet" data-move="-1" data-photo="${position}" ${position === 0 ? 'disabled' : ''} title="前移" type="button">↑</button>
      <button class="quiet" data-move="1" data-photo="${position}" ${position === album.photos.length - 1 ? 'disabled' : ''} title="后移" type="button">↓</button>
      <button class="danger" data-remove-photo="${position}" type="button">移出</button></div></div></div>`).join('')}</div>
    <label style="margin-top:20px">添加已有图片路径，每行一张<textarea id="album-paths" rows="3" placeholder="/images/albums/相册名/1.webp"></textarea></label><button class="quiet" id="append-paths">加入已有图片</button></section>`;
  const capture = () => {
    const form = document.querySelector('#album-editor').elements;
    for (const key of ['title', 'slug', 'date', 'cover', 'description']) album[key] = form[key].value.trim();
  };
  watchForm();
  bindCommon();
  listen('#album-editor', 'submit', async event => {
    event.preventDefault();
    capture();
    const saved = await api('/api/config', { kind: 'albums', value: albums.value, revision: albums.revision });
    albums.revision = saved.revision;
    dirty = false;
    notify('相册已保存到本地。');
  });
  listen('[data-move]', 'click', (_, button) => {
    capture();
    const from = Number(button.dataset.photo), to = from + Number(button.dataset.move);
    [album.photos[from], album.photos[to]] = [album.photos[to], album.photos[from]];
    dirty = true;
    editAlbum(index);
  });
  listen('[data-remove-photo]', 'click', (_, button) => {
    capture();
    album.photos.splice(Number(button.dataset.removePhoto), 1);
    dirty = true;
    editAlbum(index);
  });
  listen('#append-paths', 'click', () => {
    capture();
    const paths = document.querySelector('#album-paths').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    for (const src of paths) if (!album.photos.some(photo => photo.src === src)) album.photos.push({ src });
    dirty = true;
    editAlbum(index);
  });
  listen('#album-upload', 'change', async event => {
    capture();
    if (!album.slug) throw new Error('请先填写相册地址，再上传照片');
    const uploaded = await uploadFiles(event.target.files, 'images/albums/' + album.slug, true);
    album.photos.push(...uploaded.map(file => ({ src: file.url })));
    dirty = true;
    editAlbum(index);
  });
}

async function uploadFiles(files, folder, compress) {
  const result = [];
  for (const file of files) {
    if (file.size > 30 * 1024 * 1024) throw new Error(file.name + ' 超过 30 MB');
    notify('正在上传 ' + file.name + '（' + (result.length + 1) + '/' + files.length + '）');
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    try {
      result.push(await api('/api/upload', { folder, name: file.name, base64, compress }));
    } catch (error) {
      notify(error.message + '。已完成的 ' + result.length + ' 个文件可以在素材库查看。', true);
      return result;
    }
  }
  const before = result.reduce((sum, file) => sum + file.before, 0), after = result.reduce((sum, file) => sum + file.after, 0);
  notify('已上传 ' + result.length + ' 个文件，' + (before / 1048576).toFixed(1) + ' MB → ' + (after / 1048576).toFixed(1) + ' MB');
  return result;
}
async function showMedia() {
  const files = await api('/api/media');
  content.innerHTML = `<section class="card"><h2>添加素材</h2>
    <div class="form-grid">${field('folder', '保存目录（相对于 public）', mediaPreferences.folder)}
    <label>选择文件<input type="file" id="media-upload" multiple accept=".jpg,.jpeg,.png,.webp,.gif,.m4a,.mp3,.ogg,.wav,.lrc"></label></div>
    <label class="check"><input id="compress-upload" type="checkbox" ${mediaPreferences.compress ? 'checked' : ''}>图片自动压缩为高质量 WebP，保留分辨率</label>
    <small>文章图片用 images/posts/文章文件名，相册图片用 images/albums/相册名，音频与歌词用 music。</small></section>
    <div class="filters"><input id="media-search" placeholder="搜索路径或文件名" value="${escapeHtml(mediaPreferences.query)}"><small id="media-count"></small></div><div class="media-grid" id="media-results"></div>`;
  const filter = () => {
    const query = document.querySelector('#media-search').value.toLowerCase();
    mediaPreferences.query = document.querySelector('#media-search').value;
    const selected = files.filter(file => file.url.toLowerCase().includes(query));
    document.querySelector('#media-count').textContent = selected.length + ' 个文件，最多显示前 120 个';
    document.querySelector('#media-results').innerHTML = selected.slice(0, 120).map(file => `<div class="photo">
      ${/\.(webp|png|jpe?g|gif)$/i.test(file.url) ? `<img src="${escapeHtml(mediaUrl(file.url))}" loading="lazy" alt="">` : '<div class="media-file">♫</div>'}
      <span class="media-path" title="${escapeHtml(file.url)}">${escapeHtml(file.url)}</span><div class="photo-bar"><small>${(file.bytes / 1024).toFixed(0)} KB</small><button class="quiet" data-copy="${escapeHtml(file.url)}">复制路径</button></div></div>`).join('');
    listen('[data-copy]', 'click', async (_, button) => { await navigator.clipboard.writeText(button.dataset.copy); notify('路径已复制。'); });
  };
  listen('#media-search', 'input', filter);
  listen('[name=folder]', 'input', event => {
    mediaPreferences.folder = event.target.value;
    try { localStorage.setItem(mediaFolderKey, mediaPreferences.folder); }
    catch { /* The current page still remembers the directory. */ }
  });
  listen('#compress-upload', 'change', event => { mediaPreferences.compress = event.target.checked; });
  filter();
  listen('#media-upload', 'change', async event => {
    await uploadFiles(event.target.files, mediaPreferences.folder.trim(), mediaPreferences.compress);
    if (tab === 'media') await showMedia();
  });
}

async function showMusic() {
  music = await api('/api/config?kind=music');
  const song = music.value;
  content.innerHTML = `<div class="two-col"><form id="music-editor" class="card"><h2>当前歌曲</h2>${preview(song.cover)}
    ${field('title', '歌名', song.title)}${field('artist', '歌手', song.artist)}
    ${field('cover', '封面图片路径', song.cover)}${field('src', '音频路径', song.src)}${field('lyrics', 'LRC 歌词路径', song.lyrics)}
    <button class="primary" type="submit">保存音乐配置</button>
    <label style="margin-top:22px">上传音频、封面或歌词<input id="music-upload" type="file" accept=".jpg,.jpeg,.png,.webp,.m4a,.mp3,.ogg,.wav,.lrc"></label>
    <small>当前播放器配置一首歌曲。上传后对应路径自动填入表单，再保存配置。</small>
    </form><section class="card"><div class="section-head"><h2>LRC 歌词</h2><button class="quiet" id="load-lyrics">读取文件</button></div>
    <textarea id="lyrics-text" class="markdown" aria-label="LRC 歌词"></textarea><div class="actions" style="margin-top:14px"><button class="primary" id="save-lyrics">保存歌词文件</button></div>
    <p class="muted" style="margin-top:14px">每行使用 [分:秒.百分秒]歌词 格式。整体提前一秒可以填写 [offset:1000]。</p></section></div>`;
  watchForm();
  dirty = false;
  const loadLyrics = async () => {
    const path = document.querySelector('#music-editor [name=lyrics]').value.trim();
    if (!path) { lyricsFile = undefined; return; }
    lyricsFile = { path, ...await api('/api/lyrics?path=' + encodeURIComponent(path)) };
    document.querySelector('#lyrics-text').value = lyricsFile.text;
  };
  await loadLyrics();
  listen('#load-lyrics', 'click', async () => {
    if (confirm('重新读取会替换歌词编辑框中的内容，继续吗？')) await loadLyrics();
  });
  listen('#music-editor', 'submit', async event => {
    event.preventDefault();
    const form = event.target.elements;
    const value = { ...music.value };
    for (const key of ['title', 'artist', 'cover', 'src', 'lyrics']) value[key] = form[key].value.trim();
    const saved = await api('/api/config', { kind: 'music', value, revision: music.revision });
    music = { value, revision: saved.revision };
    dirty = Boolean(lyricsFile && document.querySelector('#lyrics-text').value !== lyricsFile.text);
    notify('音乐配置已保存，刷新博客预览后生效。歌词编辑框请单独保存。');
  });
  listen('#save-lyrics', 'click', async () => {
    const path = document.querySelector('#music-editor [name=lyrics]').value.trim();
    if (!lyricsFile || lyricsFile.path !== path) throw new Error('请先读取当前路径的歌词文件');
    const saved = await api('/api/lyrics', { path, text: document.querySelector('#lyrics-text').value, revision: lyricsFile.revision });
    lyricsFile.revision = saved.revision;
    lyricsFile.text = document.querySelector('#lyrics-text').value;
    dirty = ['title', 'artist', 'cover', 'src', 'lyrics'].some(key =>
      document.querySelector('#music-editor [name=' + key + ']').value.trim() !== music.value[key]);
    notify('歌词文件已保存。');
  });
  listen('#music-upload', 'change', async event => {
    const [file] = await uploadFiles(event.target.files, 'music', false);
    if (!file) return;
    const key = /\.lrc$/i.test(file.url) ? 'lyrics' : /\.(png|jpe?g|webp)$/i.test(file.url) ? 'cover' : 'src';
    document.querySelector('#music-editor [name=' + key + ']').value = file.url;
    dirty = true;
    notify('已上传并填入路径，请保存音乐配置。');
  });
}

async function showPublish() {
  content.innerHTML = `<section class="card"><div class="section-head"><h2>网站检查</h2><span class="badge">${escapeHtml(state.git.summary)}</span></div>
    <div class="actions"><button class="secondary" data-job="check">检查内容和类型</button><button class="secondary" data-job="build">检查并构建网站</button><button class="quiet" id="stop-preview">关闭控制台启动的预览</button></div></section>
    <section class="card"><h2>提交到 GitHub</h2><pre>${escapeHtml(state.git.status || '工作区干净，仍可推送尚未上传的提交。')}</pre>
    ${field('commit-message', '提交说明', '更新博客内容')}
    <label class="check"><input type="checkbox" id="publish-confirm">确认提交所有当前修改，并推送到 origin / ${escapeHtml(state.git.branch)}</label>
    <div class="actions"><button class="primary" id="publish-button">检查、构建并上传</button><a href="https://github.com/unhappylord/unhappylord.github.io/actions" target="_blank" rel="noopener">查看 GitHub 部署进度 ↗</a></div></section>
    <section class="card"><div class="section-head"><h2>运行日志</h2><span class="badge" id="job-status">就绪</span></div><pre id="job-log" role="log">等待操作。</pre></section>`;
  listen('[data-job]', 'click', async (_, button) => {
    await api('/api/job', { action: button.dataset.job });
    await updateJob();
  });
  listen('#publish-button', 'click', async () => {
    await api('/api/job', { action: 'publish', message: document.querySelector('[name=commit-message]').value, confirm: document.querySelector('#publish-confirm').checked });
    await updateJob();
  });
  listen('#stop-preview', 'click', async () => { const result = await api('/api/stop-preview', {}); notify(result.message); });
  await updateJob();
}
async function updateJob() {
  clearTimeout(poll);
  const job = await api('/api/job');
  if (tab !== 'publish') return;
  document.querySelector('#job-status').textContent = job.running ? job.name + ' · 运行中' : job.success === null ? '就绪' : job.success ? '已完成' : '执行失败';
  const log = document.querySelector('#job-log');
  log.textContent = job.log || '等待操作。';
  log.scrollTop = log.scrollHeight;
  document.querySelectorAll('[data-job],#publish-button').forEach(button => { button.disabled = job.running; });
  if (job.running) poll = setTimeout(() => updateJob().catch(report), 1200);
}
listen('[data-tab]', 'click', (_, button) => navigate(button.dataset.tab));
listen('#refresh', 'click', () => navigate(tab));
listen('#preview', 'click', async () => {
  const previewWindow = window.open('about:blank', '_blank');
  if (previewWindow) previewWindow.opener = null;
  try {
    const result = await api('/api/preview', {});
    if (previewWindow) previewWindow.location.href = result.url;
    notify('预览已就绪。' + result.url);
  } catch (error) {
    previewWindow?.close();
    throw error;
  }
});
listen('#cancel-new-post', 'click', () => document.querySelector('#new-post-dialog').close());
listen('#new-post-form', 'submit', async event => {
  event.preventDefault();
  if (!canLeave()) return;
  const data = Object.fromEntries(new FormData(event.target));
  const post = await api('/api/new-post', data);
  document.querySelector('#new-post-dialog').close();
  event.target.reset();
  dirty = false;
  await editPost(post.id);
  notify('草稿已创建，可以开始写作。');
});
window.addEventListener('beforeunload', event => { if (dirty) { event.preventDefault(); } });
navigate('overview', true).catch(report);
