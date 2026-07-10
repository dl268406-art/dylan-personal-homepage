# Patch 2C：Identity Badge Asset Replacement Pass 执行报告

## 01 本轮目标

Patch 2C 的目标是用新生成的完整工牌 PNG 替换 Character Archive 左侧工牌图。

本轮只处理工牌素材替换和工牌展示层微调：

- 使用新完整工牌 PNG。
- 移除或隐藏 Patch 2B 中 CSS 伪造的吊绳、挂扣、pin。
- 保留玻璃展柜、冷蓝光晕、柔和阴影。
- 让新工牌图不裁切、不变形。
- 让工牌视觉整体比当前再大约 8%-12%。
- hover 只保留轻微 scale / tilt。

本轮不进入 Patch 3，不改首页，不改其他页面结构。

## 02 修改文件

本轮修改文件：

- `src/sections/SystemPanels.tsx`
- `src/index.css`

本轮新增素材文件：

- `public/assets/identity/dylan-id-badge-3d.png`

本轮新增报告文件：

- `docs/patch-reports/PATCH_2C_IDENTITY_BADGE_ASSET_REPLACEMENT_REPORT.md`

未修改文件：

- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`
- 首页未修改。
- Career Map / Mission Case File / Skill Tree 未修改。

## 03 新工牌素材复制情况

新素材来源路径：

```text
/Users/macos/Documents/vibe coding 创作/素材/工牌设计/工牌透明PNG_带吊绳.png
```

复制目标路径：

```text
public/assets/identity/dylan-id-badge-3d.png
```

页面引用路径：

```text
/assets/identity/dylan-id-badge-3d.png
```

复制结果：

- 已复制成功。
- 已确认目标文件存在。

## 04 工牌图片引用如何替换

在 `src/sections/SystemPanels.tsx` 中，将 Character Archive 左侧工牌图片引用从：

```text
/assets/identity/dylan-id-card.png
```

替换为：

```text
/assets/identity/dylan-id-badge-3d.png
```

替换后仍保留：

- 原有 `alt` 文案。
- 原有工牌展示容器。
- 原有玻璃展柜结构。
- 原有冷蓝光晕和柔和阴影系统。

## 05 吊绳 / 挂扣 / pin 如何处理

Patch 2B 中 CSS 伪造的结构：

- `.identity-badge-lanyard`
- `.identity-badge-clip`
- `.identity-badge-pin`

本轮处理方式：

- 保留 DOM，不删除组件结构，避免扩大改动范围。
- 在 CSS 中隐藏 `.identity-badge-lanyard`。
- 在 CSS 中隐藏 `.identity-badge-clip`。
- 因为 `.identity-badge-pin` 位于 `.identity-badge-clip` 内部，挂扣隐藏后 pin 不再显示。

原因：

- 新 PNG 已经包含完整吊绳视觉。
- 如果继续显示 CSS 伪造吊绳，会产生重复吊绳 / 重复挂扣。
- 隐藏而不是删除，便于后续如果需要回退或对比。

## 06 工牌展示区如何调整

为适配新完整 PNG，本轮调整了工牌展示尺寸和外框关系：

- `.identity-badge-frame` 宽度从 `min(108%, 470px)` 提升到 `min(118%, 520px)`。
- 外框 padding 从 `15px` 降到 `8px`，避免新 PNG 被玻璃框过度压缩。
- 工牌图片圆角调整为 `28px`。
- 工牌阴影略微增强，让完整工牌更像悬浮装置。

空间姿态：

- 默认状态保持轻微透视。
- hover 只保留轻微 tilt 和 scale。
- hover scale 调整为 `1.025`。
- 没有做拖拽。
- 没有做大幅旋转。
- 没有做复杂交互。

移动端：

- 工牌 frame 宽度提升到 `min(108%, 430px)`。
- 原移动端隐藏吊绳 / 挂扣规则保留。
- 不影响右侧身份终端阅读。

## 07 保持不变的内容

本轮保持不变：

- 右侧身份信息终端不变。
- Proof 数据区不变。
- Best For 区不变。
- 联系入口不变。
- Character Archive 整体结构不变。
- 首页不变。
- Career Map 不变。
- Mission Case File 不变。
- Skill Tree 不变。
- 数据文件不变。

保留视觉系统：

- 白色空间。
- Liquid Glass 展柜。
- 冷蓝光晕。
- 柔和空间阴影。
- 克制 hover。

## 08 Build 结果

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

## 09 当前仍未解决的问题

仍需截图验收的问题：

- 新完整 PNG 的尺寸是否刚好。
- 新 PNG 自带吊绳是否和玻璃展柜空间关系自然。
- 是否还需要进一步减弱外框玻璃反光。
- hover tilt 是否太明显。
- 移动端新图是否过大。

本轮未解决的问题：

- Career Map 仍未重构。
- Mission Case File 仍未重构。
- Skill Tree 仍未接入工具 logo。
- Creation Engine 仍未进一步升级。
- 公司 logo 和作品展示素材仍未接入。

## 10 下一步建议

建议先截图验收 Patch 2C。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌区域局部截图。
- 移动端工牌区域截图。

如果 Patch 2C 达标：

- 可以进入 Patch 3：Career Map 职业地图页。

如果新工牌过大或空间关系不自然：

- 先做 Patch 2D：Identity Badge Final Visual Balance Pass。
- 只微调工牌尺寸、外框 padding、阴影和 hover，不改结构。
