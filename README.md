# 不怡大人的个人网站

学习笔记与生活记录。使用 Astro 和 Markdown 构建，博客域名目标为 https://blog.unhappylord.cn/ ，继续通过 GitHub Pages 托管。主域名 `unhappylord.cn` 留作其他用途。

## 本地预览

安装 Node.js 24 LTS 后，在项目目录运行：

```powershell
npm.cmd ci
npm.cmd run dev
```

打开终端提示的本地网址。修改文章和样式会自动刷新。检查和生成正式网页：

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

本分支已准备好博客子域名配置。完成主域名注册、实名认证及注册局审核，并完成下列绑定配置后，再合并到 `main` 发布。根域名 `unhappylord.cn` 留作其他用途。

1. 在域名注册商处注册 `unhappylord.cn`，完成持有者实名认证并等待注册局审核通过。域名处于 `clientHold` 时，先在注册商控制台查看审核或锁定原因，待状态恢复后继续切换。
2. 在 GitHub **个人设置 → Pages → Add a domain** 添加 `unhappylord.cn`，按 GitHub 当场生成的内容添加 TXT 验证记录，完成验证并保留这条记录。
3. 在仓库 **Settings → Pages → Custom domain** 保存 `blog.unhappylord.cn`。
4. 在该域名的 DNS 控制台添加以下记录；如存在同名冲突记录，先核实用途再调整。

| 类型 | 主机记录 | 记录值 |
| --- | --- | --- |
| CNAME | `blog` | `unhappylord.github.io` |

5. 等待 GitHub 的 DNS 检查与 HTTPS 证书签发完成，开启 **Enforce HTTPS**。
6. 合并域名配置分支到 `main`，确认自动部署成功，并检查首页、文章、RSS 与站点地图均使用新网址。

此项目使用 GitHub Actions 部署，域名绑定以仓库 Pages 设置为准，不需要额外创建 `CNAME` 文件。GitHub 仓库名和个人主页链接保留原值；网站地址、搜索引擎规范链接、RSS、站点地图和分享图使用 `blog.unhappylord.cn`。博客只使用 `blog` 这条业务解析记录；根域名和 `www` 的业务解析按今后的实际用途配置。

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

| 修改内容 | 文件 |
| --- | --- |
| 名称、简介、导航、GitHub 链接 | `src/config.ts` |
| 全站颜色、字体、圆角、页面宽度 | `src/styles/theme.css` |
| 布局、卡片、手机适配 | `src/styles/global.css` |
| 首页结构、欢迎语 | `src/pages/index.astro` |
| 关于页面 | `src/pages/about.astro` |
| 公共页头、页脚、SEO 信息 | `src/layouts/Base.astro` |
| 文章页面 | `src/pages/posts/[...id].astro` |

文章和外观独立存放，更换样式不需要改写 Markdown。配色首先修改 `theme.css` 中的变量，部分插画颜色和装饰性背景需要同步调整组件和 `global.css`。调整分类需要同时修改 `src/config.ts` 和 `src/content.config.ts`。

## 初始内容

已提供一篇欢迎文章，以及两篇带有“写作示例”提示的模板文章。示例不代表作者的真实经历，随时可以替换、删除，或设置 `draft: true` 隐藏。

## 已包含

- 响应式布局、分类筛选、标题/简介/标签搜索。
- Markdown 文章、代码高亮、自动目录、阅读时间、草稿过滤。
- RSS：`/rss.xml`；站点地图：`/sitemap.xml`；自定义 404。
- GitHub Actions 自动检查、构建和发布。

这是静态网站，写作入口在源码或 GitHub 网页中。评论和在线编辑后台尚未启用。
