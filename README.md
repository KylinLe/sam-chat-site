# SAM Chat 产品主页

[SAM Chat](https://github.com/KylinLe/sam-chat) 的静态产品网站，托管于 GitHub Pages：

**https://kylinle.github.io/sam-chat-site/**

页面为纯 HTML / CSS / JS，无构建步骤、无第三方依赖、无边框与分隔线，以文字排版为主体，支持浅色与深色外观；品牌 logo 与应用图标统一使用 `assets/app-icon.png`（由 `app-icon.jpg` 裁切圆角并转透明底）。

## 目录

```
index.html          单页站点
styles.css          全部样式（CSS 变量 + 响应式 + 深色模式）
script.js           一键复制 SHA-256、页脚年份
site.webmanifest    Web App Manifest（名称与 192/512 图标）
assets/
  app-icon.png      512×512 透明圆角应用图标（导航 / Hero / 页脚 / manifest 512）
  app-icon-192.png  192×192（manifest）
favicon.ico         16/32/48 浏览器标签图标
favicon-32.png      32×32 PNG 标签图标
apple-touch-icon.png 180×180 iOS 主屏幕图标（白底）
og-image.jpg        1200×630 分享卡片图（og:image / twitter:image）
downloads/          公开下载的安装包与校验文件
.nojekyll           关闭 Jekyll 处理
```

## 更换应用图标

图标源文件来自应用 `app-icon.jpg`（1024×1024，白底）。运行 `.workbuddy/tmp/site/make_assets.py` 可一次性重新生成：`assets/app-icon.png`、`assets/app-icon-192.png`、`favicon.ico`、`favicon-32.png`、`apple-touch-icon.png`、`og-image.jpg`。页面引用处共 4 个：`<head>` 的 icon/apple-touch-icon/manifest 与 og/twitter 图片，`body` 的导航 `.brand`、Hero `.hero-logo`、页脚 `.footer-icon`。

## 下载链接说明

- **直接下载（文件本身）**：`downloads/SAM-Chat-0.1.6.dmg`，由本仓库直接托管，同时提供 `downloads/SAM-Chat-0.1.6.sha256`。
- **Release 页面**：`https://github.com/KylinLe/sam-chat/releases/tag/v0.1.6`，可查看更新说明与历史版本。
- **SHA-256**：页面不直接展示完整校验值，仅提供一键复制按钮（`data-copy` 属性中保存完整值）。

## 发布新版本

1. 将新的安装包与 `.sha256` 文件放入 `downloads/`。
2. 更新 `index.html` 中的下载链接、版本号、文件大小与 `data-copy` 里的 SHA-256（搜索 `0.1.6` 与 `6af147ea`）。
3. 提交并推送到 `main`，GitHub Pages 会自动重新发布。
