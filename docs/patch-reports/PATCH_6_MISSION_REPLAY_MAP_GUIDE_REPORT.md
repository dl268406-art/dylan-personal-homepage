# Patch 6：Mission Replay Integration + Map Guide Action Hub Rebuild 执行报告

## 01 本轮目标

本轮完成两项结构调整：

1. 将原独立的“06 / Agent Workflow / 制作工作流”撤出一级页面，整合进“04 / Mission Case File / 任务成就”尾部，作为 `Special Case / Mission Replay`。
2. 将“05 / Map Guide / 地图指引”从平均联系方式卡片，重构为开放知识库优先的下一步行动中心。

本轮没有修改首页、角色档案、职业地图、技能树，也没有重做个人作品与品牌项目 Case Browser。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
  - 移除 Agent Workflow 独立一级 section。
  - 在任务成就尾部新增 Mission Replay 制作回放控制台。
  - 重构 Map Guide 为 Destination Board、Social Channels 与 Direct Contact Bar。
- `src/data/portfolioV3.ts`
  - 将任务成就英文辅助标题改为 `Mission Case File`。
  - 更新 Map Guide 的 Core Question、说明与标签。
  - 将旧 `workflowModule / workflowSteps` 替换为五阶段 `missionReplayStages`。
  - 删除已不再使用的旧 `mapNodes` 平均卡片数据。
- `src/index.css`
  - 新增 Mission Replay 控制台、流程节点、详情窗口与知识库 CTA 样式。
  - 新增 Map Guide 紧凑 Hero、非对称 Destination Board、社媒入口与底部联系条样式。
  - 增加桌面、平板、移动端与 reduced motion 适配。

## 03 Agent Workflow 如何整合进任务成就

- `SystemPanels` 一级页面数组从“系统头 + 6 个 section”调整为“系统头 + 5 个 section”。
- 原 `workflowModule` 不再渲染，不再产生 `06 / Agent Workflow` Hero。
- 原 `WorkflowPanel` 已从当前 V3 页面实现中移除。
- 新 `MissionReplay` 直接渲染在 `AchievementPanel` 的 Section B / Brand Project Cases 之后。
- 模块锚点为 `#mission-replay`，但它仍属于父级 `#mission-case-file`。
- Mission Replay 没有新增一级导航项，也没有独立大 Hero。

任务成就现在由三部分组成：

- Section A / Self-media Works
- Section B / Brand Project Cases
- Special Case / Mission Replay

## 04 页面编号和 Side Rail 如何保持一致

一级页面保持五项：

1. 01 角色档案
2. 02 职业地图
3. 03 角色技能树
4. 04 任务成就
5. 05 地图指引

任务成就 Hero 的英文辅助从 `Achievements` 调整为 `Mission Case File`。

由于 Mission Replay 位于 `mission-case-file` section 内，滚动到制作回放时，IntersectionObserver 继续将 Side Rail 的 `04 任务成就` 标记为当前项。真实浏览器验收中，当前 `aria-current` 链接为 `#mission-case-file`。

没有增加第六个 Side Rail 菜单项。

## 05 Mission Replay 的流程结构

制作回放改为一个集中式控制台，包含：

- 顶部 Special Case 标识、中文主标题、项目主张和三项制作证据。
- 中部五阶段横向流程节点。
- 下方统一阶段详情窗口。
- 底部飞书开放知识库 CTA。

五个阶段为：

1. Concept / 概念设定
2. Visual / 视觉资产生成
3. Build / Codex / React 搭建
4. Iterate / 截图反馈与 Patch 迭代
5. Publish / 上线与内容复用

Hover、键盘 focus 或点击阶段节点后，详情窗口会同步切换：

- 阶段标题
- 一句话说明
- 使用工具
- 主要产出
- 迭代结果
- Build Verified 状态

不再使用六张同尺寸白色文字卡，也没有恢复普通 PPT 流程图。

## 06 Mission Replay 使用了哪些图标和证据

复用现有真实资产：

- ChatGPT：`/assets/skill-icons/creative/chatgpt.png`
- Codex：`/assets/skill-icons/agent/codex.png`
- 飞书：`/assets/skill-icons/agent/feishu.png`

流程节点使用 Lucide 线性图标：

- 概念：Lightbulb
- 视觉：ImageIcon
- 搭建：Code2
- 迭代：RefreshCcw
- 发布：Send

阶段证据使用真实项目语义，而不是代码乱码：

- Design Bible
- 人物主视觉 / 工牌资产 / 视频素材
- React / TypeScript / Framer Motion
- 页面截图 / Patch Report / Build 验证
- 网站上线 / 社媒内容 / 飞书知识库

## 07 飞书知识库链接如何接入

统一使用：

`https://my.feishu.cn/wiki/space/7650606964824624373?ccm_open_type=lark_wiki_spaceLink&open_tab_from=wiki_home`

接入位置：

- Mission Replay 底部“查看完整制作复盘”。
- Map Guide 最大视觉入口“开放知识库”。

两处均使用：

- 原生 `a` 标签
- `target="_blank"`
- `rel="noreferrer"`
- 飞书真实 icon
- 外链箭头
- 明确的玻璃入口模块

## 08 Map Guide 如何重构为行动中心

旧结构“左侧大空卡 + 右侧六张平均卡”已移除。

新结构为非对称 Destination Board：

- 左侧最大面积：开放知识库。
- 右侧主要行动：求职机会、项目合作。
- 右侧底部：查看任务成就与项目案例。
- 下方独立区域：自媒体账号。
- 页面底部：Direct Contact Bar。

开放知识库通过面积、飞书 icon、标签与 CTA 成为第一视觉锚点；求职和合作保持同级主要行动；Portfolio 作为内部跳转入口，不与外部联系入口混淆。

## 09 自媒体账号如何处理链接状态

已检查项目内现有数据，没有找到 Dylan 的真实 B站、抖音、小红书、视频号主页链接。

因此四个平台均采用非链接 `article`：

- B站：待补链接
- 抖音：待补链接
- 小红书：待补链接
- 视频号：待补链接

平台使用现有真实 icon，但不渲染 `a` 标签，不伪造 URL，也不显示外链可点击状态。

浏览器验证结果：`.map-social-grid` 内链接数量为 `0`。

## 10 求职与合作 CTA 如何处理

求职机会：

- CTA：发送职位邀请
- 链接：`mailto:dylan106112@foxmail.com`
- 预填主题：`Dylan 求职机会沟通`

项目合作：

- CTA：发起项目合作
- 链接：`mailto:dylan106112@foxmail.com`
- 预填主题：`Dylan 项目合作沟通`

两张卡使用不同语义图标、明确中文标题与业务范围，不再与联系方式卡混在同一层级。

## 11 联系方式和简历下载如何处理

Direct Contact Bar 包含：

- Email：`dylan106112@foxmail.com`
  - 支持 mailto。
  - 增加复制邮箱按钮与短暂“已复制”反馈。
- Phone：`15200837422`
  - 使用 tel 链接，移动端可直接拨号。
- Resume：`Dylan_邓磊_2026 简历 PDF`
  - 已扫描项目目录，没有找到可用 PDF。
  - 不生成无效下载链接。
  - 明确显示“简历文件待接入”。

旧 Contact、Phone 和重复 Download Resume 卡片已从当前 Map Guide 中移除。

## 12 移动端如何适配

Mission Replay：

- 三个制作证据保持紧凑横排。
- 五阶段节点切换为横向滚动轨道。
- 阶段详情窗口改为纵向。
- 知识库 CTA 保持完整可点击。

Map Guide：

- Hero 使用 Map Guide 专属移动端 modifier，压缩至约 260px。
- 开放知识库第一张显示。
- 求职、合作、作品入口改为单列。
- 自媒体账号改为两列。
- Direct Contact Bar 改为纵向。
- Side Rail 继续隐藏。

已使用 `390 × 844` 视口完成真实浏览器截图验收。

## 13 哪些页面保持不变

- 首页组件和视频映射未修改。
- Character Archive 工牌和身份终端未修改。
- Career Map 页面结构、路线与公司 logo 未修改。
- Skill Tree 页面文案、图标与能力卡未修改。
- Mission Case File 的个人作品 Case Browser 未重构。
- Mission Case File 的品牌项目 Case Browser 未重构。
- 没有新增分页。
- 没有增加第六个 Side Rail 项。

由于 `portfolioV3.ts` 是首页菜单与分页 Hero 的共享配置，任务成就英文辅助名和地图指引说明会同步反映到现有首页 hover preview 数据消费者，但没有修改首页组件、布局、视频或交互。

## 14 build 结果

已执行：

```bash
npm run build
```

结果：通过。

- TypeScript：无报错
- Vite：无报错
- 转换模块：1887
- 构建时间：2.54s
- 浏览器控制台：0 errors，0 warnings

真实浏览器验收包括：

- `1440 × 1000` Mission Replay 桌面截图
- `1440 × 1000` Map Guide 桌面截图
- `390 × 844` Mission Replay 移动端截图
- `390 × 844` Map Guide 移动端截图
- Mission Replay 第四阶段切换验证
- Side Rail 在 Mission Replay 区域保持 04 高亮验证
- Social Channels 无伪造链接验证
- 五个一级 section 数量验证

## 15 当前仍未解决的问题

- B站、抖音、小红书、视频号缺少真实主页链接，目前只能显示“待补链接”。
- 项目内没有简历 PDF，Resume 只能显示“简历文件待接入”。
- Mission Replay 当前展示结构化制作证据，没有接入失败版本截图、Patch 报告截图或浏览器对比图；后续如提供素材，可进一步增强“回放”感。
- “网站上线”目前作为 Publish 阶段文字证据，没有接入真实线上域名或 Vercel 项目链接。
- Clipboard API 在非安全域名环境可能被浏览器限制；本地 localhost 与未来 HTTPS 部署环境可正常使用。

## 16 下一步建议

本轮不自动进入其他页面。

建议先进行截图验收：

1. 确认 Mission Replay 五节点的字号、流程线和详情窗口信息密度。
2. 确认 Map Guide 中开放知识库是否具备足够的第一视觉权重。
3. 确认移动端 Map Hero 压缩后的可读性。
4. 后续补充四个平台真实主页链接和简历 PDF，再进行一次纯入口接入 Patch。

确认本轮视觉方向后，再由用户明确指定下一阶段。
