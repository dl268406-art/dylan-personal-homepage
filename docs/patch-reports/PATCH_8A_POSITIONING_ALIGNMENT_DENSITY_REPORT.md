# Patch 8A：Positioning, Bilingual Navigation, Alignment & Density 执行报告

## 01 本轮目标

本轮完成 Dylan OS V3 最终视觉收口中的定位、命名、基础对齐和信息密度调整，重点解决以下问题：

- 首屏未能第一时间明确表达“这是邓磊 Dylan 的个人主页”；
- 一级菜单在首页、预览卡、Side Rail 与 Section Gate 中存在多套命名；
- 角色档案中的个人作品播放数据仍停留在旧口径；
- Skill Tree 同排卡片底边、内部模块和 footer 节奏不一致；
- Vibe Coding 案例与 Connection Terminal 纵向篇幅过长；
- 在压缩内容的同时，必须保留 Patch 7B.2 的 Auto Cruise 交互和原有社媒链接。

本轮没有进入 Final QA，也没有重写首页视频、作品巡航或外部链接逻辑。

## 02 修改文件

- `src/data/portfolioV3.ts`
- `src/sections/V3MainMenu.tsx`
- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `docs/patch-reports/PATCH_8A_POSITIONING_ALIGNMENT_DENSITY_REPORT.md`

本轮未修改：

- `src/data/achievements.ts`
- 首页视频素材及其映射逻辑
- Character Profile 工牌素材
- Career Map 公司 Logo 素材
- Skill Tree 图标素材文件
- 个人作品 Auto Cruise 状态与拖拽实现
- 社媒链接地址

## 03 首屏品牌定位如何调整

首屏定位由偏抽象的系统标题调整为明确的个人身份入口：

- 顶部辅助标签：`PERSONAL BRAND OS / PORTFOLIO & RESUME`
- 主身份：`邓磊 Dylan`
- 系统名称：`个人主页 OS`
- 顶部品牌签名：`邓磊 Dylan / Personal Brand OS`
- 主叙事继续使用中文，英文仅保留为系统辅助标签。

菜单结构、人物素材、视频逻辑和左右构图保持不变，仅调整标题层级、文案和双语菜单表达。

## 04 为什么采用“邓磊 Dylan / 个人主页 OS”

`邓磊 Dylan` 先回答访客最直接的问题：这个网站属于谁。`个人主页 OS` 再解释网站的产品形态，保留 Personal Brand Operating System 的核心概念。

这种顺序避免访客只看到抽象的 `Dylan OS`，却无法立即判断它是个人主页、作品集还是独立产品。同时没有退回普通“个人简历”标题，仍然保留未来个人操作系统的品牌设定。

## 05 双语菜单如何统一

五个一级入口统一为三层信息：

1. 英文系统标签
2. 中文页面名称
3. 中文功能说明

首页菜单、hover preview、Side Rail、Workspace 导航、Section Gate 和相关无障碍标签均沿用同一套数据来源。首页菜单新增轻量英文标签，但中文仍是主要视觉信息。

第 02 项不再混用“读取存档 / 职业地图 / 职业路线”，统一为 `CAREER ROUTE / 职业路线 / 查看工作经历`。“读取存档”仅保留在内容语境或历史视觉概念中，不再作为一级页面名称。

## 06 五个页面最终命名

| 编号 | 英文系统标签 | 中文页面名称 | 功能说明 |
| --- | --- | --- | --- |
| 01 | PROFILE | 角色档案 | 读取身份信息 |
| 02 | CAREER ROUTE | 职业路线 | 查看工作经历 |
| 03 | SKILL TREE | 角色技能树 | 展开能力节点 |
| 04 | MISSION ARCHIVE | 任务成就 | 浏览作品案例 |
| 05 | CONNECTION | 连接终端 | 联系与关注 |

## 07 300万+ 数据如何更新

角色档案 Proof 数据中的旧口径：

- `10万+ / 个人 AI 内容播放作品`

已更新为：

- `300万+ / 个人自媒体作品累计播放 / 曝光`

其他数据 `5Y+`、`30+`、`2亿+`、`AI` 保持不变。数字使用中文单位，没有改成 `300w+`。

## 08 Skill Tree 对齐问题根因

根因不是单一的卡片高度，而是卡片内部内容结构不同：

- Brand Quest 的品牌证据和 Campaign Brief 模块高度与右侧 icon matrix 不一致；
- deliverables 依赖各自内容自然流，导致同排 footer 位置不同；
- 卡片容器虽处于同一 Grid，但内部没有统一的行轨道；
- 仅使用 `margin-top: auto` 会制造不可控的大块空白。

修复方式：

- Skill 卡片统一为 `header / description / visual / footer` 四段 Grid；
- 同排卡片使用 `stretch`，卡片本体保持 `height: 100%`；
- process rail 与 deliverables 合并到统一 footer wrapper；
- 压缩 Brand Quest 的 logo、brief、chip 和内部 gap，使左右视觉密度接近；
- 不依赖新增大段空白完成等高。

## 09 主动发现并修复的其他基础视觉问题

- Side Rail 增加统一英文小标签，激活项仍以中文标题和中文说明为主；
- Career Route 与 Mission Archive 内部辅助标签同步一级命名，避免 Section Gate 与正文再次出现冲突；
- Creator Network 桌面端改为六节点紧凑横向 Rail，减少原节点图上下空洞；
- Connection Terminal 的资源和联系方式合并为同一底栏，减少重复段落；
- Vibe Coding 的 Agent 与阶段信息改为紧凑网格和轨道，不再堆叠大卡；
- 统一检查 1728px、1440px 和 390px 的横向边界，三档均未出现横向溢出；
- 浏览器控制台检查未发现运行时报错。

## 10 Vibe Coding 如何压缩

桌面端 Vibe Coding CASE 01 调整为紧凑 Case Console：

- 保留 Dylan OS 首屏截图和案例定位；
- 右侧保留 `CASE 01`、项目名称、简介和 CTA；
- 四个协作角色压缩为 2×2 Agent 摘要：
  - Dylan：Creative Director / Product Owner
  - Claude Code：Project Brain
  - Codex：Execution Engineer
  - GPT / GPT Image：Creative & Visual Partner
- 五阶段流程压缩为 `Concept / Visual / Architecture / Build / Publish` 横向轨道；
- 完整职责和阶段说明移入默认关闭的“展开制作流程” disclosure；
- 保留 Claude Code“项目大脑”和 Codex“执行工程师”的角色表达；
- 保留未来扩展 CASE 02 / CASE 03 的结构能力。

桌面实测高度已落入目标区间：

- 1728px：734px
- 1440px：696px

## 11 Connection Terminal 如何压缩

Connection Terminal 重组为三层紧凑结构：

1. Primary Actions：求职机会、项目合作
2. Creator Network：六个平台的一行六节点紧凑 Rail
3. Resources + Direct Contact：作品、知识库、Email、Phone、Resume 与复制邮箱合并底栏

知识库保持次级权重，没有成为最大入口；重复 intro、说明和分散联系模块被收敛。移动端不设置固定高度，继续自然单列。

桌面实测高度：

- 1728px：630px
- 1440px：617px

## 12 哪些 7B.2 功能保持不变

本轮没有重写 Spatial Showcase Deck 的交互状态，以下功能均保持：

- 自动缓慢横向巡航；
- `mouseenter` 暂停；
- `mouseleave` 延时恢复；
- wheel 横向浏览；
- pointer drag；
- mobile touch；
- 无缝循环；
- reduced motion；
- 重复组 `aria-hidden`；
- 所有文字仍仅绑定 activeIndex，不恢复 hover 多状态 DOM 重排。

浏览器实测：轨道位置在约 2.2 秒内从 19 变化到 81；鼠标进入后 700ms 内维持 81，确认自动巡航和 hover pause 正常。

抖音、B站、小红书、YouTube、GitHub、公众号、Email、Phone、Resume 和飞书知识库的链接值保持不变；本轮没有打开、验证或抓取外部页面。

## 13 桌面与移动端截图验证

已使用真实浏览器完成三档尺寸验证，并输出截图：

- `docs/patch-reports/screenshots/patch8a-hero-1728.png`
- `docs/patch-reports/screenshots/patch8a-skill-1728.png`
- `docs/patch-reports/screenshots/patch8a-vibe-1728.png`
- `docs/patch-reports/screenshots/patch8a-terminal-1728.png`
- `docs/patch-reports/screenshots/patch8a-hero-1440.png`
- `docs/patch-reports/screenshots/patch8a-skill-1440.png`
- `docs/patch-reports/screenshots/patch8a-vibe-1440.png`
- `docs/patch-reports/screenshots/patch8a-terminal-1440.png`
- `docs/patch-reports/screenshots/patch8a-hero-390.png`
- `docs/patch-reports/screenshots/patch8a-skill-390.png`
- `docs/patch-reports/screenshots/patch8a-vibe-390.png`
- `docs/patch-reports/screenshots/patch8a-terminal-390.png`

验证结果：

- 1728px：首屏定位与双语菜单清楚；Skill Tree 2×2 对齐；Vibe Coding 与 Terminal 可在紧凑视区阅读；无横向溢出。
- 1440px：Side Rail、菜单比例、卡片边界和 Creator Network 正常；无横向溢出。
- 390px：标题与双语菜单可读；Vibe disclosure 默认关闭；Vibe Coding 与 Terminal 自然单列；无横向溢出。

Skill Tree 同排坐标实测：

| 视口 | 行 | 左卡 top / bottom | 右卡 top / bottom | 底边误差 |
| --- | --- | --- | --- | --- |
| 1728px | 第一行 | 4151 / 4657 | 4151 / 4657 | 0px |
| 1728px | 第二行 | 4673 / 5177 | 4673 / 5177 | 0px |
| 1440px | 第一行 | 3966 / 4472 | 3966 / 4472 | 0px |
| 1440px | 第二行 | 4488 / 5014 | 4488 / 5014 | 0px |

## 14 修改前后高度对比

| 板块 | 视口 | 修改前 | 修改后 | 变化 |
| --- | --- | ---: | ---: | ---: |
| Vibe Coding CASE 01 | 1728px | 1186px | 734px | -452px（-38.1%） |
| Vibe Coding CASE 01 | 1440px | 1156px | 696px | -460px（-39.8%） |
| Connection Terminal | 1728px | 1113px | 630px | -483px（-43.4%） |
| Connection Terminal | 1440px | 1099px | 617px | -482px（-43.9%） |

390px 下不强制压缩为固定高度：

- Vibe Coding：1106px，自然单列；
- Connection Terminal：1655px，自然单列。

## 15 Build 结果

已执行：

```bash
npm run build
```

结果：通过。

- TypeScript 编译通过；
- Vite 生产构建通过；
- 1887 个模块完成转换；
- 无 TypeScript / Vite 构建报错。

## 16 当前剩余问题

- Vibe Coding 中嵌入的 Dylan OS 首屏截图仍是之前版本的静态案例截图，因此截图内部文案没有同步 Patch 8A 的最新首屏定位；本轮未修改案例素材，避免扩大范围。
- 390px 下 Connection Terminal 因平台、资源和联系方式完整保留，页面仍然较长，但没有固定高度、裁切或横向溢出；后续只应在 Final QA 中判断是否需要进一步折叠，不应在本轮继续压缩。
- 旧的未渲染组件 `src/sections/ExperienceMatrix.tsx` 中仍存在历史 `Load Data / 读取存档` 文案。当前 Dylan OS V3 渲染路径不使用该组件，本轮遵守不删除旧组件的限制，没有修改。

## 17 Final QA 建议

下一步只建议进入独立 Final QA，不再继续扩大 Patch 8A：

1. 用真实用户路径依次进入五个一级页面，确认菜单、Side Rail、Section Gate 和浏览器历史状态一致；
2. 在 1728px、1440px、1024px、768px、390px 复查首屏视频、Auto Cruise、折叠流程和所有 CTA；
3. 检查键盘焦点、ARIA 名称、reduced motion 和触摸拖拽；
4. 检查所有本地素材加载、首屏视频切换和页面刷新是否出现残帧；
5. 最终确认后再决定是否更新 Vibe Coding 内嵌的旧首屏案例截图。

本报告完成后不自动进入 Final QA。
