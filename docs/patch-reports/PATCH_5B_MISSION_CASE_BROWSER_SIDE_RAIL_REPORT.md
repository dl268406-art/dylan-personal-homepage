# Patch 5B：Mission Case File Case Browser + Compact Section Hero + Side Rail Pass 执行报告

## 01 本轮目标

本轮只处理 Mission Case File / 任务成就页与桌面端内容区导航，目标是解决顶部 Hero 像 PPT 封面、案例大卡平铺导致页面过长、作品图片被裁切、链接状态不清晰，以及宽屏空白没有形成有效导航的问题。

本轮没有修改首页视频、角色档案工牌、Career Map、Skill Tree、Contact 页面，也没有进入下一页。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
  - 新增桌面端 Dylan OS Side Rail。
  - 为主要内容区补充稳定的 section anchor。
  - 将个人作品区重构为集中式 Case Browser。
  - 将工作项目区重构为主证明区 + 横向项目索引轨道。
- `src/index.css`
  - 新增 Mission Case File 专用紧凑 Hero 样式。
  - 新增 Side Rail、案例索引、主案例详情、项目轨道和响应式样式。
  - 增加键盘焦点状态与 `prefers-reduced-motion` 降级处理。
- `src/data/achievements.ts`
  - 删除“机动都市阿尔法官号代运营”展示数据。
  - 将“决战平安京快手 & 抖音官号代运营”编号调整为 `CASE 08`。
  - 替换“大话 2 自媒体官号精细化运营”证明图路径。
- `public/assets/project-cases/dahua2-official-account.png`
  - 新增“大话西游 2 端游官号精细化全平台运营”项目证明图。

## 03 Mission Case File Hero 如何压缩

- 为 Achievements 页面增加独立的 `.mission-hero-compact` modifier，没有改动其他分页 Hero 的基础尺寸。
- 桌面端 Hero 最小高度调整为约 `250px`，符合 220px - 280px 的目标区间。
- “任务成就”标题字号与上下留白同步降低，保留中文主标题和英文辅助编号。
- Core Question 卡片缩小 padding、圆角、标题字号与段落间距。
- 背景人物图降至低对比、低饱和辅助层，不再承担页面主视觉。
- Self-media Works / Brand Cases / Mission File 保留为轻量系统标签。
- 移动端 Hero 使用独立紧凑规则，信息纵向排列，避免文字被强行挤压。

## 04 Side Rail 如何实现

- 在 `SystemPanels` 内新增 `SystemSideRail`，只在 `min-width: 1280px` 的宽屏环境显示。
- Side Rail 使用 `position: fixed`，位于左侧独立空间，不随内容滚动消失。
- 内容系统未进入视口时 Side Rail 自动隐藏，避免与首页主菜单重复出现。
- 使用 `IntersectionObserver` 监听五个主 section，自动切换当前高亮项。
- 点击导航项会平滑滚动，并同步更新 URL hash。
- 当前项使用浅蓝状态点和轻量玻璃底层，不使用黑底、霓虹或 HUD 边框。
- Hover / keyboard focus 时显示一句极短说明，例如“身份与方向”“作品与案例”。
- 1440px 桌面复测时，主内容区已为 Side Rail 预留独立宽度，两者没有遮挡。

新增主锚点：

- `character-archive`
- `career-map`
- `skill-tree`
- `mission-case-file`
- `map-guide`

原有 `archive / load / skills / achievements / map` 锚点通过兼容 anchor 保留，首页原跳转逻辑没有被破坏。

## 05 个人作品区如何从大卡平铺改为 Case Browser

- 删除原有两列大卡连续平铺的展示方式。
- 桌面端改为“左侧案例索引 + 右侧当前案例详情”的集中浏览结构。
- 左侧索引一次集中呈现 8 个作品入口，包含缩略图、ACHV 编号、标题和链接状态。
- Hover、键盘 focus 或点击索引项时，右侧主视觉、标题、说明、结果、工具、贡献与 CTA 同步更新。
- 主详情只展示一个当前案例，页面不再为每个案例重复铺开完整文字。
- 平板与移动端索引自动切换为横向滚动轨道，保留高信息密度与触控可用性。

## 06 有链接 / 无链接作品如何区分

有链接作品：

- 索引项显示“可跳转”和外链图标。
- 主视觉右上角显示“外链作品”。
- 信息区提供清晰的“查看作品”按钮，使用新标签页打开原内容。

无链接作品：

- 索引项显示“案例图集”，不显示外链图标。
- 主视觉状态显示“案例图集”。
- CTA 改为不可点击的“案例图集 · 暂无外链”状态，不制造可跳转误导。

## 07 图片比例和遮挡问题如何处理

- 主作品图和项目证明图均使用 `object-fit: contain`，不再强制裁切为统一横图。
- 图片区域移除了大面积白雾和永久文字遮罩，信息改为独立右侧信息区。
- 横图、竖图和方图都在固定视觉舞台中完整显示。
- 缩略图同样使用 `contain`，避免索引项将竖版作品截成无法识别的局部。
- 背景只保留低饱和蓝灰空间层，图片本身维持可读的对比度与饱和度。

## 08 工作项目区如何改为紧凑案例浏览

- 删除原有两列工作项目大卡平铺。
- 改为“当前项目主证明区 + 横向 Project Track”的浏览结构。
- 主证明区显示当前项目的 proof image、项目类型、项目名称、核心结果、我的角色和能力标签。
- 下方横向轨道一次提供多个项目入口，Hover、focus 或点击后切换主证明区。
- 项目轨道使用固定宽度紧凑卡片，长标题限制为两行，核心成果限制为一行摘要。
- 项目证明图保持 `contain`，避免低清或长图被强制铺满。
- 移动端主证明区改为纵向，项目索引保持横向滑动。

## 09 机动都市项目是否已删除

已从 `brandProjectCases` 页面展示数据中删除“机动都市阿尔法官号代运营”。

没有删除任何旧素材文件，也没有影响其他工作项目。保留项目共 8 个，编号现为 `CASE 01` 至 `CASE 08`。

## 10 大话 2 官号运营图片是否找到并接入

已找到并接入。

- 来源：`/Users/macos/Documents/vibe coding 创作/素材/工作项目经历素材/大话西游2端游官号精细化全平台运营.png`
- 原始尺寸：`1920 × 1080`
- 复制位置：`public/assets/project-cases/dahua2-official-account.png`
- 页面引用：`/assets/project-cases/dahua2-official-account.png`

浏览器交互验收中选择 `CASE 06` 后，实际图片 `src` 已确认是上述新路径，不再使用周年庆烟花大会的占位图。

## 11 移动端如何适配

- Side Rail 在 1280px 以下完全隐藏。
- Mission Hero 与 Core Question 改为纵向布局。
- 个人作品索引由左侧纵向列表切换为横向触控轨道。
- 主作品详情由左右布局切换为上下布局，封面高度与内边距同步缩小。
- 工作项目主证明区改为上下布局，项目索引保持横向滑动。
- 所有案例按钮保留键盘 focus 状态，动态位移在 `prefers-reduced-motion` 下关闭。
- 已用 `390 × 844` 视口完成浏览器截图检查，未出现 Side Rail、横向页面溢出或文本遮挡。

## 12 哪些地方保持不变

- 首页布局、视频映射、人物清晰度与 hover preview 未修改。
- Character Archive 工牌、Identity Terminal、Proof 和 Best For 未修改。
- Career Map 结构、公司 logo 与路线节点未修改。
- Skill Tree 文案、工具图标与能力卡布局未修改。
- Agent Workflow 与 Contact 页面未重构。
- 个人作品和工作项目原始内容数据除本轮明确要求的删除项、编号和图片路径外保持不变。
- 没有删除旧组件或旧素材文件。

## 13 build 结果

已执行：

```bash
npm run build
```

结果：通过。

- TypeScript：无报错
- Vite：无报错
- 转换模块：1887
- 构建时间：1.81s
- 浏览器控制台：0 errors，0 warnings

同时使用真实浏览器完成：

- `1440 × 1000` 桌面宽屏验收
- `390 × 844` 移动端验收
- 个人作品索引切换验收
- 工作项目索引切换验收
- 大话 2 新证明图路径验收
- Side Rail 桌面显示 / 移动隐藏验收

## 14 当前仍未解决的问题

- 目前只有 `ACHV 01` 和 `ACHV 02` 有真实外链，其他个人作品仍是“案例图集 · 暂无外链”。
- 工作项目当前只支持在页面内切换 proof 与摘要，没有独立项目详情弹层或完整 case study 页面。
- 五条人、决战平安京等超长竖图虽然已完整显示，但在宽屏 proof 舞台中会有较多留白；后续可以补充专用横版 proof 封面，而不是在本轮强裁切。
- Side Rail 没有单独列出 Agent Workflow，因为本轮严格沿用用户指定的五个主菜单项；滚动到 Agent Workflow 时会保留最近主 section 的高亮，直到进入地图指引。
- 1280px 临界宽度下内容区会适度收窄以给 Side Rail 留位，仍建议用户在实际常用浏览器宽度下截图确认视觉密度。

## 15 下一步建议

本轮不自动进入下一页。

建议先由用户在实际浏览器中完成三项截图验收：

1. 1440px 或更宽桌面下，确认 Side Rail 的宽度、位置和当前项高亮是否符合预期。
2. 分别选择横图、竖图、方图案例，确认完整显示是否比原大卡裁切方式更自然。
3. 选择 `CASE 06`，确认“大话 2 自媒体官号精细化运营”新图内容正确。

截图确认后，再决定是继续做 Mission Case File 的轻量交互精修，还是进入用户明确指定的下一页 Patch。
