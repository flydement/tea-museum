# OPTIMIZE

## 检查结果
- 项目为无构建静态站点（HTML/CSS/JS，PWA）。保留现有方式。
- `npm test`：78 项全部通过。`npm run check`：18/18 文件语法通过。
- 无头 Chrome（file://，CDP）：首屏渲染 18 张茶卡，点击收藏按钮、搜索输入、Ctrl+K，控制台无报错、无异常。
- 手机视口 390px：无横向溢出（innerWidth 与 scrollWidth 均为 390）。
- 本地 http 服务下 404.html、sw.js、manifest.webmanifest、sitemap.xml 均返回 200。
- GitHub Pages `https://flydement.github.io/tea-museum/` 返回 200。

## 改了什么
- 未发现 bug、报错或 README 中未完成的功能，因此没有改动代码。仅新增本文件。

## 仍未做
- 未测音效、屏幕阅读器实机、真实 Lighthouse 评分。
- 无头 Chrome 的 http 模式在本机沙箱下网络服务崩溃，改用 file:// 验证；Service Worker 路径只由单元测试覆盖。
