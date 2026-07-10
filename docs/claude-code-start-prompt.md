# 给 Claude Code 的开工指令

请在 VS Code 当前打开的项目文件夹中，从 0 开始制作一个个人主页网站。注意：这不是普通简历页，也不是传统作品集页。最新方向已经调整为：

> Dylan 的多面人设 / 多重能力形态主页。

请先阅读当前项目里的 `README.md`、`docs/site-brief.md`、`docs/design-references.md`、`docs/material-prep-checklist.md`、`docs/claude-code-tooling-recommendations.md`、`CLAUDE.md`，再开始执行。

## 核心创意

我要做的是一个高级、有创意、个性化的个人主页。网站主体不是“我会什么”的列表，而是把我 Dylan 拆成几个不同风格、不同能力功能的“我”。

首屏应该像一个高级的人格/能力切换界面：

- 画面中心有一个大型 Dylan 人物形象。
- 参考 `assets/reference-images/网页截图参考 3.png` 的居中人物构图、黑色沉浸空间和高级光感。
- 用户通过鼠标滚轮、触控板滑动、左右按钮或底部导航，可以切换不同形态的 Dylan。
- 切换时，中心人物、背景空间、文字、关键词、UI 光效一起变化。
- 首版可以用占位图和抽象人物剪影，但必须把结构和交互做对。

## 多面 Dylan 设定

请用数据驱动方式创建 5 个 persona，每个 persona 都要有：名称、英文名、视觉风格、关键词、介绍、能力点、代表素材占位。

### 1. Real Dylan / 真实的我

代表：基础信息、真实工作经历、个人身份。

视觉：真人摄影感、半张脸、干净职业创作者气质。

文案方向：

- Dylan Deng / 邓磊
- Brand Marketing x IP Content x Social Media x AI Creative
- 5 年互联网、游戏、品牌营销与内容运营经验。

### 2. AI Creator Dylan / AI 视觉创作者的我

代表：AI 生图、AI 视频、自媒体创作、视觉实验。

视觉：3D 皮肤渲染、虚拟人、精致 AI 肖像、半脸构图。可参考 `03-ai-portrait-reference.png` 和 `08-ai-portrait-closeup-reference.png` 的精致质感，但要转译成 Dylan 的男性形象，不要照搬女性角色。

文案方向：

- 本人出镜 x 热门 IP x 情绪价值
- AI 生图 / AI 视频 / 视觉短片 / 作品拆解
- 把好看的 AI 结果变成可复刻的内容资产。

### 3. Code / Agent Dylan / 电子代码的我

代表：Claude Code、Codex、Agent 工作流、内容系统搭建能力。

视觉：电子代码、深色工具界面、节点网络、数据流。不要廉价黑客风，要高级创作工具界面。

文案方向：

- Agent 帮我做自媒体
- 选题、脚本、素材、复盘的自动化协作系统
- Claude / Codex / Gemini / OpenClaw / Hermes Agent

### 4. Brand Strategist Dylan / 品牌营销的我

代表：广告行业、品牌营销、项目管理、IP 活动、游戏营销。

视觉：campaign room、品牌战役大屏、玻璃项目卡、商务但有创意。

文案方向：

- 30+ 项目落地
- 网易、腾讯、王老吉等项目经验
- 2 亿+项目曝光、100+爆款内容等经历可作为核心数字。

### 5. Cyber / Game Dylan / 赛博空间与游戏世界的我

代表：游戏内容理解、CG、角色世界观、把自己做进某个世界。

视觉：游戏主菜单、角色选择界面、未来装备、动作姿态。可参考 `05-character-design-reference.png`、`06-dynamic-character-reference.png`。

文案方向：

- 游戏内容理解
- IP 情绪价值
- 把自己做进某个世界
- CG / 机甲 / 电影海报 / 游戏主菜单

## 页面结构

请做一页式网站，结构如下：

1. `HeroPersonaSwitcher`
   - 顶部导航：Dylan / Personas / Works / Experience / Contact
   - 中心大人物区域
   - 当前 persona 名称、短介绍、关键词
   - 左右切换按钮、底部 persona 指示器、滚轮提示
   - 鼠标滚轮切换 persona。移动端可点击或横向滑动。
   - 切换时使用 Framer Motion 做平滑过渡。

2. `PersonaArchive`
   - 5 个 persona section。
   - 每个 section 像“角色档案卡 / 能力档案页”。
   - 一侧是半脸/半身视觉占位，另一侧是能力说明、经历、标签、核心数字。
   - 不要做成普通文字列表。

3. `WorksGallery`
   - 作品类别：
     - AI 图片创作
     - AI 视频创作
     - 音乐 / 音频创作
     - 品牌营销项目
     - 自媒体内容与教程
     - Agent 工作流实验
   - 如果没有真实作品，先用高级占位卡：
     - 封面占位
     - 类型标签
     - 标题
     - 一句话说明
     - 状态：Coming Soon / Need Asset / Draft

4. `ExperienceMatrix`
   - 不要只做时间轴。
   - 用“经历如何组成多面能力”的方式表达：
     - 腾讯微信：平台内容生态与品牌营销。
     - 9377 游戏：广告创意、短视频、游戏产品表达。
     - 御宅文化：游戏/文旅/IP 项目管理与整合营销。
     - 广州通食界：品牌新媒体、客户沟通、AI 创意落地。

5. `ContactPortal`
   - Work with Dylan
   - Make AI content visible, repeatable, and valuable.
   - 邮箱：Dylan106112@foxmail.com
   - 社媒链接先做占位。
   - 电话先不展示。

## 技术栈

请优先使用：

- Vite + React + TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

可选：

- Lenis 做平滑滚动。
- Three.js 只在不会拖慢的情况下做轻量背景。如果复杂，先不用。

## 推荐 Skill / 插件 / MCP

请优先参考 `docs/claude-code-tooling-recommendations.md`。

本项目推荐使用顺序：

1. Browser / Playwright：用于本地网页截图验收，检查桌面端和移动端。
2. Figma MCP / Figma Dev Mode：当我提供 Figma 链接或设计稿时，用它读取设计上下文再实现，不要只凭截图猜。
3. Git / GitHub：每完成一个阶段做一次版本提交。
4. Image / Asset Processing：用于批量整理、压缩和命名作品素材。
5. Animation / Motion Skill：优先 Framer Motion，必要时再 GSAP。
6. Three.js / WebGL：只做轻量空间背景，不做复杂 3D 人物模型。

如果当前环境没有某个工具，不要阻塞开发；先用代码实现核心交互，再告诉我缺什么工具能进一步提升效果。

## 代码结构要求

请建立清晰目录：

- `src/components`
- `src/sections`
- `src/data`
- `src/styles`

请创建：

- `src/data/personas.ts`：管理 5 个 Dylan persona。
- `src/data/works.ts`：管理作品占位数据。
- `src/sections/HeroPersonaSwitcher.tsx`
- `src/sections/PersonaArchive.tsx`
- `src/sections/WorksGallery.tsx`
- `src/sections/ExperienceMatrix.tsx`
- `src/sections/ContactPortal.tsx`

## 视觉要求

- 整体偏高级深色沉浸空间。
- 中心人物必须是首屏视觉主角。
- 信息层使用 Apple / visionOS 风格玻璃 UI。
- 字体排版要克制，高级，不要像 PPT。
- 允许局部使用高饱和色作为 persona 标识，但不要全站紫蓝渐变。
- 动效要舒服，不能乱飞。

## 素材策略

真实素材暂时未整理时，请先用：

- `assets/reference-images/` 里的图作为风格参考或临时占位。
- 抽象渐变人物剪影。
- 高级 placeholder 卡片。

不要一次性扫描 `/Users/macos/Documents/Dylan的图视频创作` 下所有文件。那个目录很大。需要素材时先只读一级/二级目录，再让我确认要挑哪些素材。

## 执行要求

请直接创建并运行项目，不要只给建议。

步骤：

1. 初始化 Vite React TypeScript 项目。
2. 安装 Tailwind CSS、Framer Motion、lucide-react，必要时加 Lenis。
3. 先完成多面 persona 交互首屏，再做后续 section。
4. 移动端也要可用，不能文字溢出。
5. 完成后启动本地预览，并告诉我预览地址。

## 验收标准

- 一进网站就能感受到“Dylan 的多面人设”，不是普通简历页。
- 首屏中心人物和 persona 切换交互成立。
- 每个 persona 都有不同气质、不同能力说明。
- 作品区可以先占位，但必须预留图片、视频、音乐、品牌项目和 Agent 工作流类别。
- 玻璃 UI 有高级质感，文字清晰。
- 页面不卡，动效顺滑。
- 代码结构清楚，后续我可以继续让 AI 替换素材和扩展页面。
