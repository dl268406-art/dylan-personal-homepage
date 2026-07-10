# Patch 7B：Showcase Mosaic + Vibe Coding Lab + Map Guide Hierarchy Pass 执行报告

## 01 本轮目标

本轮只处理三个收口任务：将个人作品从三栏内容浏览器升级为空间作品窗格；将 Dylan OS 制作回放升级为可扩展的 Vibe Coding 案例；重新建立 Map Guide 的行动优先级。首页、角色档案、职业地图、技能树、Side Rail、Section Gate 与工作项目案例均保持既有结构。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `src/data/achievements.ts`
- `src/data/portfolioV3.ts`
- `public/assets/vibe-coding/dylan-os-homepage.png`
- `docs/patch-reports/PATCH_7B_SHOWCASE_VIBE_CODING_MAP_GUIDE_REPORT.md`
- `docs/patch-reports/screenshots/patch7b-*-final.png`

## 03 个人作品 Showcase 如何重构

原来的“左侧文字索引 + 单张主图 + 右侧详情”已替换为 `Spatial Showcase Deck`：

- 桌面端同时呈现 1 个主要窗格、2 个中型窗格与 3 个辅助窗格。
- 当前作品固定成为最大视觉入口，其他作品围绕主窗格形成非规则 Mosaic。
- 顶部左右箭头用于循环切换作品，并显示当前序号。
- 当前作品的信息在窗格下方独立出现，避免长期压住图片。
- 作品图像保持 `object-fit: contain`，不强制裁切人物、标题或画面主体。

## 04 不同比例作品如何处理

在 `AchievementCase` 中新增 `format` 字段，分为 `landscape`、`portrait`、`square`。本轮按真实素材比例完成映射：横向视频封面进入主窗格或宽窗格，竖向 AI 图像进入窄高窗格。窗格坐标通过 CSS 变量传递，避免动态 class 被构建工具清理，开发环境与生产构建保持一致。

## 05 Active / Hover / Click 如何实现

- 桌面端 hover 或键盘 focus 会更新 active 作品。
- 左右箭头按当前索引循环切换。
- 有真实链接的 ACHV 01、ACHV 02 整个作品窗格可点击，并使用 `target="_blank"` 与 `rel="noreferrer"`。
- 无链接作品只切换 active 信息，显示“案例图集”，不产生空跳转。
- 移动端使用横向滚动轨道与 `scroll-snap-type: x mandatory`，一次聚焦一张并露出下一张。

## 06 工作项目保持内容

Brand Project Cases 的主证明图、项目摘要、横向案例索引、项目数据和交互结构均未修改。个人作品的新样式使用独立 class，没有覆盖工作项目浏览器。

## 07 Vibe Coding Lab 如何建立

原 `Special Case / Mission Replay` 已升级为：

- 中文标题：Vibe Coding 案例
- 英文辅助：Vibe Coding Lab
- 案例编号：CASE 01
- 定位：展示 Dylan 如何组织多个 AI Agent，将创意、视觉、代码和内容迭代为可交付产品

模块保留在“04 / 任务成就”内部，没有新增第六个一级页面。

## 08 Dylan OS CASE 01 如何展示

CASE 01 使用左右结构：左侧为空间浏览器窗口与 Dylan OS 首屏截图，右侧展示项目名称、定位、目标、协作原则和 CTA。线上地址尚未确认，因此仅显示“线上地址待发布”，没有伪造网站链接；飞书制作复盘作为次级入口保留。

## 09 首页截图生成与接入

使用本地运行页面在 1728 × 1080 视口下等待字体与视频稳定后生成截图，保存为：

`public/assets/vibe-coding/dylan-os-homepage.png`

CASE 01 引用路径：

`/assets/vibe-coding/dylan-os-homepage.png`

截图无开发工具、浏览器插件悬浮按钮或低清占位内容。

## 10 多 Agent 分工

- Dylan：Product Owner / Creative Director，负责方向、内容判断、素材、审美反馈与最终验收。
- Claude Code：Project Brain / 项目大脑，负责需求对齐、架构判断、任务拆解、上下文管理与全局推进。
- Codex：Execution Engineer / 执行工程师，负责代码、组件、素材接入、构建验证与 Patch 落地。
- GPT / GPT Image：Creative & Visual Partner，负责策略、文案、交互建议、视觉生成与设计校正。

四个角色围绕中央 Dylan OS 项目节点建立协作关系，明确表达“Dylan 组织多个 Agent 分工完成项目”，而不是单个 AI 自动生成网页。

## 11 制作阶段调整

制作流程压缩为五个辅助阶段：

1. Concept：概念与叙事。
2. Visual：人物、视频、工牌与界面资产。
3. Architecture：Claude Code 项目判断与任务拆解。
4. Build：Codex / React / TypeScript 工程执行。
5. Iterate & Publish：截图反馈、Patch 验证与内容复用。

流程不再占据案例主体，桌面端为紧凑五阶段条，移动端为横向吸附轨道。

## 12 Map Guide 权重调整

Map Guide 改为三个明确层级：

1. 主要行动：求职机会、项目合作，两张面积和视觉权重最大的入口。
2. 继续了解：个人作品、自媒体账号、开放知识库，三张紧凑入口。
3. 直接联系：保留横向 Direct Contact Bar，包含邮箱、电话、简历状态与复制邮箱。

访客进入页面后可以先看到转化入口，再选择继续了解或直接联系。

## 13 知识库如何降级

已取消 `Priority Destination`、最大知识库卡与第一视觉锚点。知识库现在与个人作品、自媒体账号处于同一层级，并显示“持续建设中”。说明文案收敛为逐步整理 AI 创作流程、项目复盘和 Vibe Coding 实践。

## 14 移动端适配

- 个人作品切换为横向触控轨道，显示 8 个作品并支持强制吸附。
- Vibe Coding CASE 01 改为单列：截图、案例信息、中央项目节点、四个 Agent 角色、制作阶段依次展开。
- 求职与合作改为纵向主行动卡，继续了解入口与 Direct Contact 依次排列。
- 390px 下页面宽度与视口一致，没有全页横向溢出。

## 15 浏览器截图验证

已完成真实浏览器验证：

- 1728px：桌面 Showcase、Vibe Coding CASE 01、Map Guide。
- 1440px：确认 Mosaic、Side Rail 安全区和内容宽度。
- 390px：触控作品轨道、CASE 01 单列结构、Map Guide 行动入口。

截图位于 `docs/patch-reports/screenshots/`，文件名以 `patch7b-showcase-*`、`patch7b-vibe-*`、`patch7b-map-*` 开头。

验证结果：

- 1728px / 1440px 均显示 6 个桌面作品窗格。
- 390px 显示 8 个触控作品入口，启用 `x mandatory` 吸附。
- 三档视口的页面横向溢出均为 0。
- 两个真实作品链接路径、`target` 与 `rel` 均正确。
- 未发现破图、控制台错误或页面运行时异常。

## 16 Build 结果

已执行 `npm run build`。

结果：通过。

- TypeScript：无报错。
- Vite：构建成功。
- 生产资源正常生成。

## 17 当前仍未解决的问题

- 项目尚未提供已确认的线上网站 URL，因此 CASE 01 主 CTA 仍为“线上地址待发布”。
- B站、抖音、小红书、视频号的账号主页链接尚未接入，Map Guide 只展示平台状态，不生成无效 URL。
- 简历 PDF 尚未接入，下载入口继续保持禁用状态。
- Vibe Coding Lab 当前只有 CASE 01；未来新增 CASE 02 时建议再将案例内容抽离成独立数据结构。

## 18 Final QA 建议

下一阶段只进入 Final QA，不继续改页面概念。建议集中检查首屏与长页面视频性能、素材体积、缓存策略、键盘焦点顺序、真实外链补齐、生产部署后的字体和视频首帧，以及 Safari / iOS 的 `backdrop-filter` 与滚动吸附表现。
