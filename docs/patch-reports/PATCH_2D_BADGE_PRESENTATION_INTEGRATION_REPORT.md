# Patch 2D：Badge Presentation Integration Pass 执行报告

## 01 本轮目标

Patch 2D 的目标是只调整 Character Archive 左侧工牌展示方式。

当前新工牌 PNG 已经是完整悬挂式透明工牌资产，但页面仍像把图片放进玻璃展柜里。本轮将工牌从“图片框中的图片”调整为“白色空间中悬浮的立体身份工牌物件”。

本轮不做：

- 不更换工牌 PNG。
- 不重新生图。
- 不修改首页。
- 不修改 Career Map。
- 不修改 Mission Case File。
- 不修改 Skill Tree。
- 不修改数据文件。
- 不复制新素材。
- 不进入 Patch 3。

## 02 修改文件

本轮修改文件：

- `src/index.css`

本轮未修改文件：

- `src/sections/SystemPanels.tsx`
- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`

## 03 如何移除图片框感

调整前：

- `.identity-badge-frame` 有明显白色半透明背景。
- 有边框和 padding。
- 视觉上像“图片被放进卡片框里”。

调整后：

- `.identity-badge-frame` 的背景改为 `transparent`。
- 移除内层边框。
- padding 从 `8px` 改为 `0`。
- 工牌图片不再被白色内框包住。
- 玻璃展示区仍保留，但内部工牌不再像 image card。

目标：

- 左侧是空间展示台。
- 工牌 PNG 直接悬浮在展示区中。
- 不再出现明显方形图片容器。

## 04 工牌尺寸如何调整

本轮放大工牌本体：

- `.identity-badge-frame` 最大宽度提升到 `min(118%, 560px)`。
- `.identity-badge-image` 改为高度优先展示。
- 设置 `max-height: clamp(500px, 62vh, 720px)`。
- `width: auto`。
- `object-fit: contain`。
- `overflow: visible`。

效果目标：

- 工牌主体接近左侧展示区高度的 82%-90%。
- 顶部挂绳不裁切。
- 底部工牌不裁切。
- 工牌成为左侧第一视觉锚点。

移动端：

- 工牌最大高度控制为 `440px`。
- 最大宽度控制为 `min(112%, 430px)`。
- 保持不裁切、不变形。

## 05 是否隐藏 CSS 吊绳 / 挂扣

已确认并保持隐藏：

- `.identity-badge-lanyard`
- `.identity-badge-clip`
- `.identity-badge-pin`

处理方式：

- CSS 伪造吊绳和挂扣继续 `display: none`。
- DOM 保留，但视觉不显示。

原因：

- 当前 PNG 已自带吊绳和金属扣。
- 继续显示 CSS 吊绳会造成重复。
- 保留 DOM 便于必要时回退，不扩大本轮修改范围。

## 06 展示区如何调整为空间展台

`.identity-badge-showcase` 调整为更透明的空间展台：

- 背景更轻、更透明。
- 边框更弱。
- 内部留白减少。
- `overflow: visible`，允许工牌略微突破安全区。
- 保留冷蓝光晕。
- 保留最外层玻璃展示区。

展示区调整后：

- 不再像白色图片容器。
- 更像 Apple Vision Pro 白色空间里的身份物件展示台。
- 右侧身份终端仍保持完整阅读空间。

## 07 阴影和 hover 如何调整

阴影调整：

- `.identity-badge-shadow` 位置上移到更贴近工牌下方。
- 阴影宽度提升到 `min(72%, 390px)`。
- 高度提升到 `90px`。
- blur 增加到 `22px`。
- 透明度降低到 `0.62`。
- 形成柔和椭圆悬浮阴影，不像厚重商品投影。

工牌自身阴影：

- 改用 `filter: drop-shadow(...)`。
- 阴影跟随 PNG 透明轮廓。
- 避免方形 box-shadow 暴露图片框感。

hover 调整：

- 默认旋转控制在 0-1.5 度以内。
- hover 只保留轻微 `translateY`、`translateZ` 和 `scale`。
- 没有大幅 tilt。
- 没有拖拽。
- 没有复杂交互。

## 08 哪些地方保持不变

本轮保持不变：

- 工牌 PNG 不更换。
- 右侧 Identity Terminal 不变。
- 右侧文案不变。
- Proof 数据不变。
- Best For 不变。
- 联系按钮不变。
- 首页不变。
- Career Map 不变。
- Mission Case File 不变。
- Skill Tree 不变。
- 数据文件不变。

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

- 工牌是否已经足够大。
- 工牌是否仍有图片感。
- PNG 顶部挂绳是否完整显示。
- 工牌下方阴影是否贴合物件而不是容器。
- 移动端是否会过高。

本轮未解决的问题：

- Career Map 尚未重构。
- Mission Case File 尚未重构。
- Skill Tree 尚未接入工具 logo。
- Creation Engine 尚未进一步升级。
- 公司 logo 和作品展示素材仍未接入。

## 11 下一步建议

建议先截图验收 Patch 2D。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌展示区局部截图。
- 移动端工牌区域截图。

如果 Patch 2D 达标：

- 可以进入 Patch 3：Career Map 职业地图页。

如果工牌仍有图片感：

- 只做 Patch 2E 微调，范围限制为工牌尺寸、阴影、展示区透明度。
