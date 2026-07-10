# Patch 7B.2：Auto Cruise Work Gallery + Connection Terminal 执行报告

## 01 本轮目标

本轮将个人作品从固定 Mosaic 改造成持续横向自动巡航的任务档案流，并把全站第 05 项“地图指引”正式升级为“连接终端”。同时接入用户提供的五个平台外链和公众号搜索 ID，保持工作项目、Vibe Coding Lab 与前四个一级页面不变。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
- `src/data/portfolioV3.ts`
- `src/index.css`
- `docs/patch-reports/PATCH_7B2_AUTO_CRUISE_CONNECTION_TERMINAL_REPORT.md`
- `docs/patch-reports/screenshots/patch7b2-auto-cruise-1728.png`
- `docs/patch-reports/screenshots/patch7b2-auto-cruise-1440.png`
- `docs/patch-reports/screenshots/patch7b2-auto-cruise-390.png`
- `docs/patch-reports/screenshots/patch7b2-connection-terminal-1728.png`
- `docs/patch-reports/screenshots/patch7b2-connection-terminal-390.png`

`V3MainMenu.tsx` 未直接修改：首页菜单由 `menuModules` 数据驱动，因此修改 `portfolioV3.ts` 后已自动同步第 05 项名称和辅助文案。

## 03 为什么移除固定 Mosaic

Patch 7B.1 的固定空间布局解决了 hover 重排与文字闪动，但作品仍停留在原地，不符合参考视频中“持续读取任务档案”的浏览感。本轮停止使用固定 Grid 坐标、舞台 ±6px 漂移、activeIndex 重排和大型详情面板，改为一条持续运行的横向作品数据库。

工作项目 Brand Project Cases 的主证明图、项目摘要和横向项目索引均未修改。

## 04 自动巡航如何实现

作品区使用原生横向滚动容器：

- `.achievement-archive-viewport` 负责 `scrollLeft`。
- `.achievement-archive-track` 承载两组相同作品。
- 自动巡航通过 32ms 轻量定时心跳直接更新 DOM `scrollLeft`。
- 更新速度按真实时间差计算，最终浏览器验证约为 27px/秒。
- 每次更新不写入 React state，不触发 React render。
- 页面隐藏时检查 `document.visibilityState` 并停止位移，恢复可见后重置时间基准继续运行。

开发阶段曾优先采用连续 `requestAnimationFrame`，但真实浏览器长时验证出现回调被节流停止。最终改用固定心跳驱动原生滚动，保证 20 秒及更长时间持续运行；组件卸载时会清理巡航定时器和恢复定时器。

## 05 无缝循环如何实现

作品数组仅在视觉层复制一份：

- 第一组为真实可访问内容。
- 第二组设置 `aria-hidden="true"`。
- 重复组的真实外链均设置 `tabIndex={-1}`，不会进入键盘焦点顺序。
- 当 `scrollLeft` 超过第一组宽度时，减去第一组宽度。
- 向左控制或从起点向左拖动时，先跳到等价的第二组位置，再继续移动。

浏览器将滚动位置放到第一组末端后，自动巡航成功归一化到 17px，视觉内容连续，没有空白跳帧。

## 06 Pause / Resume 规则

- 鼠标进入整个作品轨道后立即暂停，不改变作品文字或卡片位置。
- 鼠标离开后启动 1500ms 恢复计时器。
- 800ms 验证时滚动位置保持不变。
- 约 1900ms 验证时模式恢复为 `cruise`，滚动继续增加。
- 页面隐藏不覆盖用户暂停状态；恢复可见后按原模式继续。
- `prefers-reduced-motion` 下巡航更新被关闭，手动滚动仍保留。

## 07 Wheel / Drag / Touch 如何处理

### 滚轮

作品轨道使用 `{ passive: false }` 的原生 wheel listener，将 `deltaX + deltaY` 转为横向 `scrollLeft`。验证中一次 `deltaY: 110` 将轨道从 18px 移动到 128px。监听器在组件卸载时移除。

### 鼠标拖动

- pointerdown 记录起始坐标和滚动位置。
- pointermove 直接修改 `scrollLeft`。
- pointerup / pointercancel 结束拖动。
- 拖动时使用 grabbing 光标。
- 位移超过 6px 后抑制随后一次 click，避免误开作品链接。

### 移动端触控

390px 使用原生 `overflow-x: auto`、`touch-action: pan-x pan-y` 与 `scroll-snap-type: x proximity`，不运行桌面鼠标拖拽逻辑，不拦截系统触摸手势。

## 08 图片比例如何处理

卡片使用统一 400px 桌面视觉高度，宽度由 CSS 变量稳定控制：

- Landscape：520px。
- Square：360px。
- Portrait：240px。

展示顺序调整为横图、竖图、竖图、横图交替，使 1440px 可同时看到主横图、两张完整竖图和下一张横图局部。图片使用 `object-fit: contain`，空余区域使用同图低透明模糊背景，不拉伸、不强裁切人物、标题或主体构图。

移动端宽度限制在 84vw 内，保留下一张作品露出。

## 09 Hover 文字稳定性

- 卡片信息全部预先存在于卡片 DOM 中。
- hover / focus 只通过 CSS 改变底部玻璃信息条的 opacity 与 transform。
- 不使用 hover state。
- 不改变卡片顺序、宽高或轨道结构。
- 信息条高度不超过卡片约 25%。
- 已删除原大型 active 详情面板，减少纵向占屏。

浏览器验证未出现乱码、React warning 或文字闪动。

## 10 “地图指引”如何改为“连接终端”

全站第 05 项已统一为：

- 中文：连接终端。
- 英文：Connection Terminal。
- 辅助说明：连接 Dylan。
- Core Question：下一步，想从哪里连接 Dylan？

同步范围包括首页主菜单、Side Rail、Section Gate、页面标题、锚点 ID、预览标题、预览说明、关键词和进入按钮。一级页面数量仍为 5，原首页视频文件名与视频映射未修改。

## 11 Creator Network 如何设计

Connection Terminal 继续使用三层结构：

1. Primary Actions：求职机会、项目合作。
2. Creator Network：中央 Dylan Creator Node 与六个平台节点。
3. Direct Contact：邮箱、电话、简历状态和复制邮箱。

Creator Network 桌面端使用 3×2 空间节点矩阵，中央 Dylan 节点连接上下两组平台；移动端改为单列平台节点，中央节点位于顶部。知识库移到独立 Resources 细条，不再与 Creator Network 争夺视觉层级。

## 12 接入的社媒链接

已按用户提供字符串写入：

- 抖音：`https://v.douyin.com/XbIrkgWkj2o/`
- B站：`https://b23.tv/LJcnDoD`
- 小红书：`https://xhslink.com/m/65OTNQNFwk8`
- YouTube：`https://www.youtube.com/@DylanDye-k6i`
- GitHub：`https://github.com/dl268406-art`

五个平台均使用 `target="_blank"` 和 `rel="noreferrer"`，显示真实已有 icon 与外链箭头。

## 13 公众号复制 ID

公众号节点不设置虚假 href，显示：

`搜索 ID：gh_b09ea94965cd`

点击“复制 ID”后优先使用 Clipboard API，权限受限时回退到隐藏 textarea 与 `execCommand('copy')`。390px 真实浏览器验证按钮成功短暂显示“已复制”。

## 14 外部平台访问声明

本轮没有访问、打开、验证或抓取 GitHub、抖音、B站、小红书、YouTube 的任何内容；没有调用外部 API，也没有获取或猜测粉丝量、账号名称和简介。所有链接仅按用户提供的原始字符串写入 `href`。

## 15 知识库如何降低权重

开放知识库被放入两项紧凑 Resources 入口之一，与“查看个人作品与项目案例”并列。它继续显示“持续建设中”，保留现有飞书链接，但不再使用大卡、高亮背景或主视觉位置。

## 16 桌面与移动端验证结果

### 1728px

- 最终速度下自动巡航运行 20 秒，`scrollLeft` 从 38px 增加到 580px。
- 无缝循环、mouseenter pause、wheel、pointer drag 和 1.5 秒延迟恢复均通过。
- Creator Network 六个平台节点完整显示。

### 1440px

- 卡片宽度稳定为 520 / 240 / 240 / 520px。
- 主横图、两张完整竖图和下一张部分横图同时进入视口。
- Side Rail 保持显示，页面横向溢出为 0。

### 390px

- 作品轨道支持原生触控与 proximity snap。
- Creator Network、公众号复制 ID、Resources 和 Direct Contact 均可读。
- 页面横向溢出为 0。
- 重复组数量为 1，重复组可聚焦链接数量为 0。
- 无图片 404、运行时错误、React key warning 或 passive wheel warning。

## 17 Build 结果

已执行 `npm run build`，结果通过：

- TypeScript 无报错。
- Vite 构建成功。
- 未新增 Swiper、Embla 或其他轮播依赖。

## 18 当前仍未解决的问题

- 简历 PDF 尚未接入，Resume 继续显示“简历文件待接入”。
- 开放知识库仍处于持续建设状态。
- 社媒外链只完成前端接入，按本轮限制未验证外部页面可用性。
- 自动巡航使用轻量定时心跳而非连续 rAF，以避免长时浏览器节流；Final QA 可在 Safari 与低功耗设备上继续观察平滑度和功耗。

## 19 Final QA 建议

下一阶段只进入 Final QA：检查生产部署后的长时巡航功耗、Safari / iOS 惯性滚动、页面隐藏与恢复、外链上线后的真实可达性、简历文件接入、视频与图片缓存策略，以及 reduced motion 和键盘焦点的最终可访问性。
