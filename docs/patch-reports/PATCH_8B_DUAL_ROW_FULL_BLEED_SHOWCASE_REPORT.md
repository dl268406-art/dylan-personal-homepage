# Patch 8B：Dual-Row Full-Bleed Achievement Gallery 执行报告

## 01 本轮目标

本轮只优化 `任务成就 / Mission Archive` 中的个人作品画廊，并删除工作项目案例中的“决战平安京快手 & 抖音官号代运营”。

完成目标：

- 单行 Auto Cruise 升级为上下两行的 `Dual Archive Stream`；
- 两行使用不同速度、相反方向持续巡航；
- 标题继续对齐正文，画廊从正文起点延伸至浏览器右边缘；
- 卡片直接使用作品画面，不再使用灰白填充层和模糊同图背景；
- 保留共同暂停、延迟恢复、滚轮、拖拽、触控、无缝循环、reduced motion 与 visibility pause；
- 删除 CASE 08，并保持剩余工作项目正常切换。

本轮未修改首页、角色档案、职业路线、技能树、Vibe Coding、连接终端或 Side Rail。

## 02 修改文件

- `src/data/achievements.ts`
- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `docs/patch-reports/PATCH_8B_DUAL_ROW_FULL_BLEED_SHOWCASE_REPORT.md`

新增验收截图：

- `docs/patch-reports/screenshots/patch8b-gallery-1728.png`
- `docs/patch-reports/screenshots/patch8b-gallery-1440.png`
- `docs/patch-reports/screenshots/patch8b-gallery-1024.png`
- `docs/patch-reports/screenshots/patch8b-gallery-390.png`

## 03 苹果参考交互被提炼成哪些规则

本轮没有复制 Apple Store 卡片视觉，只提炼以下空间画廊规则：

- 图像是卡片主体，不套第二层白色玻璃画框；
- 画廊突破正文右边界，让作品从视口外连续进入；
- 视口右侧持续露出下一件作品，形成浏览暗示；
- 默认运动缓慢、错位，不用大卡片翻页或 PPT 切换；
- 控件降级，用户直接通过移入、滚轮和拖拽接管；
- hover 只改变图片和固定信息层，不改变 DOM 结构与卡片尺寸。

## 04 为什么当前图片存在上下白边

旧实现给所有作品统一设置 `400px` 高度和固定的 landscape / portrait 宽度，再使用：

```css
object-fit: contain;
```

16:9 横图无法填满统一的高卡片，因此浏览器在图片上下保留容器背景。旧卡片同时存在灰白背景、模糊同图 backdrop、半透明边框和渐变覆盖层，进一步强化了“图片放进画框”的感觉。

新实现读取了 8 张素材的实际尺寸，并为每张作品写入 `mediaRatio`；桌面端卡片按真实比例计算宽度，图片使用 `object-fit: cover` 填满卡片。图片元素与卡片的实际宽高一致，不再产生 UI 造成的上下白边。

部分作品素材本身包含白色背景，例如 JOJO 视觉设定图；这是原作品画面，不是页面额外边框。

## 05 如何实现右侧 Full-Bleed

标题、说明和工具栏仍从正文内容起点开始。画廊根节点通过 `ResizeObserver` 读取当前 DOM 的真实 `getBoundingClientRect().left`，将宽度变量更新为：

```text
当前浏览器宽度 - 画廊左侧实际坐标
```

CSS 使用 `--archive-full-width` 渲染画廊宽度，因此不依赖只适配 1728px 的固定偏移值，也能适应 Side Rail 出现或隐藏后的内容起点变化。

实测右边界：

| 视口 | 画廊左侧 | 画廊右侧 | 页面横向溢出 |
| --- | ---: | ---: | ---: |
| 1728px | 227px | 1728px | 0px |
| 1440px | 227px | 1440px | 0px |
| 1024px | 53px | 1024px | 0px |
| 390px | 29px | 390px | 0px |

`achievement-archive-full-bleed` 自身负责裁切轨道，页面根节点没有产生横向滚动条。

## 06 两行作品如何分组

分组依据是实际画幅、代表作分布和视觉重量，而不是 ACHV 编号奇偶。

第一行：

1. ACHV 01：用 AI 把自己打造为 3A 游戏主角，16:9
2. ACHV 05：冲破社媒屏幕，506:900
3. ACHV 04：用 AI 篡改电影结局，16:9
4. ACHV 07：JOJO 精密仪器手办，2:3

第二行：

1. ACHV 03：蜘蛛侠桌面穿越，1280:2270
2. ACHV 02：燕云十六声缝合了多少游戏，16:9
3. ACHV 08：AI 悬浮歌单卡片，502:900
4. ACHV 06：动漫人气角色联动，3:4

两行均包含横图和竖图；3A 主角与 144 万播放作品分布在不同轨道。第一行使用两张横图平衡两张竖图，第二行将唯一横图放在竖图之间，避免整行成为连续窄竖图。

每行的逻辑内容仍是 4 个真实作品。为了确保 1728px 下第二行的真实画幅总宽仍大于可视区域，逻辑组内部增加一组 `aria-hidden` 副本，再复制整个逻辑组完成循环。屏幕阅读器只读取每行最初的 4 个作品。

## 07 双方向巡航如何实现

当前单轨逻辑被抽象为可复用 `ArchiveRail`：

- 第一行：`direction="left"`，速度 `26px/s`；
- 第二行：`direction="right"`，速度 `21px/s`；
- 每行独立保存 viewport ref、group ref、scrollLeft、拖拽起点和巡航时间；
- 每帧没有使用 React state，仅通过原生 `scrollLeft` 更新；
- 第一行增加 scrollLeft，第二行减少 scrollLeft；
- 到达逻辑组边界后按 group width 归一化，画面保持连续。

1728px 连续运行 20 秒实测：

- 第一行 `scrollLeft`：22 → 647.5，向左巡航；
- 第二行 `scrollLeft`：2131.5 → 1818，向右巡航；
- 两行位移速度不同，没有同步排列。

## 08 两行共享暂停如何实现

`AchievementPanel` 持有一个共享 runtime ref，包含：

- `paused`
- `pointerInside`
- `reducedMotion`
- `visible`
- `resumeTimer`
- 两个 viewport 的注册集合

鼠标进入整个画廊区域时，`pauseArchive()` 同时将两个 viewport 标记为 paused。鼠标离开后启动 1500ms 计时器，期间不会重置 scrollLeft；计时结束后两行恢复各自原方向。

真实浏览器实测：

- 移入后两行位置分别保持在 `19` 和 `2133.5`；
- 离开 800ms 后仍保持暂停；
- 离开约 1900ms 后两行进入 cruise，并分别移动到 `33` 和 `2126.5`。

增加了基于真实指针坐标的轻量 mousemove 边界同步，避免快速移出 Full-Bleed 区域时浏览器漏发合成 leave 状态。

## 09 滚轮、拖拽、触控如何保留

- 滚轮事件继续只修改当前所在轨道的 `scrollLeft`；
- 用户开始滚轮或拖拽时，两行共同暂停，另一行保持原位置；
- 拖拽使用 pointer capture 和 6px 位移阈值，保留拖动后防误点击；
- touch 指针不进入桌面拖拽分支，继续交给原生横向滚动；
- 移动端使用 `touch-action: pan-x pan-y`，不阻断页面纵向滚动；
- 移动端使用 proximity scroll snap；
- 离开画廊后，两行再共同延迟恢复。

1728px 实测第一行拖拽：

- 第一行：360 → 540；
- 第二行：保持 1963。

随后在第一行滚轮：

- 第一行：540 → 720；
- 第二行：仍保持 1963。

## 10 不同比例图片如何处理

`AchievementCase` 新增：

- `mediaRatio`
- 可选 `objectPosition`

桌面端卡片高度：

- 第一行：304px
- 第二行：276px

宽度由真实画幅比例自动计算，因此 16:9、3:4、2:3 和窄竖图都保持自身视觉比例。蜘蛛侠和冲破社媒屏幕增加了单独的 object position，降低主体被裁切风险。

移动端高度：

- 第一行：220px
- 第二行：204px

竖图继续按真实比例显示；横图窗口收敛为 `78vw`，保证下一张作品露出。390px 实测下一张露出 45.8px，占轨道宽度约 12.7%。图片使用 cover，不发生拉伸。

## 11 Hover 信息如何设计

默认状态只保留：

- ACHV 编号；
- 外链图标或“案例图集”状态。

Hover / Focus 时：

- 卡片上浮 3px；
- 图片 scale 为 1.02；
- 底部出现不超过卡片高度 25% 的深色渐变信息层；
- 显示作品类型、标题、结果和 CTA；
- 卡片宽高、轨道位置和 DOM 结构不改变。

390px 没有 hover 依赖，卡片底部永久显示一行精简中文标题；完整 hover 信息层在移动端隐藏。

## 12 决战平安京项目如何删除

已从 `brandProjectCases` 删除：

- `CASE 08`
- 标题“决战平安京快手 & 抖音官号代运营”
- 类型、结果、角色、标签和图片引用

全项目 `src/` 搜索已不存在：

- `决战平安京`
- `CASE 08`
- `onmyoji-arena`

图片文件没有物理删除，避免误伤其他尚未确认的用途。

## 13 其他工作项目如何保持不变

CASE 01 至 CASE 07 的数据、图片、角色、结果和标签均未修改。`activeProjectNo` 仍默认使用剩余数组第一项；详情查找失败时也回退到第一项。

浏览器实测：

- 工作项目索引数量为 7；
- 默认详情有效；
- 平安京标题不再出现在详情或索引中；
- 剩余可见编号连续为 CASE 01 至 CASE 07。

## 14 桌面与移动端截图验证

### 1728px

- 双行完整显示；
- Side Rail 没有遮挡正文起点；
- 画廊延伸到浏览器右边缘；
- 两行运行 20 秒方向正确；
- 卡片图片与卡片窗口尺寸一致；
- 整个个人作品画廊高度约 653.5px。

### 1440px

- Side Rail 与画廊保持明确间距；
- 画廊右边界为 1440px；
- 两行高度保持 304px / 276px；
- 没有右侧空白列。

### 1024px

- Side Rail 自动隐藏；
- 正文起点变为 53px，画廊仍延伸到 1024px；
- 双行宽度为 971px；
- 没有页面横向滚动。

### 390px

- 两行高度为 220px / 204px；
- 自动巡航默认关闭，2.2 秒内 scrollLeft 不变；
- 卡片底部精简标题可读；
- 下一张卡片露出约 12.7%；
- 页面纵向结构正常，无横向溢出。

## 15 页面宽度和溢出验证

| 视口 | document clientWidth | document scrollWidth | 横向溢出 |
| --- | ---: | ---: | ---: |
| 1728px | 1720px | 1720px | 0px |
| 1440px | 1432px | 1432px | 0px |
| 1024px | 1016px | 1016px | 0px |
| 390px | 382px | 382px | 0px |

clientWidth 与设置视口相差的 8px 来自浏览器垂直滚动条，不是页面横向溢出。浏览器控制台无 React key warning、passive listener warning、运行时错误或图片 404。

## 16 Build 结果

已执行：

```bash
npm run build
```

结果：通过。

- TypeScript 编译通过；
- Vite 生产构建通过；
- 1887 个模块完成转换；
- 无 TypeScript / Vite 报错。

## 17 当前仍未解决的问题

- 浏览器自动化环境能验证 pointer drag、滚轮、移动端布局和 touch-action 配置，但不能模拟真实手机手指的惯性滚动手感；该项建议在 Final QA 使用实体手机补一次触摸体验确认。
- JOJO 等部分原始作品素材自带白色背景。页面已移除额外灰白画框，但不会修改作品本身的视觉内容。
- 当前每行只有 4 个真实作品。为满足超宽屏无缝循环，内部使用了不可访问副本；未来作品增加后可以减少内部复制次数，但不影响当前行为。

## 18 Final QA 建议

下一阶段只建议进行独立 Final QA：

1. 在实体 iPhone / Android 上验证横向惯性、纵向页面滚动和链接点击；
2. 在 Safari 检查 backdrop-filter、scrollLeft 循环和 pointer capture；
3. 键盘 Tab 检查每行只进入 4 个真实作品，副本不进入焦点；
4. 开启 reduced motion 后确认双行停止自动巡航，但仍可手动浏览；
5. 快速进出画廊多次，确认只保留一个恢复计时器；
6. 对 CASE 01 至 CASE 07 逐项点击，核对详情与索引完全对应。

本报告完成后不自动进入下一阶段。
