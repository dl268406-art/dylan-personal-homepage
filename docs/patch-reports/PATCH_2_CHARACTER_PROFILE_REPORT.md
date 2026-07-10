# Patch 2：Character Profile 角色档案页重构执行报告

## 01 本轮目标

Patch 2 的目标是只重构 Character Archive / 角色档案页。

本轮把原来的“白色简历信息卡”升级为“未来个人身份工牌档案页”，让页面更接近 Dylan OS V3 的系统设定：

- Apple Vision Pro。
- Detroit Become Human。
- 白色空间。
- Liquid Glass。
- 透明身份认证。
- 高级个人身份系统。

重点解决的问题：

- 左侧 Identity 区域像资料表单。
- One Line 文案过大，像简历口号。
- Proof 数据卡缺少身份系统感。
- 工牌图没有接入。
- 页面不像未来身份认证模块。

本轮未进入：

- Patch 3。
- Career Map。
- Mission Case File。
- Skill Tree。
- 首页重构。

## 02 修改文件

本轮修改文件：

- `src/sections/SystemPanels.tsx`
- `src/index.css`

本轮新增素材文件：

- `public/assets/identity/dylan-id-card.png`

本轮新增报告文件：

- `docs/patch-reports/PATCH_2_CHARACTER_PROFILE_REPORT.md`

本轮未修改文件：

- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`
- 旧组件未删除。
- 作品数据未修改。
- 首页人物背景未修改。

## 03 工牌图是否复制成功

工牌图复制成功。

来源路径：

```text
/Users/macos/Documents/vibe coding 创作/素材/工牌设计/ChatGPT Image 2026年7月8日 17_37_11.png
```

复制到：

```text
public/assets/identity/dylan-id-card.png
```

页面引用路径：

```text
/assets/identity/dylan-id-card.png
```

执行后已确认目标文件存在。

## 04 Character Archive 页面结构如何调整

调整前结构：

- 左侧 Identity 表单卡。
- 右侧 One Line / Proof / Best For。
- 整体仍像“关于我”简历页。

调整后结构：

- 左侧：工牌图核心视觉区。
- 右侧：身份档案信息终端。
- 下方：关键数据芯片。
- 下方：适合方向标签和联系入口。

桌面端结构：

- 左侧约 40%：工牌图玻璃展柜。
- 右侧约 60%：身份终端。
- 下方横向铺开 Proof 数据芯片。
- 最下方是 Best For 标签和 CONTACT 入口。

移动端结构：

- 工牌图在上。
- 身份信息在下。
- Proof 数据改为两列网格。
- Best For 与联系入口纵向排列。

上方 section hero：

- 对 Character Archive 做了紧凑化处理。
- `角色档案` 大标题高度降低。
- 避免上方 hero 和下方工牌档案模块抢视觉。
- 页面第一视觉改为工牌身份档案模块。

## 05 工牌视觉区如何实现

工牌视觉区使用新结构：

- `.identity-badge-showcase`
- `.identity-orbit-glow`
- `.identity-badge-frame`
- `.identity-badge-image`
- `.identity-badge-caption`

实现方式：

- 工牌图作为左侧第一视觉锚点。
- 图片使用 `object-fit: contain`，避免裁切变形。
- 工牌外层加入玻璃展柜：
  - 半透明白色背景。
  - Liquid Glass 边缘。
  - 背景模糊。
  - 内部高光。
  - 柔和阴影。
- 工牌背后加入极淡冷蓝光晕，增强身份认证感。
- 工牌本体有轻微旋转，但没有炫技动效。
- 工牌下方保留轻量 caption：
  - `Verified Identity`
  - `个人品牌身份档案`

视觉目标：

- 像未来个人身份认证模块。
- 不是普通图片展示。
- 不是简历头像卡。
- 不让文字压住工牌。

## 06 身份信息终端如何实现

右侧身份信息终端使用新结构：

- `.identity-terminal`
- `.identity-info-unit`
- `.identity-info-label`
- `.identity-info-value`

内容结构：

- 标题：`邓磊 Dylan`
- 副标题：`品牌营销项目经理 / AI 内容创作者 / Vibe Coding 实践者`
- 简介：突出“品牌营销 × 内容创意 × AI 工作流”
- 身份字段：
  - 城市：广州 / 深圳
  - 状态：在职看机会
  - 方向：品牌内容 / 游戏/IP 营销 / AI 创意 / 社媒运营 / Agent 工作流
- 关键词：
  - 整合营销
  - 内容策划
  - 项目统筹
  - 游戏/IP
  - AIGC 提效
  - Vibe Coding

处理原则：

- 不再使用“姓名 / 城市 / 身份”式后台资料表。
- 信息字段改为身份认证终端的信息分区。
- One Line 文案不再作为大字报，而是内嵌在身份终端中。
- 中文为主，英文只作为辅助小标签。
- 信息更适合 HR 在 30 秒内快速读取。

## 07 Proof 数据区如何调整

保留数据：

- `5Y+`
- `30+`
- `2亿+`
- `10万+`
- `AI`

调整方式：

- 从白底数据卡改为横向玻璃数据芯片。
- 使用 `.identity-proof-row` 和 `.identity-proof-chip`。
- 桌面端横向 5 列。
- 移动端两列网格。
- 数字保持精致近黑，不使用高饱和蓝。
- 每个数据只保留一行说明。
- 不做 KPI 表格。
- 不放大成长篇解释。

目标：

- 数据变成身份档案的验证凭据。
- 不像简历 KPI 区。
- 更像未来身份系统里的能力记录。

## 08 哪些地方保持不变

本轮保持不变：

- 首页没有修改。
- 首页人物背景没有修改。
- Career Map 没有修改。
- Mission Case File 没有修改。
- Skill Tree 没有修改。
- Achievement 数据没有修改。
- `src/data/portfolioV3.ts` 没有修改。
- `src/data/achievements.ts` 没有修改。
- 旧组件没有删除。
- 没有进入 Patch 3。

保留的数据来源：

- 城市、状态、方向仍来自 `profileBasics`。
- Proof 数据仍来自 `proofStats`。
- Best For 仍来自 `bestFor`。

## 09 Build 结果

已执行：

```bash
npm run build
```

构建结果：

- build 通过。
- TypeScript 无报错。
- Vite build 无报错。

构建输出摘要：

- `tsc -b && vite build` 成功完成。
- 1887 个模块完成构建。
- 生成 `dist/index.html`、CSS 和 JS 构建产物。

## 10 当前仍未解决的问题

仍需截图验收的问题：

- 工牌图在桌面端是否足够大。
- 工牌图是否有过度旋转或阴影过强。
- 右侧身份终端是否足够像“未来身份认证系统”。
- Proof 数据芯片是否清晰但不抢主视觉。
- 移动端工牌图和身份终端的上下布局是否合理。

本轮未解决的问题：

- Career Map 仍未重构为职业地图。
- Mission Case File 仍未重构为任务档案。
- Skill Tree 仍未接入工具 logo 玻璃模块。
- Creation Engine 仍未进一步升级。
- 作品展示素材仍未接入。
- 公司 logo 仍未接入。
- 旧 `v4-*` class 命名仍保留。

潜在风险：

- 如果工牌图片本身尺寸、比例或视觉复杂度不适合当前展示区，可能需要后续单独微调展示框比例。
- 如果 HR 视角希望更快看到“状态 / 方向 / 联系”，可能需要在终端区进一步压缩说明文字。
- 如果页面希望更强 Detroit Become Human 风格，可以后续增加更克制的身份认证编号和系统状态，但本轮没有新增乱码或 HUD。

## 11 下一步建议

建议下一步先截图验收 Patch 2，不要直接进入 Patch 3。

需要用户提供：

- Character Archive 桌面端完整截图。
- Character Archive 工牌区局部截图。
- Character Archive 移动端截图。

验收判断：

- 第一眼是否看到工牌图。
- 页面是否已经不像“关于我简历页”。
- `邓磊 Dylan` 是否足够明确。
- HR 是否能快速读懂身份、状态、方向、关键数据。
- 工牌图是否成为核心视觉，但没有压住信息。

下一步建议路径：

### 如果 Patch 2 达标

进入 Patch 3：Career Map 职业地图页。

重点：

- 使用公司 logo。
- 把腾讯、9377、御宅文化、通食界 / 王老吉刺柠吉项目串成职业节点路线图。
- 避免普通工作经历列表。

### 如果 Patch 2 仍需微调

先做 Patch 2B：Character Profile Visual Balance Pass。

可调整：

- 工牌展示尺寸。
- 身份终端文字密度。
- Proof 数据芯片比例。
- 移动端布局。

当前建议：

- 先截图验收 Patch 2。
- 确认工牌档案页方向后，再进入 Patch 3。
