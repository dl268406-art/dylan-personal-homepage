# Patch 7B.1：Showcase Interaction Fix 执行报告

## 01 本轮目标

修复 Spatial Showcase Deck 在 hover 切换时出现的文字闪动与乱码感。停止基于 hover 重排窗格的方案，改为固定空间布局、单一 `activeIndex`、独立 Idle Gallery Mode 与轻量拖动控制。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `docs/patch-reports/PATCH_7B1_SHOWCASE_INTERACTION_FIX_REPORT.md`
- `docs/patch-reports/screenshots/patch7b1-showcase-interaction-1728.png`
- `docs/patch-reports/screenshots/patch7b1-showcase-interaction-390.png`

未修改工作项目、Vibe Coding Lab、Map Guide、首页、角色档案、职业地图、技能树和数据文件。

## 03 单一 ActiveIndex 状态

个人作品选择状态已从作品编号查找改为单一 `activeIndex`：

- 左右箭头只计算并更新 `activeIndex`。
- 鼠标进入作品时暂停 Idle Mode，并更新 `activeIndex`。
- 键盘 focus 同步更新 `activeIndex`，保留可访问性。
- 鼠标离开后不回退、不重置，也不立即恢复自动移动。
- 下方标题、类型、说明、结果、贡献和 CTA 全部只读取当前 `activeIndex` 对应的数据。

## 04 固定空间布局

八个作品窗格改为固定 CSS Grid 坐标。active 变化只更新边框、透明度和当前信息，不再重新计算作品顺序、尺寸或网格位置。

桌面布局包括：

- 1 个主要横向窗格。
- 1 个中型横向窗格。
- 6 个竖向或辅助窗格。

所有作品始终留在自己的空间坐标中，hover 不触发 DOM 重排。active 窗格仅通过 transform、透明度和边框变化建立层级，这些变化不会引发布局回流。

## 05 文字闪动处理

- 移除每个窗格的 hover 文本多状态。
- 只有 active 窗格渲染标题信息层。
- 非 active 窗格只保留作品图像；真实外链作品显示无文字的外链符号。
- 详细文字集中在下方 active 信息面板，并由 `activeIndex` 唯一驱动。
- hover 前后八个窗格宽高保持一致，避免标题层与网格位置同时变化。

## 06 Idle Gallery Mode

默认状态为 `data-mode="idle"`：

- 整个空间舞台使用 10 秒循环的低幅度漂移动画。
- 横向位移范围约为 -6px 到 6px，纵向位移约为 -1px 到 1px。
- 透明度只在 0.985 到 1 之间轻微变化。
- Idle 动画只作用于作品舞台，不更新 `activeIndex`，因此不会修改标题或详情信息。
- `prefers-reduced-motion` 下完全关闭动画。

## 07 Pause 与 User Control Mode

鼠标首次进入作品舞台后：

- 模式从 `idle` 切换为 `paused`。
- 当前动画帧暂停。
- 鼠标离开后继续保持 `paused`，不会立即恢复。

鼠标按下后：

- 模式切换为 `user`。
- 舞台进入 grabbing 状态。
- pointer move 直接更新 CSS 变量 `--showcase-drag-x`，不通过 React state 高频渲染。
- 水平拖动限制在 -64px 到 64px，避免破坏整体构图。
- 拖动超过 6px 后抑制紧随其后的 click，避免误打开外链。

移动端继续使用原生横向滚动和 `scroll-snap`，不拦截触控手势。

## 08 交互验证

真实浏览器验证结果：

- Idle Mode 动画周期：`10s`。
- Idle 移动期间 active 标题保持不变。
- hover 第三个作品后，active 标题正确切换为“蜘蛛侠桌面穿越”。
- hover 前后八个窗格宽高完全一致。
- 页面始终只有 1 个 active 窗格和 1 个可见标题信息层。
- 鼠标离开后仍保留第三个作品，模式保持 `paused`。
- 拖动 42px 后进入 `user` 模式，舞台 transform 正确更新。
- 390px 下保持 8 个作品、`x mandatory` 吸附和 0 页面横向溢出。
- 控制台无报错。

## 09 截图验证

- 1728px：`docs/patch-reports/screenshots/patch7b1-showcase-interaction-1728.png`
- 390px：`docs/patch-reports/screenshots/patch7b1-showcase-interaction-390.png`

截图确认桌面固定空间布局与移动端触控轨道均正常，未再出现 hover 文字闪动。

## 10 Build 结果

已执行 `npm run build`，结果通过：

- TypeScript 无报错。
- Vite 构建成功。
- 未新增第三方 carousel 或拖动依赖。

## 11 当前边界

- Idle Mode 在用户首次进入作品区域后保持暂停，只有刷新页面才重新进入默认 idle；这是本轮“离开后不立即恢复”的保守实现。
- 拖动是有限范围的空间浏览控制，不承担分页功能，也不会改变 active 信息。
- 本轮没有加入惯性、自动恢复计时器或普通 carousel 行为，避免重新引入多状态竞争。
