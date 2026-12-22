# Portfolio Site · Antigravity 交接

交接日期为 2026-12-08。在 Antigravity 打开包含 `package.json`、`site/` 和 `functions/` 的工程根目录。协作规则见 [AGENTS.md](../AGENTS.md)。

## 首次打开

1. 核对版本来源。本次交付的是本地工程目录，未包含 Git 元数据。本地可直接编辑和预览。需要提交或发布时，另行检出 [GitHub 仓库](https://github.com/maozo233/portfolio-site) 的 `main`，先对比源码、素材和文档，再合入需要的差异，以免覆盖任一侧的更新。
2. 在根目录运行 `npm run check`，然后运行 `npm run dev`。项目使用原生 HTML、CSS 和 ES modules，无需安装前端依赖。有 Node、没有 npm 时，可用 `node scripts/serve.mjs` 预览。
3. 打开 [本地首页](http://localhost:4173)，关闭入站提示，再检查页面。端口被占用时使用 `PORT=4174 npm run dev`，访问对应端口；预览结束按 Ctrl+C。
4. 需要比对视觉时，打开对应的 Figma 主文件。桌面以主页面桌面稿为准，手机对照独立手机稿。颜色、字体、尺寸和动效时长见[设计说明](design-notes.md)。

## 从需求定位源码

| 要改的内容 | 入口与关联 |
| --- | --- |
| 首页文案、章节、入站提示、导航入口 | `site/index.html` 维护结构。修改 ID 或 data 属性前，在 `site/app.js` 搜索使用位置。 |
| 卡片、筛选与详情 | `site/projects.js` 的 `projects` 决定精选顺序，`archiveProjects` 提供更多项目。筛选按钮在 HTML 中，筛选值匹配数据的 `tags`。详情直达参数为 `?project=<id>`，`previousProjects` 也参与旧链接查找。 |
| 详情图文与媒体 | 按同类条目的字段编辑数据，资源放在 `site/assets/`，路径相对 `site/`。单项和含 `works` 的合集由 `site/app.js` 分别渲染。 |
| 排版、卡片、导航和弹层状态 | `site/styles.css` 管理样式、断点与动效变量，`site/app.js` 管理筛选、导航收展、详情打开与焦点恢复。 |
| 首页动态背景与字形实验 | `site/form-texture.js` 控制背景 Logo 和背景词；`site/type-study.js` 导出 `mountTypeStudy`，由首页脚本挂载 Axis Echo。 |
| 新增汉字后出现字体回退 | 检查自托管字体子集，按[字体维护说明](design-notes.md)使用 `scripts/subset-fonts.py` 补字。 |

## 验收路径

`npm run check` 只检查 JavaScript 语法。按本次改动选择对应的浏览器检查。

- **桌面**：滚动观察顶栏收缩和当前章节；用指针和 Tab 检查卡片反馈；展开更多项目并切换筛选，再收起、展开，确认回到「全部」。
- **手机**：核对精选单列、索引双列；轻触卡片打开全屏详情，检查顶部工具栏和底部安全区。导航随下滑收起、上滑展开。
- **共用详情**：分别从精选和索引打开详情，验证媒体加载、内部滚动和关闭后的首页位置。用键盘打开、按 Esc 关闭，确认焦点回到入口。涉及 ID 时，另测已有详情直达链接。
- **动效**：涉及背景或字形时测试指针、触屏和系统的「减少动态效果」设置。检查字形重组、背景位移和弹层切换各自的表现。

## 本机资料与上线边界

本地预览由 `scripts/serve.mjs` 读取根目录的 `.env.portfolio.json`；线上首页由 `functions/index.js` 读取 Cloudflare Pages 的 `PORTFOLIO_PROFILE`。两端共用 `scripts/profile.mjs` 和 HTML 中的 `local-profile` 标记。换机可先使用页面占位，需要展示真实资料时再单独配置。提交时排除本机资料、`ref/`、`captures/` 和 `generated_images/`。

发布配置见 [README](../README.md) 与 [wrangler.toml](../wrangler.toml)。Pages 从 `main` 发布，构建命令为 `exit 0`，输出目录为 `site/`。仅在需要上线时核对 Production 设置和发布结果。当前源码已实现资料注入，本次交接未核验线上 Secret 或部署版本。

首页「查看简历」目前为禁用占位。后续接通时，使用作者确认可公开的文件或链接。

## 给 Antigravity 的首条指令

> 先读根目录 AGENTS.md 和 docs/handoff.md，启动本地预览并确认你打开的是这份工程。后续按我给出的具体改动编辑 site/，用对应的桌面稿与手机稿核对结果。
