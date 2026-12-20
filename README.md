# 不怡の小屋

学习笔记与生活记录。使用 Astro 和 Markdown 构建，网站地址为 https://blog.unhappylord.cn/ ，通过 GitHub Pages 托管。

## 本地管理台

双击项目根目录的 `Start.bat`，浏览器会打开“不怡の小屋 · 管理台”。也可以在项目目录运行 `npm.cmd run console`。首次启动缺少依赖时，启动脚本会执行 `npm.cmd ci`，请先关闭博客预览终端，避免 Windows 文件占用。

- 文章与说说支持新建草稿、修改标题、日期、标签、封面和 Markdown 正文。保存会写回原来的文章文件。
- 相册支持新建、修改描述与封面、照片前后排序、上传并加入照片。照片移出相册只修改配置列表。
- 素材库支持上传图片、音频和 LRC。勾选压缩时，静态图片会在体积变小时转为 WebP，保留原分辨率，复制路径后可用于文章或封面。
- 音乐与歌词支持修改当前单曲配置、上传封面与音频、直接编辑 LRC。音乐配置与歌词文件分别保存。
- 本地预览会使用或启动 `127.0.0.1:4321`。控制台退出时会关闭它启动的预览进程，已有外部预览由原终端管理。
- 检查与发布可查看修改清单、运行检查和构建。填写说明并勾选确认后，上传操作会检查、构建、提交当前全部修改并推送到当前分支的 `origin`，随后在 GitHub Actions 查看部署结果。

控制台只监听本机地址，管理页面和脚本保存在 `scripts/console`，不生成到博客的公开网页中。已有文件在控制台覆盖保存前会备份到 Git 忽略的 `.qa/console-backups/`。文件在外部编辑器发生变化时，需要重新载入后再保存。

## 本地预览

安装 Node.js 24 LTS 后，在项目目录运行：

```powershell
npm.cmd ci
npm.cmd run dev
```

打开终端提示的本地网址。修改文章和样式会自动刷新。

检查和生成正式网页：

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

## 发布到 GitHub Pages

1. 在 GitHub 的 `unhappylord` 账号下创建公开仓库 `unhappylord.github.io`。
2. 上传本项目源码，包括 `.github/workflows/deploy.yml` 和 `package-lock.json`。不要上传 `node_modules`、`dist` 或 `.env`。
3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 提交到 `main` 分支，等待 Actions 中的部署流程成功。
5. 未绑定独立域名时，访问 https://unhappylord.github.io/ 。绑定完成后，访问 https://blog.unhappylord.cn/ 。

已提供自动部署工作流，不需要申请或填写部署 Token。首次连接 GitHub 的本地推送，仍需要通过 GitHub 的正常登录授权。

## 博客域名 blog.unhappylord.cn

博客使用子域名 `blog.unhappylord.cn`。仓库 **Settings → Pages → Custom domain** 设置为 `blog.unhappylord.cn`，阿里云 DNS 控制台中的博客解析记录如下：

| 类型  | 主机记录 | 记录值                  |
| ----- | -------- | ----------------------- |
| CNAME | `blog`   | `unhappylord.github.io` |

维护域名时，请注意：

- 域名须保持注册有效并通过实名认证及注册局审核。若状态出现 `clientHold`，在注册商控制台检查审核或锁定原因。
- GitHub Pages 的 DNS 检查与证书签发完成后，应开启 **Enforce HTTPS**。
- 如需验证域名所有权，在 GitHub **个人设置 → Pages → Add a domain** 添加 `unhappylord.cn`，按页面生成的内容添加 TXT 记录并完成验证；验证后保留这条记录。
- 更换域名时，同步修改 `astro.config.mjs`、`src/config.ts`、`public/robots.txt` 和 `public/social.svg`，部署后检查首页、文章、RSS 与站点地图。

此项目使用 GitHub Actions 部署，域名绑定以仓库 Pages 设置为准，不需要额外创建 `CNAME` 文件。GitHub 仓库名和个人主页链接保留原值；网站地址、搜索引擎规范链接、RSS、站点地图和分享图使用 `blog.unhappylord.cn`。博客只使用 `blog` 这条业务解析记录；根域名和 `www` 的业务解析按今后的实际用途配置。

## 更新内容提交上传

在项目目录打开powershell，依次执行：

```powershell
git add "需要修改或上传的文件名"
git commit -m "修改说明"
git push origin main
```

例如：

```powershell
git add README.md
git commit -m "Update README"
git push origin main
```

如果需要提交项目里的所有修改，可以用：

```powershell
git add .
git status
git commit -m "更新博客内容和样式"
git push origin main
```

## 写一篇新文章

```powershell
npm.cmd run new:post -- my-first-note "我的第一篇文章" article ACM 算法
```

命令会创建 `src/content/posts/my-first-note.md`，同名文件不会被覆盖。最后的 `ACM 算法` 是两个自定义标签，可以按需要更换、增减。创建说说时使用 `npm.cmd run new:post -- my-daily-note "今天的小事" shuoshuo 日常`。

```yaml
---
title: "我的第一篇文章"
description: "一句话简介。"
date: 2026-12-04
type: "article"
tags: ["学习", "笔记"]
draft: true
---
```

下方用 Markdown 写正文。`type: "article"` 放入归档，`type: "shuoshuo"` 放入说说，不填写时默认放入归档。`tags` 由写作者填写，归档会自动汇总已发布文章的标签供读者筛选，一篇文章可以同时属于多个标签，无标签文章仍显示在「全部」中。

确认完成后，将 `draft` 改为 `false`，提交并推送到 `main` 分支，网站会自动更新。草稿和未来日期的文章不会生成公开页面；未来文章需要在日期到达后再次触发部署。

也可以直接在 GitHub 网页中创建、修改文章，不需要在本地运行网站。发布前请查看 Pages 构建结果。日期按北京时间理解，建议统一使用 `YYYY-MM-DD`。`draft: true` 只控制网页是否生成；公开仓库中的 Markdown 源文件仍然可见，私人草稿请保存在仓库外。

每篇文章的图片集中放在 `public/images/posts/文章文件名/`。例如 `my-first-note.md` 的图片放在 `public/images/posts/my-first-note/`，正文写作 `![图片说明](/images/posts/my-first-note/my-photo.jpg)`，封面也使用该目录下的路径。

图片目录按用途整理如下。

```text
public/images/
├── backgrounds/                 # 首页背景轮播图，1～9 按配置顺序播放
├── site/                        # 头像、主题插画
└── posts/
    ├── acm-memory/              # ACM 退役回忆录
    ├── my-first-note/           # 第一篇文章
    ├── 2026-multi-school-notes/ # 牛客杭电补题速记
    ├── lca-notes/               # LCA 笔记
    ├── linear-basis-notes/      # 线性基笔记
    └── moon-xor/                # 月球异或
```

相册可直接引用文章目录里的图片。仅用于相册的新照片，可以放在 `public/images/albums/相册名/`。图片需要自行提供，建议上传前压缩。

## 修改样式和网站信息

| 修改内容                       | 文件                            |
| ------------------------------ | ------------------------------- |
| 名称、简介、导航、GitHub 链接  | `src/config.ts`                 |
| 全站颜色、字体、圆角、页面宽度 | `src/styles/theme.css`          |
| 布局、卡片、手机适配           | `src/styles/global.css`         |
| 首页结构、欢迎语               | `src/pages/index.astro`         |
| 关于页面                       | `src/pages/about.astro`         |
| 公共页头、页脚、SEO 信息       | `src/layouts/Base.astro`        |
| 文章页面                       | `src/pages/posts/[...id].astro` |

文章和外观独立存放，更换样式不需要改写 Markdown。配色首先修改 `theme.css` 中的变量，部分插画颜色和装饰性背景需要同步调整组件和 `global.css`。修改文章标签只需要编辑该 Markdown 文件的 `tags`。

## 已包含

- 响应式布局、归档标签筛选、标题/简介/标签搜索。
- Markdown 文章、代码高亮、自动目录、阅读时间、草稿过滤。
- RSS：`/rss.xml`；站点地图：`/sitemap.xml`；自定义 404。
- GitHub Actions 自动检查、构建和发布。

这是静态网站，写作入口在源码或 GitHub 网页中。评论和在线编辑后台尚未启用。

## 蓝白毛玻璃主题

顶部副标题为 `UNHAPPYLORD · LITTLE HOME`。导航依次为首页、项目、归档、说说、相册、关于和 GitHub 项目图标。归档网址为 `/archive/`，说说网址为 `/shuoshuo/`。相册网址为 `/album/`，点击相册封面进入该相册的照片页。旧 `/articles/` 和 `/life/` 页面已移除，文章详情仍沿用 `/posts/文件名/`。

相册集在 `src/config.ts` 的 `albums` 数组中维护。复制一个相册对象，就能增加一个相册集。下面的对象需要填入该数组中，图片提前放到 `public/images/albums/my-trip/` 下。

```ts
{
  slug: 'my-trip',
  title: '旅行相册',
  description: '旅行中留下的照片。',
  cover: '/images/albums/my-trip/cover.jpg',
  photos: [
    { src: '/images/albums/my-trip/1.jpg', caption: '第一张照片的图注' },
    { src: '/images/albums/my-trip/2.jpg', caption: '第二张照片的图注' },
  ],
},
```

`slug` 使用不重复的小写英文、数字和短横线，对应相册网址 `/album/my-trip/`。`cover` 可省略，默认取第一张照片作为封面。`photos` 中可以继续追加照片，按数组顺序展示。`caption` 是可选的图片替代文本，照片数量自动统计。相册列表采用叠放照片封面，支持按名称和描述搜索。照片页按配置顺序从左到右排列，点击图片打开大图预览，可用前后按钮或键盘左右键切换，按 Esc 关闭，预览中也可打开原图。相册可填写 `date: '2026-12-18'` 这样的发布日期，首页按日期选择最新相册。未填写日期的相册按配置顺序排列，全部未填写时取第一本。

- 首页下方左侧展示最新相册，右侧上下展示最新文章、最新说说。相册封面每 5 秒轮播当前相册集内的照片，下方展示相册名称、简介、照片数量和入口，填写发布日期后也会显示日期。文章和说说各自按发布日期取最新一篇，草稿和未来日期内容不会展示。归档和说说使用卡片网格，电脑端每行三篇，平板端两篇，手机端一篇，按时间倒序排列。
- 项目页内容在 `src/pages/projects.astro` 中修改；顶部 `projectImage` 留空时文字铺满整行，填写 `/images/project.jpg` 等图片路径后使用左文右图布局，手机端改为上下排列。图片放在 `public/images/` 下。
- 每篇文章可以在开头的两条 `---` 之间选填 `cover: "/images/first-post-cover.jpg"` 设置首页和文章列表卡片的封面，图片放入 `public/images/`。封面保持比例、居中裁切铺满。未填写或留空时，归档和说说页使用清爽文字卡片，展示标签、标题、摘要及阅读全文入口，首页保留默认装饰。列表封面可点击进入文章，手机端显示在卡片顶部。
- 背景图片放在 `public/images/backgrounds/`，在 `src/config.ts` 的 `backgroundSlideshow.images` 中按播放顺序填写路径（例如 `/images/backgrounds/1.jpg`），注意 `.jpg`、`.jpeg`、`.png` 后缀与实际文件一致。当前 9 张图片按新文件名 1→9 循环，每 12 秒切换，淡入淡出 1.5 秒；分别修改 `intervalMs`、`fadeMs` 即可调整时间，单位为毫秒。
- 背景固定在屏幕上、居中保持比例并裁切铺满。只预先加载下一张，加载成功后才切换；图片失败时跳过，切到其他标签页时暂停，系统开启“减少动态效果”时保持静态背景。
- 站内导航使用 Astro ClientRouter，背景元素通过 `transition:persist` 跨页面保留。切换首页、项目、归档、说说、关于以及浏览器前进/后退时，当前图片和轮播计时继续运行。手动刷新页面会重新开始播放。列表通过 `astro:page-load` 初始化，站内切换后搜索与标签筛选仍然可用。
- 清空轮播列表后，会使用 `themeImages.wallpaper` 中的单张壁纸；两处都留空则使用蓝白装饰背景。主题插画、头像和生活照片仍在 `themeImages` 设置。
- 修改 `src/styles/theme.css` 中的变量，可以调整蓝色、背景虚化、卡片透明度与圆角。
- 背景目前轻微虚化 `4px`，修改 `--home-background-blur` 可以调整程度，`0px` 表示清晰原图。
- 网站名称和导航仍在 `src/config.ts` 中维护；项目介绍在 `src/pages/projects.astro` 中修改。
