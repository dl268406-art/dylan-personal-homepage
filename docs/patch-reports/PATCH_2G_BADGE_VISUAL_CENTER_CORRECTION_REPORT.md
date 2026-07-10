# Patch 2G：Badge Visual Center Correction 执行报告

## 01 本轮目标

Patch 2G 的目标是只修正 Character Archive 左侧工牌的视觉中心。

当前问题不是普通 flex / grid 居中，而是工牌 PNG 的可见轮廓和页面展示位置在视觉上仍偏右，导致：

- 工牌主体明显偏右。
- 左侧空间留白过多。
- 工牌靠近右侧 Identity Terminal。
- caption 和阴影也跟着偏右。

本轮只做水平视觉中心修正，不进入 Patch 3。

## 02 修改文件

本轮修改文件：

- `src/index.css`

本轮未修改文件：

- `src/sections/SystemPanels.tsx`
- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`

## 03 当前偏移问题判断

已检查当前工牌相关结构：

- `.identity-badge-showcase`
- `.identity-badge-frame`
- `.identity-badge-image`
- `.identity-badge-shadow`
- `.identity-badge-caption`

判断结果：

- 当前布局使用了 `place-items: center`，但普通机械居中不能解决视觉中心问题。
- PNG 透明画布检测显示可见轮廓没有严重水平偏心。
- 实际偏右主要来自上一轮 CSS 对 badge group 的正向水平偏移。
- 因此本轮不裁切素材，不生成 cropped 版本，只使用 CSS 视觉位移修正。

## 04 是否使用 translateX / translateY

已使用 CSS 变量进行统一视觉校正：

```css
--badge-visual-offset-x: clamp(-72px, -4vw, -48px);
--badge-visual-offset-y: 0px;
```

处理逻辑：

- 桌面端整体向左移动约 48px - 72px。
- 垂直方向保持 0px，不继续下移。
- 不缩小工牌。
- 不放大工牌。
- 不裁切挂绳和底部。

变量应用在：

- `.identity-badge-frame`
- `.identity-orbit-glow`
- `.identity-badge-shadow`
- `.identity-badge-caption`

hover 状态也继承该变量，避免 hover 时回到原位置。

移动端：

```css
--badge-visual-offset-x: 0px;
--badge-visual-offset-y: 0px;
```

原因：

- 移动端横向空间小，不做负向偏移，避免溢出。

## 05 Shadow 和 Caption 是否同步移动

已同步移动。

阴影：

```css
left: calc(50% + var(--badge-visual-offset-x));
```

caption：

```css
left: calc(10% + var(--badge-visual-offset-x));
right: calc(10% - var(--badge-visual-offset-x));
```

光晕：

```css
transform: translate(var(--badge-visual-offset-x), var(--badge-visual-offset-y));
```

这样工牌、光晕、阴影和 caption 使用同一套视觉偏移，不会出现工牌移动但阴影或文字仍停在原地的问题。

## 06 是否保留无框 Floating Object 逻辑

已保留。

本轮没有重新添加：

- 白色圆角卡片。
- 玻璃展柜。
- 图片框。
- 边框。
- 额外容器背景。

工牌仍作为独立 floating object 显示在左侧空间中。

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

- 左移 48px - 72px 是否刚好。
- 工牌是否已经回到左侧空间视觉中心。
- 工牌是否与右侧 Identity Terminal 保持合理间距。
- caption 是否仍与工牌底部自然对齐。
- 阴影是否跟随工牌中心。

本轮未解决的问题：

- Career Map 尚未重构。
- Mission Case File 尚未重构。
- Skill Tree 尚未接入工具 logo。
- Creation Engine 尚未进一步升级。

## 09 下一步建议

建议先截图验收 Patch 2G。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌区域局部截图。
- 移动端工牌区域截图。

如果 Patch 2G 达标：

- 可以进入 Patch 3：Career Map 职业地图页。

如果仍偏移：

- 只做 Patch 2H 数值微调。
- 建议只改 `--badge-visual-offset-x`，不要再改结构。
