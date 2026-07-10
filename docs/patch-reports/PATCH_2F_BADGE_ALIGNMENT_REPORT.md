# Patch 2F：Badge Alignment Pass 执行报告

## 01 本轮目标

Patch 2F 的目标是只调整 Character Archive 左侧工牌在所属空间区块中的视觉居中关系。

当前 Patch 2E 后工牌已经摆脱图片框感，但存在：

- 工牌视觉中心偏左。
- 工牌整体偏上。
- 左侧空间上下留白不均。
- 工牌和右侧 Identity Terminal 的垂直重心不够协调。
- caption 和阴影需要跟随工牌一起对齐。

本轮不修改设计风格，不修改右侧 Identity Terminal，不进入 Patch 3。

## 02 修改文件

本轮修改文件：

- `src/index.css`

本轮未修改文件：

- `src/sections/SystemPanels.tsx`
- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`

## 03 工牌居中逻辑如何调整

在 `.identity-badge-showcase` 中新增对齐变量：

```css
--badge-align-x: 18px;
--badge-align-y: 14px;
```

用途：

- 让工牌、光晕、阴影和 caption 使用同一组偏移量。
- 避免只移动工牌本体，导致阴影或标注仍然偏离。

同时保留：

- `display: grid`
- `place-items: center`
- `text-align: center`
- `overflow: visible`

说明：

- 工牌 PNG 包含上方吊绳，机械居中会产生视觉偏差。
- 本轮采用视觉居中方式，让整体向右、向下做小幅补偿。

## 04 是否调整 translateX / translateY

已调整。

桌面端：

- 工牌整体向右约 `18px`。
- 工牌整体向下约 `14px`。

应用位置：

- `.identity-badge-frame`
- `.identity-orbit-glow`
- `.identity-badge-shadow`
- `.identity-badge-caption`

hover 状态：

- 仍保留轻微上浮。
- hover 计算中继续继承 `--badge-align-x` 和 `--badge-align-y`。
- 没有大幅移动。
- 没有重新加外框。

移动端：

- `--badge-align-x: 0px`
- `--badge-align-y: 8px`

原因：

- 移动端空间较窄，横向偏移容易造成溢出。
- 只保留轻微下移，保证视觉稳定。

## 05 阴影和 caption 如何跟随对齐

阴影：

- `.identity-badge-shadow` 的 `left` 改为：

```css
left: calc(50% + var(--badge-align-x));
```

- 阴影下移位置调整为更贴近工牌底部。
- `translateX(-50%)` 保持以自身中心对齐。

caption：

- `.identity-badge-caption` 的左右位置跟随 `--badge-align-x`。
- bottom 微调到 `-8px`。
- 仍保持轻量空间标注，不恢复卡片标题栏。

光晕：

- `.identity-orbit-glow` 同步使用：

```css
transform: translate(var(--badge-align-x), var(--badge-align-y));
```

这样工牌背后的空间光不会留在原来的偏左位置。

## 06 哪些地方保持不变

本轮保持不变：

- 工牌 PNG 不更换。
- 工牌尺寸不明显放大或缩小。
- 左侧无框效果不变。
- 不重新加入白色展示卡片。
- 不重新加入图片框。
- 右侧 Identity Terminal 不变。
- Proof 数据不变。
- Best For 不变。
- 首页不变。
- Career Map / Mission Case File / Skill Tree 不变。
- 数据文件不变。

## 07 Build 结果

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

## 08 当前仍未解决的问题

仍需截图验收的问题：

- 18px 右移是否刚好。
- 14px 下移是否刚好。
- 工牌是否仍显得偏上或偏左。
- caption 是否与工牌底部对齐自然。
- 阴影是否贴合工牌中心。
- 移动端是否仍然居中。

本轮未解决的问题：

- Career Map 尚未重构。
- Mission Case File 尚未重构。
- Skill Tree 尚未接入工具 logo。
- Creation Engine 尚未进一步升级。
- 公司 logo 和作品展示素材仍未接入。

## 09 下一步建议

建议先截图验收 Patch 2F。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌区域局部截图。
- 移动端工牌区域截图。

如果 Patch 2F 达标：

- 可以进入 Patch 3：Career Map 职业地图页。

如果仍有偏移：

- 只做 Patch 2G 数值微调。
- 建议只调 `--badge-align-x` 和 `--badge-align-y`，不要再改结构。
