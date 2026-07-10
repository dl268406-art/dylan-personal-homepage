# Patch 2E：Badge Floating Object Pass 执行报告

## 01 本轮目标

Patch 2E 的目标是只处理 Character Archive 左侧工牌区域。

本轮将工牌展示逻辑从“玻璃展示卡片里的图片”改为“独立挂在页面空间里的真实工牌物体”。

核心目标：

- 工牌不再被可见图片框、展柜卡片或白色容器包裹。
- 左侧只作为空间层存在。
- 工牌 PNG 本身成为视觉主体。
- 保留白色空间、冷蓝光晕、柔和阴影。
- 右侧 Identity Terminal 不变。

本轮不做：

- 不修改首页。
- 不修改右侧身份终端。
- 不修改 Proof 数据。
- 不修改 Best For。
- 不更换工牌 PNG。
- 不复制新素材。
- 不进入 Patch 3。

## 02 修改文件

本轮修改文件：

- `src/sections/SystemPanels.tsx`
- `src/index.css`

本轮未修改文件：

- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`

## 03 如何移除展示卡片感

### `.identity-badge-showcase`

调整前：

- 仍然有明显白色玻璃卡片感。
- 有圆角、边框、背景和阴影。
- 视觉上像左侧一个大白色展示卡。

调整后：

- 移除可见白色卡片背景。
- 移除边框。
- 移除圆角卡片感。
- 移除容器阴影。
- 改为透明空间容器。
- `overflow: visible`。

### `.identity-badge-frame`

调整前：

- 虽然已经弱化，但仍作为工牌外层图片框存在。

调整后：

- `background: transparent`。
- `border: 0`。
- `padding: 0`。
- `box-shadow: none`。
- 只保留 transform wrapper 的作用。

### `.identity-badge-caption`

调整前：

- 底部 caption 像卡片底部标题栏。

调整后：

- 变成非常轻的空间标注。
- 移除背景。
- 移除边框。
- 降低透明度。
- 位置放在工牌下方，不再像框内标题栏。

## 04 工牌如何作为独立 Floating Object

工牌 PNG 继续使用：

```text
/assets/identity/dylan-id-badge-3d.png
```

展示方式调整：

- 工牌图片直接作为主体显示。
- 高度优先。
- `max-height: clamp(620px, 72vh, 780px)`。
- `width: auto`。
- `object-fit: contain`。
- `overflow: visible`。
- 不裁切顶部挂绳。
- 不裁切底部工牌。

空间姿态：

- 默认 rotate 控制在极小幅度。
- 不再大幅 tilt。
- hover 只保留轻微 `translateY`、`translateZ` 和 `scale`。

阴影绑定：

- 使用 `filter: drop-shadow(...)` 作用在 PNG 本身。
- 阴影跟随透明轮廓，不再形成方形图片框。

## 05 左侧空间层如何处理

左侧保留空间氛围，但不再保留卡片：

允许保留：

- 极淡冷蓝光晕。
- 工牌背后柔和雾化光。
- 工牌下方椭圆阴影。

已移除或弱化：

- 白色圆角卡片。
- 玻璃内框。
- 图片框。
- 明显展柜边框。
- 大面积白色容器背景。

当前视觉关系：

- 左侧：真实悬挂工牌物体。
- 右侧：身份信息终端。
- 下方：数据验证芯片。

## 06 哪些地方保持不变

本轮保持不变：

- 工牌 PNG 不更换。
- 右侧 Identity Terminal 不变。
- 右侧文案不变。
- 身份字段不变。
- Proof 数据不变。
- Best For 不变。
- 联系按钮不变。
- 首页不变。
- Career Map 不变。
- Mission Case File 不变。
- Skill Tree 不变。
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

- 左侧是否已经不再像白色大卡片。
- 工牌是否过大。
- 工牌是否压近右侧身份终端。
- 工牌下方 caption 是否还需要更弱。
- 移动端工牌高度是否过高。

本轮未解决的问题：

- Career Map 仍未重构。
- Mission Case File 仍未重构。
- Skill Tree 仍未接入工具 logo。
- Creation Engine 仍未进一步升级。
- 公司 logo 和作品展示素材仍未接入。

## 09 下一步建议

建议先截图验收 Patch 2E。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌区域局部截图。
- 移动端工牌区域截图。

如果 Patch 2E 达标：

- 可以进入 Patch 3：Career Map 职业地图页。

如果工牌仍然有图片感：

- 只做 Patch 2F 极小范围微调：工牌尺寸、caption 透明度、光晕强度、阴影位置。
