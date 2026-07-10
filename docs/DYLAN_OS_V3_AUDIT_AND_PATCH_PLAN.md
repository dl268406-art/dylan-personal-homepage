# Dylan OS V3 项目审计结果与 Patch 执行计划

## 01 项目基础信息

### 项目路径

`/Users/macos/Documents/vibe coding 创作/Dylan个人主页网站`

### 技术栈

- Vite
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis 平滑滚动
- lucide-react 图标
- 静态资源主要通过 `public/` 目录提供

### 构建方式

当前 `package.json` 中定义的命令：

```bash
npm run dev
npm run build
npm run preview
```

实际构建链路：

```bash
tsc -b && vite build
```

### 静态资源目录

当前主要静态资源目录：

```text
public/
  assets/
    brand/
    detail/
    hero/
  works/
    anime/
    covers/
    game/
    jojo/
    screen/
    video/
```

当前项目外部素材源：

```text
/Users/macos/Documents/vibe coding 创作/素材/
/Users/macos/Documents/收藏素材存档/icon logo
/Users/macos/Documents/vibe coding 创作/Dylan个人主页网站/Dylan 作品展示
```

### 当前核心入口文件

```text
src/App.tsx
src/sections/V3MainMenu.tsx
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
src/data/achievements.ts
src/index.css
```

当前网站主入口不是多页面路由，而是一个单页应用。`App.tsx` 挂载首页主菜单和后续系统面板。

---

## 02 当前文件结构审计

### `src/App.tsx` 的作用

`App.tsx` 是当前应用主入口。

当前职责：

- 启用 Lenis 平滑滚动。
- 维护当前激活模块 `activeId`。
- 渲染 `V3MainMenu`。
- 渲染 `SystemPanels`。
- 点击模块后通过 `scrollIntoView` 跳转到对应内容区。

当前问题：

- 根容器仍使用深色背景：`bg-[#05070d] text-white`。
- 这个颜色基调与 Dylan OS V3 的白色液态玻璃系统方向冲突。

### `src/sections/V3MainMenu.tsx` 的作用

`V3MainMenu.tsx` 是当前首页 / 主菜单入口。

当前职责：

- 渲染首屏视频背景。
- 渲染顶部品牌栏。
- 渲染 `DYLAN HOME` 主标题。
- 渲染五个菜单入口：
  - 角色档案
  - 读取存档
  - 角色技能树
  - 任务成就
  - 地图指引
- 鼠标悬浮时显示模块预览面板。
- 切换不同菜单时切换背景视频和预览文案。

当前问题：

- 仍是 `DYLAN HOME`，不是 `Dylan OS`。
- 整体是黑底游戏主菜单，不是 Apple Vision Pro / Detroit Become Human 的未来身份系统。
- 使用了扫描线、深色遮罩、HUD 线条和较多英文辅助标签。
- 当前菜单功能清晰，但系统感不够，像“游戏皮肤主页入口”。

### `src/sections/SystemPanels.tsx` 的作用

`SystemPanels.tsx` 是当前后续所有内容页面的集中承载文件。

当前包含：

- `ArchivePanel`：角色档案 / 关于 Dylan
- `LoadPanel`：工作经历 / Save Slot
- `SkillPanel`：能力树
- `AchievementPanel`：作品案例 / Achievement Wall
- `WorkflowPanel`：制作工作流 / Mission Replay
- `MapPanel`：联系入口 / Map Guide
- `DetailSection`：统一详情页壳

当前问题：

- 一个文件承载所有页面，后续重构难度高。
- 页面壳统一，但当前统一的是黑底 HUD 风格，不是白色液态玻璃系统。
- 多个页面仍是文字卡片堆叠，不够“每一屏都值得截图发社媒”。
- `LoadPanel` 本质仍接近经历列表，不是 Career Map。
- `AchievementPanel` 仍偏作品集卡片网格，不是 Mission Case File。
- `SkillPanel` 仍偏文字能力卡，不是工具 logo 玻璃模块。

### 样式文件在哪里

当前核心样式文件：

```text
src/index.css
```

当前样式特点：

- Tailwind 基础指令在顶部。
- 多代历史样式混在同一文件中。
- 包含通用玻璃样式、旧版 game/persona 样式、`v3-*`、`v4-*` 样式。
- 当前大量样式服务于黑底、扫描线、HUD、深色卡片。

主要问题：

- 设计 token 没有围绕 Dylan OS V3 重建。
- 深色背景、彩色模块色、HUD 框线散落在大量类中。
- 白色空间、象牙白、冷银、液态玻璃、柔光阴影尚未形成统一系统。

### 图片资源如何引用

当前主要引用方式：

```text
/assets/brand/dylan-stone-logo.png
/assets/detail/archive.png
/assets/detail/load.png
/assets/detail/skills.png
/assets/detail/achievements.png
/assets/detail/map.png
/assets/hero/*.mp4
/works/**/*.jpg
```

当前引用方式以 `public/` 根路径静态访问为主。

外部素材不能直接稳定用于浏览器运行，建议复制到 `public/assets/` 下再通过 `/assets/...` 引用。

### 当前页面模块分别在哪些文件中

```text
首页 / Hero / 主菜单入口
src/sections/V3MainMenu.tsx

角色档案 / Character Archive
src/sections/SystemPanels.tsx -> ArchivePanel
src/data/portfolioV3.ts -> profileBasics / profileOneLine / proofStats / bestFor

经历 / Load Game
src/sections/SystemPanels.tsx -> LoadPanel
src/data/portfolioV3.ts -> saveSlots

技能 / Skill Tree
src/sections/SystemPanels.tsx -> SkillPanel
src/data/portfolioV3.ts -> skillBranches

项目 / Achievements
src/sections/SystemPanels.tsx -> AchievementPanel
src/data/achievements.ts -> achievementWall

创造流程 / Agent Workflow
src/sections/SystemPanels.tsx -> WorkflowPanel
src/data/portfolioV3.ts -> workflowModule / workflowSteps

联系 / Map Guide
src/sections/SystemPanels.tsx -> MapPanel
src/data/portfolioV3.ts -> mapNodes
```

项目中还存在旧版组件：

```text
src/sections/GameMainMenu.tsx
src/sections/PersonaArchive.tsx
src/sections/CharacterPanel.tsx
src/sections/WorksGallery.tsx
src/sections/ExperienceMatrix.tsx
src/sections/ContactPortal.tsx
```

这些旧组件不是当前主入口使用的页面，但会干扰后续 Agent 判断。后续可以在单独 Patch 中归档为 legacy，但本审计阶段不做任何移动或删除。

---

## 03 当前网站核心问题诊断

### 严重程度 P0：整体仍像黑底游戏简历，而不是 Dylan OS V3

当前网站信息完整，但视觉仍以深色背景、HUD 线框、扫描线、彩色模块点缀为主。

这与 Dylan OS V3 冻结方向冲突：

```text
Apple Vision Pro
Detroit Become Human
液态玻璃
白色空间
高级个人身份系统
未来个人品牌操作系统
```

当前更接近：

```text
黑底游戏菜单
HUD 简历
科技风作品集模板
```

### 严重程度 P0：哪些地方像网页版 PPT 简历

1. `Character Archive`

当前结构是：

```text
Identity
One Line
Proof
Best For
```

信息分组清楚，但视觉上仍是资料块堆叠。它没有形成“未来身份工牌”的核心记忆点。

2. `Load Game`

当前使用 Save Slot 卡片展示经历。虽然比普通时间线更好，但本质仍是履历卡片列表。

V3 要求是 `Career Map`：

```text
公司节点
城市
项目
成果
路径连接
职业任务路线
```

3. `Skill Tree`

当前是四个能力分支文字卡：

```text
Brand Quest
Content Engine
AI Creative System
Agent Workflow
```

结构合理，但像能力说明 PPT，不像未来工具系统。

4. `Agent Workflow`

当前是步骤卡片：

```text
Define
Concept
Visual
Build
Iterate
Content
```

内容正确，但视觉上像流程说明页，没有形成“创造引擎”的主视觉。

### 严重程度 P0：哪些地方大段文字堆叠

1. `LoadPanel`

每个 Save Slot 中包含：

- 公司
- 角色
- 任务类型
- 四条关键战果
- 多个能力升级标签

信息密度偏高，视觉上会接近简历段落拆块。

2. `AchievementPanel`

每个作品卡包含：

- 类型
- 标题
- 亮点
- 结果
- 工具
- 我的贡献
- 按钮

字段完整，但当 8 个卡片同时出现时，会变成作品集信息网格，缺少任务档案主次。

3. `WorkflowPanel`

步骤文案不长，但全部是文字卡，缺少流程图或视觉串联。

### 严重程度 P0：哪些地方黑底彩字 / 霓虹 / HUD 感过重

1. 全站背景

当前大量使用：

```text
#05070d
#020308
#03050a
text-white
bg-black
```

2. 首页

`V3MainMenu.tsx` 中有：

- 深色视频遮罩
- v4-grid
- v4-scan
- HUD 线条
- 黑色玻璃菜单
- 模块 hover 彩色高亮

3. 内容区

`SystemPanels.tsx` 中有：

- `v4-module-frame`
- `v4-frame-corner`
- 深色 detail hero
- 彩色模块 accent

4. 样式文件

`src/index.css` 中大量 `v4-*` 规则围绕黑底、扫描线、HUD 框架设计。

### 严重程度 P1：哪些地方英文过多

当前英文包括：

```text
DYLAN HOME
Personal Home v5.0
Main Menu
Character Archive
Load Game
Skill Tree
Achievements
Map Guide
Achievement Wall
Mission Replay
Core Question
ENTER ARCHIVE
ENTER ACHIEVEMENTS
VIEW CASE
SAVE
LV
Brand Quest
Content Engine
AI Creative System
Agent Workflow
```

Dylan OS V3 允许英文作为高级辅助标签，但中文必须承担核心信息。当前英文的视觉占比偏高，尤其在标题和按钮上会削弱中国招聘和商业合作场景的效率。

### 严重程度 P0：与 Apple Vision Pro / Detroit Become Human / 液态玻璃白色系统方向冲突的地方

1. 大面积黑底

V3 要求白色、象牙白、浅灰、透明玻璃、柔光阴影。

2. 扫描线和网格

当前扫描线和网格会把视觉拉向 HUD / 赛博界面，不符合白色高级身份系统。

3. 彩色模块分区

当前每个模块都有不同 accent：

```text
蓝
黄
绿
紫
```

这会导致页面风格各自发挥，不符合 V3 的统一液态玻璃系统。

4. 边框过多

当前很多卡片、按钮、角标都有边框和 HUD corner，容易显得游戏 UI 化，而不是 Apple Vision Pro 的柔和空间界面。

5. 图片与信息割裂

当前 detail hero 图片多作为背景氛围，信息还是靠文字卡片承担。V3 要求图片承担信息表达，例如工牌、地图、任务档案封面、工具模块。

### 应该保留的部分

1. 当前信息架构的基础分区可以保留

```text
首页
角色档案
职业经历
能力系统
项目案例
创造流程
联系入口
```

2. 当前内容数据已经比较完整

特别是：

- 个人定位
- 关键数据
- 四段工作经历
- 代表作品
- AI Agent / Vibe Coding 工作流

3. 首页主菜单交互可以保留

但视觉需要从黑底游戏菜单改为 Dylan OS 启动界面。

4. Framer Motion / Lenis 可以保留

但动效应减少炫技，转为轻微空间感、玻璃浮动、柔和过渡。

5. `achievementWall` 的字段结构可以保留

但展示方式要从作品卡片网格升级为 Mission Case File。

---

## 04 素材路径可用性检查

### 工牌图

路径：

```text
/Users/macos/Documents/vibe coding 创作/素材/工牌设计/ChatGPT Image 2026年7月8日 17_37_11.png
```

检查结果：可访问。

用途：

- 用于 `Character Profile / 角色档案`。
- 作为未来透明身份工牌核心视觉。

是否需要复制到 `public/assets`：

需要。

原因：

浏览器不应直接依赖项目外绝对路径。Vite 静态资源应放入 `public/`，通过站内路径引用。

建议放置路径：

```text
public/assets/identity/dylan-id-card.png
```

后续代码推荐引用路径：

```text
/assets/identity/dylan-id-card.png
```

### 过往公司 logo

路径：

```text
/Users/macos/Documents/vibe coding 创作/素材/过往工作公司 logo 素材
```

检查结果：可访问。

当前可直接使用的素材：

```text
腾讯微信 logo.png
9377logo.png
御宅 logo.png
通食界 logo.png
```

用途：

- 用于 `Career Map / 职业地图`。
- 对应四个职业节点：
  - 腾讯 · 微信
  - 9377 游戏
  - 御宅文化
  - 广州通食界 / 王老吉刺柠吉项目

是否需要复制到 `public/assets`：

需要。

建议放置路径：

```text
public/assets/career-map/logos/tencent-wechat.png
public/assets/career-map/logos/9377.png
public/assets/career-map/logos/otaku.png
public/assets/career-map/logos/tongshijie.png
```

后续代码推荐引用路径：

```text
/assets/career-map/logos/tencent-wechat.png
/assets/career-map/logos/9377.png
/assets/career-map/logos/otaku.png
/assets/career-map/logos/tongshijie.png
```

### 作品展示素材

路径：

```text
/Users/macos/Documents/vibe coding 创作/Dylan个人主页网站/Dylan 作品展示
```

检查结果：可访问。

当前可见目录：

```text
Dylan 作品展示/图片创意作品
Dylan 作品展示/视频创意作品
```

用途：

- 用于 `Mission Case File / 任务档案`。
- 为重点案例提供大图封面或视频封面。

是否需要复制到 `public/assets`：

需要，但不建议整包复制。

原因：

该目录素材体积大，包含大量过程资料。应该由 Dylan 或项目总控先确认精选素材，再复制到项目静态目录。

建议放置路径：

```text
public/assets/missions/ai-game-hero.png
public/assets/missions/yanyun-case.png
public/assets/missions/dylan-os-case.png
public/assets/missions/spiderman-desk.png
public/assets/missions/jojo-figure.png
public/assets/missions/playlist-card.png
```

后续代码推荐引用路径：

```text
/assets/missions/ai-game-hero.png
/assets/missions/yanyun-case.png
/assets/missions/dylan-os-case.png
```

### 工具 logo

路径：

```text
/Users/macos/Documents/收藏素材存档/icon logo
```

检查结果：可访问。

当前可直接使用的素材包括：

```text
codex-color.png
Claude by Anthropic-iOS-512x512.png
ChatGPT-iOS-512x512.png
seedance logo.png
kling-color.png
deepseek-color.png
Google Gemini Enterprise-iOS-512x512.png
DaVinci Resolve.webp
抖音-iOS-512x512.png
哔哩哔哩-弹幕番剧直播高清视频-iOS-512x512.png
微信-iOS-512x512.png
```

用途：

- 用于 `Skill Tree / 能力树`。
- 用工具 logo 玻璃模块展示 AI Agent、AI 视觉、AI 视频、设计工具、内容平台。

是否需要复制到 `public/assets`：

需要。

建议放置路径：

```text
public/assets/skill-system/logos/codex.png
public/assets/skill-system/logos/claude.png
public/assets/skill-system/logos/chatgpt.png
public/assets/skill-system/logos/seedance.png
public/assets/skill-system/logos/kling.png
public/assets/skill-system/logos/deepseek.png
public/assets/skill-system/logos/gemini.png
public/assets/skill-system/logos/davinci-resolve.webp
public/assets/skill-system/logos/douyin.png
public/assets/skill-system/logos/bilibili.png
public/assets/skill-system/logos/wechat.png
```

后续代码推荐引用路径：

```text
/assets/skill-system/logos/codex.png
/assets/skill-system/logos/claude.png
/assets/skill-system/logos/kling.png
```

### 可能需要补充的素材

当前未在扫描结果中确认存在：

```text
Midjourney logo
Liblib logo
Figma logo
Adobe logo
OpenClaw logo
王老吉 / 刺柠吉项目相关视觉素材
Dylan OS 专属浅色系统背景
Creation Engine 流程图主视觉
```

如果暂时缺失，建议使用统一占位符：

```text
public/assets/placeholders/image-needed.png
public/assets/placeholders/logo-needed.png
public/assets/placeholders/mission-cover-needed.png
```

占位文案统一：

```text
素材待补充
建议补充：白色空间 / 液态玻璃 / 高级产品摄影感 / Dylan 本人或项目主视觉
```

---

## 05 Dylan OS V3 页面重构方向

### 01 Hero / 主菜单入口

#### 当前问题

- 当前标题是 `DYLAN HOME`，不是 `Dylan OS`。
- 黑底视频背景和 HUD 菜单过重。
- 首屏像游戏主菜单皮肤，不像未来个人品牌操作系统入口。
- 英文辅助标签过多。

#### V3 改造目标

把首页改成 Dylan OS 启动界面。

用户第一眼应理解：

```text
这是 Dylan 的未来个人身份系统。
这是个人品牌操作系统。
这不是普通个人主页。
```

#### 推荐布局

```text
Dylan OS
个人品牌操作系统

广告营销项目经理 / AI 创作者 / Vibe Coding 实践者

系统模块：
01 角色档案
02 职业地图
03 任务档案
04 能力树
05 创造引擎
06 通讯终端

主按钮：
进入系统
```

#### 推荐视觉风格

- 白色或象牙白空间背景。
- 人物主视觉作为柔和背景，不要压住信息。
- 液态玻璃启动面板。
- Apple Vision Pro 式柔光和透明层。
- Detroit Become Human 的身份终端感。

#### 需要用到的素材

- 浅色人物主视觉或现有人物视频的浅色处理版本。
- Dylan OS 标识。
- 液态玻璃纹理或柔光背景。

#### 不应该出现的设计

- 大面积黑底。
- 赛博朋克霓虹。
- 大量 HUD 边框。
- 英文大标题压过中文信息。
- 乱码式系统小字。

### 02 Character Profile / 角色档案

#### 当前问题

- 当前是资料模块，不是身份工牌。
- 信息完整，但视觉记忆点不足。
- `Dylan` 英文视觉占比仍偏高，中文“邓磊”不够像核心身份。

#### V3 改造目标

把“关于我”改为未来个人身份档案。

核心视觉：

```text
透明身份工牌
邓磊
Dylan
身份标签
关键数据
```

#### 推荐布局

```text
左侧：工牌图主视觉
右侧：身份解释和验证数据

姓名：邓磊 / Dylan
定位：广告营销项目经理 + AI 创作者 + Vibe Coding 实践者
方向：品牌内容 / 游戏IP / AI创意 / 社媒运营
数据：5Y+ / 30+ / 2亿+ / AI Workflow
```

#### 推荐视觉风格

- Apple Vision Pro 玻璃工牌。
- 白色空间。
- 柔和阴影。
- 中文姓名作为主信息。
- 英文只做小面积辅助标签。

#### 需要用到的素材

```text
工牌图：
/Users/macos/Documents/vibe coding 创作/素材/工牌设计/ChatGPT Image 2026年7月8日 17_37_11.png
```

建议复制到：

```text
public/assets/identity/dylan-id-card.png
```

#### 不应该出现的设计

- 传统“关于我”段落。
- 大段自我介绍。
- 黑色角色卡。
- 游戏装备属性卡。
- 英文 `Identity Scan`、`ROLE`、`EDGE` 这类占主体的视觉标签。

### 03 Career Map / 职业地图

#### 当前问题

- 当前是 Save Slot 经历卡片。
- 虽然有游戏化命名，但仍像简历经历列表。
- 缺少地图感、路线感、节点感。
- 公司 logo 没有参与信息表达。

#### V3 改造目标

把工作经历改成四个职业节点串联的任务路线图。

节点：

```text
腾讯 · 微信
9377 游戏
御宅文化
广州通食界 / 王老吉刺柠吉项目
```

#### 推荐布局

```text
职业地图主视觉

节点 01：腾讯 · 微信
平台内容生态 / 视频号 / 直播专题
成果：3000万+ 播放项目

节点 02：9377 游戏
游戏广告创意 / 短视频投放素材
成果：官方抖音涨粉 1万+

节点 03：御宅文化
游戏/IP整合营销 / 大话西游2
成果：2亿+ 曝光 / 100+ 爆款视频

节点 04：广州通食界 / 王老吉刺柠吉
品牌自媒体代运营 / AI品牌内容探索
成果：6746万+ 话题曝光
```

#### 推荐视觉风格

- 浅色未来地图。
- 玻璃节点。
- 公司 logo 悬浮在节点上。
- 路径线连接四个阶段。
- 每个节点像任务地点，不像简历卡片。

#### 需要用到的素材

```text
腾讯微信 logo.png
9377logo.png
御宅 logo.png
通食界 logo.png
```

建议复制到：

```text
public/assets/career-map/logos/
```

#### 不应该出现的设计

- 传统时间线。
- Save Slot 履历卡。
- 大段岗位职责。
- 无图标、无地图、无路径的文字列表。

### 04 Mission Case File / 任务档案

#### 当前问题

- 当前仍是作品卡片网格。
- 图片没有成为主要叙事载体。
- 字段完整，但视觉像作品集模板。
- 缺少“3A 任务档案”的主次关系。

#### V3 改造目标

把项目案例改成任务档案卡片系统。

每个项目都像一个任务文件：

```text
项目封面
任务目标
我的角色
AI工具
制作流程
最终成果
```

#### 推荐布局

桌面端：

```text
左侧：大图封面 / 任务视觉
右侧：任务信息
下方：其他任务档案缩略入口
```

优先任务：

```text
AI 3A 游戏主角
燕云十六声 144 万播放
Dylan OS 网站制作过程
蜘蛛侠桌面穿越
JOJO 精密仪器手办
AI 悬浮歌单卡片
```

#### 推荐视觉风格

- 大图优先。
- 白色玻璃任务面板。
- 视觉像高级任务档案，不是作品集卡片。
- 文字辅助说明，不抢主视觉。

#### 需要用到的素材

```text
Dylan 作品展示/图片创意作品
Dylan 作品展示/视频创意作品
```

建议精选后复制到：

```text
public/assets/missions/
```

#### 不应该出现的设计

- 普通作品集卡片网格。
- 全部作品平铺。
- 图片很小、文字很多。
- 每个案例风格不统一。

### 05 Skill Tree / 能力树

#### 当前问题

- 当前是文字能力卡。
- 工具 logo 没有参与视觉表达。
- 不像 AI 工具系统或未来能力树。

#### V3 改造目标

使用工具 logo 立体方块或玻璃模块展示能力系统。

分类：

```text
AI Agent
AI 视觉
AI 视频
设计工具
内容平台
```

#### 推荐布局

```text
能力树中心：Dylan OS

分支 01：AI Agent
Codex / Claude / OpenClaw

分支 02：AI 视觉
GPT Image / Midjourney / Liblib

分支 03：AI 视频
Kling / Seedance

分支 04：设计工具
Figma / Adobe / DaVinci Resolve

分支 05：内容平台
抖音 / 小红书 / B站 / 公众号
```

每个工具模块包含：

```text
工具 logo
用途
能交付什么
对应案例
```

#### 推荐视觉风格

- 玻璃方块。
- 柔和悬浮。
- 统一 icon 尺寸。
- 白色空间中形成能力网络。

#### 需要用到的素材

```text
/Users/macos/Documents/收藏素材存档/icon logo
```

建议复制到：

```text
public/assets/skill-system/logos/
```

#### 不应该出现的设计

- 普通进度条。
- LV 属性卡。
- 黑色技能面板。
- 工具名纯文字堆叠。
- 花哨霓虹连线。

### 06 Creation Engine / 创造引擎

#### 当前问题

- 当前是步骤卡片。
- 没有形成“创造引擎”的系统视觉。
- 还不像一个可分享的 Vibe Coding 案例。

#### V3 改造目标

展示 Dylan 如何用 AI Agent 把创意从洞察、概念、Prompt、视觉、代码、上线、复盘完整跑通。

#### 推荐布局

```text
创造引擎主流程：

洞察
概念
Prompt
视觉生成
代码实现
上线
复盘
内容复用
```

每一步展示：

```text
输入
使用工具
输出物
可复用内容
```

#### 推荐视觉风格

- 浅色流程引擎。
- 液态玻璃流程节点。
- 中央流线或环形系统。
- 适合截图传播。

#### 需要用到的素材

- Prompt 面板截图或占位图。
- Codex / Claude / AI 图像工具 logo。
- Dylan OS 版本演化截图。
- 统一流程图背景。

#### 不应该出现的设计

- 普通步骤列表。
- 大段制作说明。
- 黑底命令行风。
- “技术教程页面”式排版。

### 07 Connect Terminal / 通讯终端

#### 当前问题

- 当前是联系卡片和下一步入口。
- 信息可用，但还是普通网站联系区。
- 不像未来个人系统的通讯终端。

#### V3 改造目标

把联系页改成未来个人系统的通讯终端。

#### 推荐布局

```text
通讯终端 Connect Terminal

求职机会
商业合作
作品入口
简历下载
社媒入口
直接联系
```

#### 推荐视觉风格

- 白色玻璃终端。
- 清晰行动按钮。
- 信息少而明确。
- 不做普通 footer。

#### 需要用到的素材

- 邮箱 / 电话 / 简历图标。
- 社媒平台 logo。
- 简历 PDF 文件或下载路径。

#### 不应该出现的设计

- 普通 footer。
- 大段联系说明。
- 社媒链接堆叠。
- 黑底联系卡。

---

## 06 分阶段 Patch 执行计划

### Patch 1：全局 Design System 重构

#### 目标

把当前黑底 HUD 视觉系统重构为 Dylan OS V3 白色液态玻璃设计系统。

核心目标：

```text
从黑底游戏菜单
转向
白色空间 / 液态玻璃 / 冷银 / 柔光 / 高级身份系统
```

#### 涉及文件

```text
src/index.css
src/App.tsx
src/sections/V3MainMenu.tsx
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
```

#### 不涉及文件

```text
src/data/achievements.ts
src/sections/GameMainMenu.tsx
src/sections/PersonaArchive.tsx
src/sections/CharacterPanel.tsx
src/sections/WorksGallery.tsx
src/sections/ExperienceMatrix.tsx
src/sections/ContactPortal.tsx
public/works/
Dylan 作品展示/
```

#### 具体改动范围

- 建立 V3 设计 token：
  - 象牙白
  - 浅灰
  - 冷银
  - AI Blue
  - 透明玻璃
  - 柔光阴影
- 移除或弱化：
  - 黑底
  - 扫描线
  - HUD 网格
  - 大量边框
  - 彩色模块强区分
- 把首页和内容区统一为浅色系统。
- 保留现有信息架构，不在 Patch 1 重排所有页面。
- 将英文按钮和标题逐步中文化。

#### 风险点

- 当前视频和图片素材多为深色背景，直接放到白色系统中可能不协调。
- 原有文字颜色大量基于深色背景，切换浅色后需要整体检查对比度。
- 液态玻璃如果对比不足，会变成“白糊一片”。
- 如果一次性改太多页面布局，容易失控。

#### 验收标准

- 打开首页第一感觉是“未来个人身份系统”，不是“黑色游戏菜单”。
- 页面主背景不再是大面积黑色。
- 中文信息优先，英文只作为辅助。
- 没有明显霓虹、赛博朋克、乱码小字。
- 所有页面视觉语言统一，不再每个模块一个颜色风格。

### Patch 2：Character Profile 角色档案页

#### 目标

把当前 `Character Archive` 从资料模块重构为未来透明身份工牌。

#### 涉及文件

```text
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
public/assets/identity/
```

#### 素材需求

需要复制工牌图：

```text
来源：
/Users/macos/Documents/vibe coding 创作/素材/工牌设计/ChatGPT Image 2026年7月8日 17_37_11.png

目标：
public/assets/identity/dylan-id-card.png
```

#### 具体改动范围

- 用工牌图作为 `Character Profile` 核心视觉。
- 中文“邓磊”作为主身份信息。
- 英文 `Dylan` 作为辅助标签。
- 保留核心信息：
  - 品牌营销项目经理
  - AI 内容创作者
  - Vibe Coding 实践者
  - 广州 / 深圳
  - 在职看机会
- 验证数据展示为小型玻璃数据块：
  - 5Y+
  - 30+
  - 2亿+
  - 10万+
  - AI Workflow

#### 风险点

- 工牌图比例可能不适合当前页面容器。
- 如果工牌图已经包含文字，页面文字可能重复。
- 工牌图风格如果偏暗，需要和 V3 浅色系统调和。

#### 验收标准

- 角色档案页第一眼像“未来身份工牌”，不是“关于我”卡片。
- 中文姓名足够突出。
- HR 能在 30 秒内看懂身份、经验、方向。
- 页面适合单独截图发社媒。

### Patch 3：Career Map 职业地图页

#### 目标

把 `Load Game` 从 Save Slot 经历列表重构为职业地图。

#### 涉及文件

```text
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
public/assets/career-map/logos/
```

#### 素材需求

需要复制公司 logo：

```text
来源：
/Users/macos/Documents/vibe coding 创作/素材/过往工作公司 logo 素材

目标：
public/assets/career-map/logos/tencent-wechat.png
public/assets/career-map/logos/9377.png
public/assets/career-map/logos/otaku.png
public/assets/career-map/logos/tongshijie.png
```

#### 具体改动范围

- 将 `Load Game` 命名和表现改为 `Career Map / 职业地图`。
- 四个节点串联：
  - 腾讯 · 微信
  - 9377 游戏
  - 御宅文化
  - 广州通食界 / 王老吉刺柠吉项目
- 每个节点包含：
  - 公司 logo
  - 时间
  - 任务类型
  - 代表成果
  - 能力沉淀
- 桌面端做地图路线。
- 移动端做纵向路线，不强行复刻地图。

#### 风险点

- 公司 logo 尺寸和透明背景不统一，需要统一处理。
- 职业地图不能变成花哨路线图，必须保持招聘方可读性。
- 广州通食界与王老吉刺柠吉项目的关系要表达准确。

#### 验收标准

- 用户第一眼看到职业路径，而不是简历时间线。
- 四个公司节点清晰。
- 每个节点有结果数据。
- 地图感强，但不牺牲信息阅读。

### Patch 4：Mission Case File 任务档案页

#### 目标

把 `Achievement Wall` 从作品集卡片网格重构为任务档案系统。

#### 涉及文件

```text
src/sections/SystemPanels.tsx
src/data/achievements.ts
public/assets/missions/
```

#### 素材需求

需要从作品展示素材中筛选封面：

```text
来源：
/Users/macos/Documents/vibe coding 创作/Dylan个人主页网站/Dylan 作品展示

目标：
public/assets/missions/
```

优先需要：

```text
ai-game-hero.png
yanyun-case.png
dylan-os-case.png
spiderman-desk.png
jojo-figure.png
playlist-card.png
```

#### 具体改动范围

- 页面名改为 `Mission Case File / 任务档案`。
- 不再平铺所有作品。
- 优先展示 3 个重点任务：
  - AI 3A 游戏主角
  - 燕云十六声 144 万播放
  - Dylan OS 网站制作过程
- 其他作品作为任务档案列表或缩略节点。
- 每个 Mission 包含：
  - 任务封面
  - 任务目标
  - 我的角色
  - 使用工具
  - 制作流程
  - 最终成果
  - 可复用内容

#### 风险点

- 素材过多，如果不筛选会变乱。
- 封面风格不统一会拉低整站高级感。
- 如果文字仍然太多，会继续像作品集说明页。

#### 验收标准

- 页面第一眼是“大图任务档案”，不是作品卡片网格。
- 每个案例能说明 Dylan 的价值。
- 至少 3 个重点 Mission 达到可截图传播标准。
- 没有模板作品集感。

### Patch 5：Skill Tree + Creation Engine

#### 目标

把能力树和创造引擎从文字说明升级为可视化系统。

#### 涉及文件

```text
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
public/assets/skill-system/logos/
public/assets/creation-engine/
```

#### 素材需求

工具 logo 来源：

```text
/Users/macos/Documents/收藏素材存档/icon logo
```

建议复制：

```text
public/assets/skill-system/logos/codex.png
public/assets/skill-system/logos/claude.png
public/assets/skill-system/logos/chatgpt.png
public/assets/skill-system/logos/seedance.png
public/assets/skill-system/logos/kling.png
public/assets/skill-system/logos/gemini.png
public/assets/skill-system/logos/davinci-resolve.webp
public/assets/skill-system/logos/douyin.png
public/assets/skill-system/logos/bilibili.png
public/assets/skill-system/logos/wechat.png
```

可能需要补充：

```text
Midjourney
Liblib
Figma
Adobe
OpenClaw
```

#### 具体改动范围

Skill Tree：

- 改为工具 logo 玻璃模块。
- 按能力分类：
  - AI Agent
  - AI 视觉
  - AI 视频
  - 设计工具
  - 内容平台
- 每个工具展示用途、交付结果、关联案例。

Creation Engine：

- 从步骤卡改为流程引擎。
- 流程：
  - 洞察
  - 概念
  - Prompt
  - 视觉生成
  - 代码实现
  - 上线
  - 复盘
  - 内容复用

#### 风险点

- 工具 logo 风格不统一。
- 玻璃模块太多会像 icon wall，需要控制数量和层级。
- Creation Engine 如果只是横向流程图，会像 PPT，需要有系统感。

#### 验收标准

- Skill Tree 第一眼能看出 Dylan 的 AI 工具系统。
- 工具不是堆 logo，而是说明“能做什么”。
- Creation Engine 能说明网站如何被 AI Agent 创造。
- 这两页都具备社媒截图传播价值。

### Patch 6：全站动效、响应式和最终验收

#### 目标

完成 Dylan OS V3 全站体验收口。

#### 涉及文件

```text
src/index.css
src/App.tsx
src/sections/V3MainMenu.tsx
src/sections/SystemPanels.tsx
src/data/portfolioV3.ts
src/data/achievements.ts
```

#### 具体改动范围

- 检查桌面端每一屏是否值得截图。
- 检查移动端是否清晰可读。
- 动效统一：
  - 轻微浮动
  - 柔和过渡
  - 玻璃层次变化
- 禁止新增无意义炫酷动效。
- 检查中文优先。
- 检查黑底、HUD、英文过多是否回潮。
- 补齐素材占位提示。

#### 风险点

- 移动端不能强行复刻桌面端复杂空间布局。
- 动效过多会重新变成炫技 Demo。
- 白色玻璃系统要控制对比度，否则可读性下降。

#### 验收标准

- 首页像 Dylan OS，不像 Dylan Home。
- 角色档案像未来身份工牌。
- 职业经历像 Career Map。
- 项目案例像 Mission Case File。
- 能力树像工具系统。
- 创造引擎像 AI Agent 工作流案例。
- 通讯终端不像普通 footer。
- 全站没有大面积黑底、霓虹、HUD、模板作品集感。

---

## 07 全站设计禁止项

后续开发中明确禁止：

1. 大面积黑底

禁止把全站主背景继续设为黑色、深蓝黑、纯暗场。

2. 赛博朋克霓虹

禁止紫蓝霓虹、电竞灯效、廉价未来感。

3. HUD 边框

禁止大量角标、扫描框、瞄准线、游戏装备卡式边框。

4. 乱码小字

禁止为了科技感堆无意义英文、数字、系统字符。

5. 英文过多

中文承担核心信息。英文只做辅助标签，不做主叙事。

6. 简历 Word 文档式段落

禁止大段自我介绍、岗位职责堆叠、履历原文复制。

7. 普通进度条

能力树不能做成进度条、百分比条、普通 LV 属性卡。

8. 模板作品集卡片

项目案例不能只是图片 + 标题 + 标签网格。

9. 每个模块不同风格

禁止首页、档案、地图、案例、能力树各自一套视觉语言。全站必须统一在 Dylan OS V3 白色液态玻璃系统下。

10. 无素材乱占位

没有素材时必须使用统一占位符，并标注需要补充的素材方向。

---

## 08 下一步建议执行顺序

### 下一步最应该先执行哪个 Patch

建议先执行：

```text
Patch 1：全局 Design System 重构
```

原因：

- 当前最大问题不是某一页文案，而是全站视觉系统方向错误。
- 如果不先从黑底 HUD 切到 Dylan OS V3 白色液态玻璃系统，后面每一页都会继续被旧视觉拖住。
- Patch 1 不需要马上重做所有页面内容，只需要先建立统一视觉基底。

### 为什么不能直接全站重构

不能直接全站重构，原因有四个：

1. 风险太高

当前网站已经有完整信息和可运行结构。直接全站重构容易引入大量布局、响应式和素材问题。

2. 素材尚未全部进入项目

工牌图、公司 logo、工具 logo、任务封面还在项目外部，需要按优先级复制和整理。

3. V3 视觉系统需要先统一

如果没有先建立统一 Design System，每页单独改会再次变成“每个模块不同风格”。

4. 验收困难

一次性改完所有页面，很难判断问题来自设计系统、素材、布局还是内容结构。

### 执行 Patch 1 前是否需要补素材

Patch 1 不强制需要补齐全部素材。

但建议至少准备或确认：

```text
1. 工牌图是否作为 Patch 2 使用
2. 公司 logo 是否允许复制到 public/assets
3. 是否已有浅色主视觉背景可用于首页
```

Patch 1 可以先使用统一占位符，不等待所有作品素材。

### 执行 Patch 1 后应该如何验收

Patch 1 后建议按以下标准验收：

1. 首页截图验收

打开首页，第一眼是否更像：

```text
Apple Vision Pro / Detroit Become Human / Dylan OS
```

而不是：

```text
黑底游戏菜单 / HUD 简历
```

2. 色彩验收

检查是否仍有大面积黑底。如果还有，Patch 1 未完成。

3. 中文优先验收

检查首屏核心信息是否由中文承担，英文是否只是辅助。

4. 系统统一验收

检查首页和内容区是否属于同一个视觉系统。

5. 社媒截图标准

至少首页第一屏应该具备截图传播价值。

6. 不破坏信息结构

Patch 1 后页面仍应保留：

```text
角色档案
职业地图或经历入口
任务档案或作品入口
能力树
创造引擎
通讯终端
```

---

## 最终结论

当前项目不是要推倒重来，而是要从 V5 黑底游戏菜单简历，系统性升级为 Dylan OS V3 白色液态玻璃个人品牌操作系统。

最关键的执行原则：

```text
先统一 Design System
再逐页替换核心视觉
最后做动效和响应式收口
```

如果跳过 Patch 1，后续任何页面优化都会继续被旧的黑底 HUD 视觉拖回“游戏皮肤简历”。
