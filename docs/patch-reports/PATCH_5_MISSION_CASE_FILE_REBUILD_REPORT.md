# Patch 5：Mission Case File / Achievement Wall Rebuild 执行报告

## 01 本轮目标

本轮目标是把「任务成就 / Achievements」页面从普通作品卡片墙，升级为 Dylan OS 的「任务档案系统」。

页面现在承载两类内容：

- 个人作品 Self-media Works：Dylan 自己全流程产出的 AI 视频、游戏内容、AI 图像系列和 Vibe Coding 案例。
- 工作项目 Brand Project Cases：过往工作中参与的品牌营销、游戏/IP、直播营销和社媒运营项目案例。

本轮没有修改首页、角色档案页、Career Map、Skill Tree、Contact，也没有进入下一页。

## 02 修改文件

- `src/data/achievements.ts`
- `src/data/portfolioV3.ts`
- `src/sections/SystemPanels.tsx`
- `src/index.css`
- `public/assets/project-cases/wechat-video-channel.png`
- `public/assets/project-cases/wutiaoren-video-channel.png`
- `public/assets/project-cases/dahua-firework.png`
- `public/assets/project-cases/dahua-luoyang.png`
- `public/assets/project-cases/eggyparty-live.png`
- `public/assets/project-cases/netease-creator-plan.png`
- `public/assets/project-cases/onmyoji-arena.png`

## 03 扫描并复制了哪些工作项目素材

来源目录：

`/Users/macos/Documents/vibe coding 创作/素材/工作项目经历素材`

已复制素材：

- `八点一刻“名嘴迎新年”视频号直播专场.png` → `/assets/project-cases/wechat-video-channel.png`
- `五条人 × 视频号 独家演唱会.png` → `/assets/project-cases/wutiaoren-video-channel.png`
- `大话西话2 周年庆烟花大会.png` → `/assets/project-cases/dahua-firework.png`
- `大话西话2 洛阳文旅联动.png` → `/assets/project-cases/dahua-luoyang.png`
- `蛋仔派对前瞻直播活动.png` → `/assets/project-cases/eggyparty-live.png`
- `网易创作者热爱计划冬季创作营.png` → `/assets/project-cases/netease-creator-plan.png`
- `决战平安京.png` → `/assets/project-cases/onmyoji-arena.png`

## 04 哪些素材清晰度不足

当前素材均已先接入页面，但有两类后续建议优化：

- 部分素材来自项目经历截图，信息密度较高，放大后可能不如独立封面清晰。
- `机动都市阿尔法官号代运营` 暂无单独截图，本轮复用了游戏官号代运营相关截图作为占位证明图。
- `大话 2 自媒体官号精细化运营` 暂用大话西游项目截图作为证明图，后续建议补充官号运营专属截图。

## 05 个人作品区如何调整

个人作品区改为：

`Section A / Self-media Works`

保留现有 8 个个人作品：

- 用 AI 把自己打造为 3A 游戏主角
- 燕云十六声缝合了多少游戏？
- 蜘蛛侠桌面穿越
- 用 AI 篡改电影结局
- 冲破社媒屏幕
- 动漫人气角色联动
- JOJO 精密仪器手办
- AI 悬浮歌单卡片

卡片结构调整为：

- 封面图
- 案例编号
- 可跳转 / 案例图集状态
- 案例类型
- 标题
- 一句话说明
- 数据 / 成果
- 关键词标签
- 我的贡献
- CTA

## 06 工作项目区如何新增

新增：

`Section B / Brand Project Cases`

新增 9 个工作项目卡片：

- 微信视频号｜名嘴迎新年直播专场
- 微信视频号｜五条人独家演唱会
- 大话西游 21 周年烟花大会
- 大话西游 × 洛阳文旅联动
- 蛋仔派对前瞻直播
- 大话 2 自媒体官号精细化运营
- 网易创作热爱者计划
- 机动都市阿尔法官号代运营
- 决战平安京快手 & 抖音官号代运营

每张项目卡包含：

- 项目截图 / 证据图
- CASE PROOF 标签
- 项目编号
- 项目类型
- 项目名称
- 核心成果数据
- 我的角色
- 能力标签
- 项目档案 CTA

## 07 有链接 / 无链接卡片如何区分

个人作品卡按 `href` 字段区分：

有链接：

- 渲染为 `a` 标签。
- 显示「可跳转」标签。
- 显示外链箭头 icon。
- CTA 显示「查看作品」。
- hover 时轻微上浮，外链箭头显现。
- 鼠标样式为 pointer。

无链接：

- 渲染为普通 `article`。
- 显示「案例图集」标签。
- 不显示外链箭头。
- CTA 显示「查看说明」。
- 鼠标样式不做链接误导。

## 08 工作项目卡片如何包装

工作项目没有照搬 PPT 风格，而是重新包装为白色液态玻璃任务档案卡：

- 截图作为 proof image，不做全屏铺满。
- 图片使用 `object-fit: contain`，避免低清图被过度放大。
- 卡片使用低饱和玻璃边线、圆角、柔和阴影。
- 项目数据用左侧强调线突出。
- 项目角色和能力标签放在信息区，不堆岗位职责。

如果截图里有红色箭头，本轮先作为素材证据保留；后续建议替换为更干净的项目封面或单独导出的 proof image。

## 09 移动端如何适配

移动端默认单列：

- 个人作品单列卡片。
- 工作项目单列卡片。
- 项目图保持较大显示，不缩成小缩略图。
- 有链接 / 无链接状态仍显示在封面右上角。
- 文案控制为短句和标签，避免长段堆叠。

桌面端：

- 个人作品 2 列网格。
- 工作项目 2 列大卡。
- 个人作品在前，工作项目在后。

## 10 哪些地方保持不变

本轮保持不变：

- 首页首屏和视频映射。
- Character Archive 角色档案页。
- Career Map 职业地图页。
- Skill Tree 能力树页。
- Contact / Map Guide 页面。
- `src/sections/V3MainMenu.tsx`。
- 角色档案工牌素材。

## 11 Build 结果

已执行：

`npm run build`

构建结果：

通过。

没有 TypeScript 或 Vite 报错。

## 12 当前仍未解决的问题

- 机动都市阿尔法缺少单独项目截图，当前使用同类游戏官号代运营截图占位。
- 大话 2 官号精细化运营缺少专属 proof image，当前复用大话西游项目截图。
- 部分项目截图来自经历素材，后续可重新导出更干净的封面图，减少 PPT 截图感。
- 工作项目卡当前为静态项目档案，没有做点击展开详情。

## 13 下一步建议

建议截图验收：

- Mission Case File 顶部说明区。
- Self-media Works 有链接与无链接卡片状态。
- Brand Project Cases 工作项目区。
- 移动端单列可读性。

如果方向通过，再进入下一页优化。
