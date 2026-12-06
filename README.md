# 不怡の小屋

学习笔记与生活记录。使用 Astro 和 Markdown 构建，网站地址为 https://blog.unhappylord.cn/ ，通过 GitHub Pages 托管。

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
npm.cmd run new:post -- my-first-note "我的第一篇学习笔记" "学习笔记"
```

生活记录则把分类改为 `生活记录`。命令会创建 `src/content/posts/my-first-note.md`，同名文件不会被覆盖。

```yaml
---
title: "我的第一篇学习笔记"
description: "一句话简介。"
date: 2026-12-04
category: "学习笔记"
tags: ["学习", "笔记"]
draft: true
---
```

下方用 Markdown 写正文。确认完成后，将 `draft` 改为 `false`，提交并推送到 `main` 分支，网站会自动更新。草稿和未来日期的文章不会生成公开页面；未来文章需要在日期到达后再次触发部署。

也可以直接在 GitHub 网页中创建、修改文章，不需要在本地运行网站。发布前请查看 Pages 构建结果。日期按北京时间理解，建议统一使用 `YYYY-MM-DD`。`draft: true` 只控制网页是否生成；公开仓库中的 Markdown 源文件仍然可见，私人草稿请保存在仓库外。

图片放到 `public/images/`，文章中这样引用：`![图片说明](/images/my-photo.jpg)`。图片需要自行提供，建议上传前压缩。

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

文章和外观独立存放，更换样式不需要改写 Markdown。配色首先修改 `theme.css` 中的变量，部分插画颜色和装饰性背景需要同步调整组件和 `global.css`。调整分类需要同时修改 `src/config.ts` 和 `src/content.config.ts`。

## 已包含

- 响应式布局、分类筛选、标题/简介/标签搜索。
- Markdown 文章、代码高亮、自动目录、阅读时间、草稿过滤。
- RSS：`/rss.xml`；站点地图：`/sitemap.xml`；自定义 404。
- GitHub Actions 自动检查、构建和发布。

这是静态网站，写作入口在源码或 GitHub 网页中。评论和在线编辑后台尚未启用。

## 蓝白毛玻璃主题

顶部副标题为 `UNHAPPYLORD · LITTLE HOME`。五个主要模块为首页、项目、文章、生活、关于我；原 `/archive/` 仍保留全部文章归档。

- 首页按文章日期展示所有分类中最新发布的一篇文章，卡片分类随文章更新；文章模块只展示学习笔记，生活模块展示生活记录。草稿和未来日期的文章不会展示。
- 项目页内容在 `src/pages/projects.astro` 中修改；顶部 `projectImage` 留空时文字铺满整行，填写 `/images/project.jpg` 等图片路径后使用左文右图布局，手机端改为上下排列。图片放在 `public/images/` 下。
- 每篇文章可以在开头的两条 `---` 之间选填 `cover: "/images/first-post-cover.jpg"` 设置首页和文章列表卡片的封面，图片放入 `public/images/`。封面保持比例、居中裁切铺满；未填写或留空时，文章、归档和生活页使用清爽文字卡片，展示分类、标签、标题、摘要及阅读全文入口，首页保留默认装饰。列表封面可点击进入文章，手机端显示在卡片顶部。
- 背景图片放在 `public/images/`，在 `src/config.ts` 的 `backgroundSlideshow.images` 中按播放顺序填写路径（例如 `/images/1.jpg`），注意 `.jpg`、`.jpeg`、`.png` 后缀与实际文件一致。当前 9 张图片按新文件名 1→9 循环，每 12 秒切换，淡入淡出 1.5 秒；分别修改 `intervalMs`、`fadeMs` 即可调整时间，单位为毫秒。
- 背景固定在屏幕上、居中保持比例并裁切铺满。只预先加载下一张，加载成功后才切换；图片失败时跳过，切到其他标签页时暂停，系统开启“减少动态效果”时保持静态背景。
- 站内导航使用 Astro ClientRouter，背景元素通过 `transition:persist` 跨页面保留。切换首页、项目、文章、生活、关于我以及浏览器前进/后退时，当前图片和轮播计时继续运行；手动刷新页面会重新开始播放。文章列表通过 `astro:page-load` 初始化，站内切换后搜索与分类筛选仍然可用。
- 清空轮播列表后，会使用 `themeImages.wallpaper` 中的单张壁纸；两处都留空则使用蓝白装饰背景。主题插画、头像和生活照片仍在 `themeImages` 设置。
- 修改 `src/styles/theme.css` 中的变量，可以调整蓝色、背景虚化、卡片透明度与圆角。
- 背景目前轻微虚化 `4px`，修改 `--home-background-blur` 可以调整程度，`0px` 表示清晰原图。
- 网站名称和导航仍在 `src/config.ts` 中维护；项目介绍在 `src/pages/projects.astro` 中修改。
