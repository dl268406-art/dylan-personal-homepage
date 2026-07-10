# Patch 2B：Identity Badge Spatial Pass 执行报告

## 01 本轮目标

Patch 2B 的目标是只优化 Character Archive 左侧工牌视觉区。

Patch 2 已经把角色档案页从“白色简历卡”升级为“身份工牌档案页”，但左侧工牌仍偏向“一张图片放进玻璃框”。本轮进一步把工牌视觉升级为“白色空间中悬挂的透明身份工牌装置”。

本轮不做：

- 不进入 Patch 3。
- 不修改首页。
- 不修改 Career Map。
- 不修改 Mission Case File。
- 不修改 Skill Tree。
- 不修改数据文件。
- 不复制新素材。
- 不做 WebGL。
- 不做 3D 建模。
- 不做复杂拖拽交互。

## 02 修改文件

本轮修改文件：

- `src/sections/SystemPanels.tsx`
- `src/index.css`

本轮未修改文件：

- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/data/achievements.ts`
- 首页相关文件未修改。
- 素材文件未新增。
- 旧组件未删除。

## 03 吊牌结构如何实现

在工牌展示区新增了轻量 DOM 层：

- `.identity-badge-lanyard`
- `.identity-badge-clip`
- `.identity-badge-pin`

实现方式：

- `identity-badge-lanyard`：使用 CSS 绘制一条极细的半透明竖向吊绳。
- `identity-badge-clip`：使用 CSS 绘制银白色半透明金属挂扣。
- `identity-badge-pin`：使用 CSS 绘制挂扣下方的小型连接点。

视觉控制：

- 吊绳为银白 / 半透明 / 低饱和。
- 没有使用黑色粗绳。
- 没有做普通员工证挂绳。
- 挂扣材质保持轻量、透明、未来感。
- 移动端隐藏吊绳和挂扣，避免挤占空间。

## 04 工牌空间感如何增强

工牌本体仍使用原图片：

```text
/assets/identity/dylan-id-card.png
```

本轮增强方式：

- 工牌展示区增加 `perspective: 1200px`。
- 工牌外框增加轻微 3D 姿态：
  - `rotateX`
  - `rotateY`
  - `rotateZ`
  - `translateZ`
- 默认状态保持稳定，不做晃动。
- hover 时只做小幅 tilt 和轻微 scale：
  - 旋转幅度控制在 2-4 度以内。
  - 没有拖拽。
  - 没有大幅旋转。
  - 没有复杂交互。

尺寸调整：

- 工牌外框宽度从约 `420px` 增强到 `470px` 上限。
- 视觉整体放大约 8%-12%。
- 不裁切工牌。
- 不压到右侧身份终端。
- 保持左侧工牌 / 右侧身份终端的布局关系。

## 05 阴影和高光如何调整

新增实体阴影：

- `.identity-badge-shadow`
- 位于工牌下方。
- 使用柔和椭圆阴影模拟悬浮接触阴影。
- 不是厚重灰色投影。
- 不做商品海报式阴影。

增强冷蓝光晕：

- `.identity-orbit-glow` 范围扩大。
- 冷蓝光晕略增强。
- 让工牌像悬浮在白色空间装置中。

增强玻璃反光：

- `.identity-badge-glare`
- `.identity-badge-edge-light`

处理方式：

- 增加斜向高光层。
- 增加顶部边缘光。
- 增加轻微透明反射。
- 透明度保持较低。
- 避免廉价亮片反光。

## 06 Character Archive Hero 是否压缩

已轻量压缩 Character Archive 上方 hero：

- `.v4-section-hero-compact` 高度从 `280px` 降到 `242px`。
- 移动端进一步控制为 `220px`。

目的：

- 让用户更快看到下方工牌身份档案模块。
- 保留“角色档案”和 core question。
- 不删除 section hero。
- 不重做整体结构。

## 07 哪些地方保持不变

本轮保持不变：

- 首页不变。
- 右侧人物背景不变。
- Career Map 不变。
- Mission Case File 不变。
- Skill Tree 不变。
- 右侧身份终端文案不重写。
- Proof 数据不变。
- Best For 不变。
- 数据文件不变。
- 工牌图片文件不变。

右侧身份终端只做极轻微优化：

- 在 `Identity Terminal` 前增加一个低调状态点。
- 没有增加乱码编号。
- 没有增加大量英文。
- 没有改回表单。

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

- 吊绳 / 挂扣是否足够高级，不像普通员工证。
- 工牌是否放大到合适比例。
- hover tilt 是否过强或刚好。
- 空间阴影是否真实但不厚重。
- 移动端隐藏吊绳后是否仍然清晰。

本轮未解决的问题：

- Career Map 仍未重构。
- Mission Case File 仍未重构。
- Skill Tree 仍未接入工具 logo。
- Creation Engine 仍未进一步升级。
- 公司 logo 和作品展示素材仍未接入。

潜在风险：

- 如果工牌图片本身边缘或透明度不够，CSS 的吊牌装置可能仍会有“图片感”残留。
- 如果实际截图里挂扣和工牌顶部未完全对齐，后续可做 Patch 2C 微调位置。
- 如果移动端展示区过高，后续可单独压缩 mobile 高度。

## 10 下一步建议

建议先截图验收 Patch 2B。

需要用户提供：

- Character Archive 桌面端完整截图。
- 左侧工牌区域局部截图。
- 移动端工牌区域截图。

验收判断：

- 工牌是否已经不像纯图片展示。
- 是否能看出吊绳 / 挂扣 / 工牌之间的空间关系。
- 玻璃反光是否克制。
- 阴影是否有悬浮感但不厚重。
- 是否影响右侧身份信息阅读。

下一步建议：

- 如果 Patch 2B 达标，再进入 Patch 3：Career Map 职业地图页。
- 如果工牌仍像图片展示，先做 Patch 2C：Badge Device Alignment Pass，只微调吊绳位置、挂扣比例、阴影和工牌尺寸。

当前不建议直接大改其他页面。
