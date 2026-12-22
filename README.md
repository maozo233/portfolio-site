<div align="center">

# Editorial Archive

一个探索网格排印、微交互与原生静态前端工艺的个人作品集网站

**简体中文** · [English](README.en.md) · [在线访问 maozo.work](https://maozo.work) · [视觉与交互机制](#视觉与交互机制) · [设计与工程取舍](#设计与工程取舍) · [本地运行](#本地运行与目录入口)

![Deploy](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20ESM-181E2A?style=flat-square)
![Media](https://img.shields.io/badge/Media%20%26%20Fonts-Cloudflare%20R2-2563EB?style=flat-square)
![License](https://img.shields.io/badge/Code%20License-MIT-0F766E?style=flat-square)

<br>

<img src="docs/assets/readme-hero.png" width="84%" alt="Editorial Archive 桌面端首屏编辑式版式与导航栏" />

</div>

---

## 视觉与交互机制

站点围绕**克制的编辑式网格、中英基线对齐与物理感微交互**构建，桌面与移动端共用同一套语义样式与详情层：

- **版式与双语排印**：中文衬线（`Noto Serif SC`）与英文无衬线（`Martel Sans`）共用左侧对齐线，通过字体度量覆写（`ascent-override` / `descent-override`）消除中英混排基线偏移；浅灰细线划分版面，统一双栏列距，以钴蓝色标记当前章节、悬停与激活态。
- **卡片网格与合集详情**：精选区桌面双列、手机单列；更多项目区桌面三列、手机双列方图，合集卡片采用双层冷灰堆叠卡背与纵深悬停反馈。所有入口共用同一全屏详情层，合集内支持单行吸顶磨砂目录、平铺流与支持鼠标 1:1 惯性拖拽的满宽横滑轨道。
- **通透毛玻璃层次**：顶栏、入站提示条、详情工具栏与吸顶目录共用双向扩展采样毛玻璃与外沿高光，双片贴合时自动柔化接缝。
- **Axis Echo 交互排印**：页面底部的字形实验将字母切片、辅助基准线与实时等宽坐标（`X +00 · Y +00`）绑定至指针位移，归中时自动回归零点。

<div align="center">
  <img src="docs/assets/readme-axis-echo.png" width="84%" alt="Axis Echo 实时切片位移与坐标读数交互展示" />
</div>

## 设计与工程取舍

- **原生静态架构与低功耗渲染预算**：全站直接使用原生 HTML、CSS 与 ES Modules，无前端框架与第三方运行时依赖。背景纹理、`Axis Echo` 与详情循环视频全部接入 `IntersectionObserver` 视口感知与弹窗隔离机制，离屏或打开详情时自动休眠与暂停，避免待机状态下的无谓重绘。
- **无障碍焦点闭环与降级体验**：严格区分指针点击与全键盘导航——鼠标打开或关闭详情时不残留焦点框与悬停展开态，仅全键盘打开并按 `Esc` 关闭时将焦点精准归还触发入口；全站动效与字形交互完整响应 `prefers-reduced-motion: reduce`。
- **纯源码仓库与媒体 / 资料分离**：高分辨率配图、循环视频与中文字体全量 `unicode-range` 分片独立托管于 Cloudflare R2，仓库仅保留纯前端源码与轻量展示资产；个人姓名、邮箱与外部链接通过本机忽略配置与线上环境变量按需注入，不写入源码。

## 本地运行与目录入口

需要 Node.js，无需安装任何前端依赖，在仓库根目录运行：

```sh
npm run dev
```

访问 [http://localhost:4173](http://localhost:4173) 预览；修改脚本后运行 `npm run check` 执行全量语法校验。更多视觉规范与架构记录见 [设计说明](docs/design-notes.md) 与 [设计与实现决策](docs/decisions.md)。

| 文件 | 职责 |
| --- | --- |
| [site/index.html](site/index.html) | 页面语义结构、章节锚点与详情弹层骨架 |
| [site/styles.css](site/styles.css) | 色彩 / 间距 / 动效变量、响应式网格与毛玻璃样式 |
| [site/app.js](site/app.js) | 导航联动、详情层状态、焦点返还、合集目录与惯性横滑 |
| [site/projects.js](site/projects.js) | 作品数据结构与详情图文编排 |
| [site/form-texture.js](site/form-texture.js) | 首页背景动态纹理层与视口休眠调度 |
| [site/type-study.js](site/type-study.js) | Axis Echo 交互排印与实时坐标模块 |
| [scripts/profile.mjs](scripts/profile.mjs) | 本机预览与线上边缘函数共用的资料占位注入逻辑 |

## 预览资料、部署与许可

- **资料占位机制**：本地可在根目录创建已忽略的 `.env.portfolio.json` 配置 `name`、`englishName`、`email` 与可选的 `resumeUrl`；线上通过 Cloudflare Pages Production Secret `PORTFOLIO_PROFILE`（同结构 JSON）注入，由 [functions/index.js](functions/index.js) 在边缘响应时替换。
- **部署方式**：Cloudflare Pages 从 `main` 分支发布，构建命令为 `exit 0`，输出目录由 [wrangler.toml](wrangler.toml) 指向 `site/`。维护约定见 [AGENTS.md](AGENTS.md)。
- **开源许可与版权边界**：网站源码（HTML / CSS / JS 与辅助脚本）采用 [MIT License](LICENSE) 开源，欢迎学习与参考；所有作品案例、项目文案与图像资产均归相应权利人所有（All Rights Reserved），**不在 MIT 授权范围内**，不可用于商业用途或冒名展示；自托管字体的许可随对应字体文件提供。
