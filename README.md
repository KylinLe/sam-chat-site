# SAM Chat 产品主页

[SAM Chat](https://github.com/KylinLe/sam-chat) 的静态产品网站，托管于 GitHub Pages：

**https://kylinle.github.io/sam-chat-site/**

页面为纯 HTML / CSS / JS，无构建步骤、无第三方依赖、无配图与 logo、无边框与分隔线，以文字排版为主体，支持浅色与深色外观。

## 目录

```
index.html        单页站点
styles.css        全部样式（CSS 变量 + 响应式 + 深色模式）
script.js         一键复制 SHA-256、页脚年份
downloads/        公开下载的安装包与校验文件
.nojekyll         关闭 Jekyll 处理
```

## 下载链接说明

- **直接下载（文件本身）**：`downloads/SAM-Chat-0.1.6.dmg`，由本仓库直接托管，同时提供 `downloads/SAM-Chat-0.1.6.sha256`。
- **Release 页面**：`https://github.com/KylinLe/sam-chat/releases/tag/v0.1.6`，可查看更新说明与历史版本。
- **SHA-256**：页面不直接展示完整校验值，仅提供一键复制按钮（`data-copy` 属性中保存完整值）。

## 发布新版本

1. 将新的安装包与 `.sha256` 文件放入 `downloads/`。
2. 更新 `index.html` 中的下载链接、版本号、文件大小与 `data-copy` 里的 SHA-256（搜索 `0.1.6` 与 `6af147ea`）。
3. 提交并推送到 `main`，GitHub Pages 会自动重新发布。
