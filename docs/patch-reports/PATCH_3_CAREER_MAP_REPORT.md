# Patch 3：Career Map 职业地图页重构执行报告

## 01 本轮目标

本轮目标是把「读取存档 / Load Game」页面从白色简历经历列表，升级为 Dylan OS V3 的「职业地图 / Career Map」。

重点处理：

- 去掉页面主体的 Save Slot 纵向简历列表感。
- 用公司 logo、路线、节点和当前任务状态重构职业经历。
- 让腾讯、9377、御宅文化、广州通食界四段经历形成一条清晰职业路线。
- 控制文字密度，避免继续堆岗位职责。

本轮没有修改首页、角色档案页、作品案例页、能力树，也没有进入 Patch 4。

## 02 修改文件

- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `public/assets/career-map/logos/tencent-wechat.png`
- `public/assets/career-map/logos/9377.png`
- `public/assets/career-map/logos/otaku.png`
- `public/assets/career-map/logos/tongshijie.png`

本轮没有修改：

- `src/sections/V3MainMenu.tsx`
- `src/data/achievements.ts`
- 首页视频配置
- 角色档案页工牌
- 作品案例页数据

## 03 公司 Logo 是否复制成功

四个公司 logo 均已复制成功。

复制结果：

- 腾讯 · 微信：`/assets/career-map/logos/tencent-wechat.png`
- 9377 游戏：`/assets/career-map/logos/9377.png`
- 御宅文化：`/assets/career-map/logos/otaku.png`
- 广州通食界营销服务有限公司：`/assets/career-map/logos/tongshijie.png`

来源目录：

`/Users/macos/Documents/vibe coding 创作/素材/过往工作公司 logo 素材`

目标目录：

`public/assets/career-map/logos/`

没有使用 logo placeholder。

## 04 Career Map 页面结构如何调整

页面语义从「读取存档 / Load Game」升级为「职业地图 / Career Map」。

顶部 Hero 渲染层做了覆盖：

- 主标题：职业地图
- 辅助英文：Career Map
- Core Question：Dylan 的职业路径如何升级？
- 说明：四段经历，一条从平台、游戏、IP 到品牌内容与 AI 工作流的职业路线。
- 标签：职业路线 / 任务节点 / 能力迁移

主体从原来的左右结构改为一个完整的 Career Map 玻璃地图面板：

- 上方：职业路线说明。
- 中间：四个职业节点沿路线排布。
- 下方：Route Decoder 路线解码。

## 05 四个职业节点如何展示

四个节点按职业路径顺序展示：

1. 腾讯 · 微信
   - 时间：2020.10 - 2022.07
   - 角色：市场部品牌营销外包岗
   - 任务类型：视频号品牌整合营销 / 直播专题 / 创作者运营
   - 核心成果：名嘴迎新年总播放量 3000 万+

2. 9377 游戏
   - 时间：2022.08 - 2023.03
   - 角色：广告创意策划
   - 任务类型：游戏广告创意 / 短视频脚本 / 投放素材迭代
   - 核心成果：官方抖音号涨粉 1 万+

3. 御宅文化
   - 时间：2023.04 - 2025.06
   - 角色：PM / 公关媒介市场
   - 任务类型：游戏与 IP 整合营销 / KOL 内容 / 线下活动 / 官方内容矩阵
   - 核心成果：参与 30+ 游戏/IP 项目落地

4. 广州通食界营销服务有限公司
   - 时间：2025.08 - 至今
   - 角色：AM / 项目经理
   - 任务类型：官方自媒体代运营 / 品牌内容项目 / AI 品牌内容探索
   - 核心成果：吉迎新年话题曝光 6746 万+
   - 状态：Current Mission

每个节点默认展示：

- 公司 logo
- 公司名
- 时间
- 角色
- 任务类型
- 1 条核心成果

hover / focus 时补充显示：

- 2 条扩展成果
- 3 个能力标签

## 06 路线路径如何实现

新增 Career Route 视觉系统：

- `.career-map-panel`
- `.career-map-background`
- `.career-route-line`
- `.career-route-orbit`
- `.career-route-grid`
- `.career-route-node`
- `.career-route-node-current`
- `.career-node-logo`
- `.career-node-meta`
- `.career-node-task`
- `.career-node-achievement`
- `.career-node-expanded`
- `.career-node-tags`
- `.career-route-decoder`

桌面端路线表现：

- 四个节点按 4 列排布。
- 节点沿斜向路线错落，从早期经历走向当前任务。
- 背后有极淡冷蓝 / 银灰路线线条。
- 当前任务节点使用更明显的冷蓝高光。
- 整体保持白色液态玻璃系统，不使用黑底、霓虹或 HUD。

## 07 原 Save Slot 列表如何被替换

原 `LoadPanel` 中的 Save Slot 纵向经历列表已被 Career Map 替换。

变化：

- 不再渲染原来的 `v4-save-slot` 经历卡列表。
- 不再展示四条 bullet 全铺开的简历式内容。
- 不再使用右侧大块 Read Rule 说明卡。
- 旧 CSS 类仍保留在样式文件中，没有删除，以遵守“不删除旧组件 / 不扩大清理范围”的限制。

## 08 右侧 Read Rule 如何处理

原右侧 Read Rule 被取消，不再作为大面积说明卡出现。

新的说明逻辑改为地图底部的 `Route Decoder / 路线解码`：

- 平台侧：理解内容生态
- 游戏/IP：理解玩家语境
- 品牌侧：理解项目交付
- AI 工作流：把创意变成可复用系统

它不再占用右侧大面积空白，而是作为地图系统的一部分嵌入底部。

## 09 移动端如何适配

移动端不强行保留复杂横向地图。

已做处理：

- Career Map 面板改为自然高度。
- 路线线条改为纵向连接。
- 四个职业节点按纵向顺序排列。
- 节点不再错位漂移，避免手机端阅读混乱。
- hover 展开内容在移动端默认显示，减少触屏交互障碍。
- 公司 logo、公司名、核心成果保持清晰可读。

## 10 哪些地方保持不变

本轮保持不变：

- 首页首屏视频和 hover preview。
- Character Archive 角色档案页和工牌展示。
- Mission Case File / Achievements 页面。
- Skill Tree 能力树页面。
- Contact / Map Guide 页面。
- `src/data/achievements.ts`。
- 作品数据。

## 11 Build 结果

已执行：

`npm run build`

构建结果：

通过。

没有 TypeScript 或 Vite 报错。

## 12 当前仍未解决的问题

- 桌面端 Career Map 的路线和节点错落效果需要用户截图验收，确认是否足够“地图感”。
- 公司 logo 的白底、透明度和大小可能需要根据实际视觉再做二次微调。
- 节点 hover 展开内容目前是轻交互，没有做点击固定展开。
- 旧 Save Slot 相关 CSS 仍保留，后续如做工程清理可统一处理。

## 13 下一步建议

建议先截图验收 Patch 3：

- 桌面端职业地图整体截图。
- hover 当前任务节点截图。
- 移动端职业路线截图。

如果 Career Map 的方向通过，再进入 Patch 4：Mission Case File / 任务档案页重构。
