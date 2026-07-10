# Patch 1F：Hero Idle Video Restore + Preview Card Scale Pass 执行报告

## 01 本轮目标

本轮只处理首页首屏两个小问题：

- 恢复首页无交互 / idle / 默认启动界面的正确视频素材。
- 适度放大主菜单 hover 后出现的模块预览卡，让它更像 Dylan OS 的系统模块预览，而不是小 tooltip。

本轮不进入 Patch 3，不修改角色档案页、职业地图、任务档案、能力树，也不重做首页布局。

## 02 修改文件

- `src/data/portfolioV3.ts`
- `src/sections/V3MainMenu.tsx`
- `src/index.css`
- `public/assets/hero/hero-boot-final.mp4`

说明：

- `src/data/portfolioV3.ts` 只做视频路径最小修正，因为首页 hero 视频路径集中定义在这里。
- `public/assets/hero/hero-boot-final.mp4` 为本轮复制进项目的正确首页启动视频素材。

## 03 正确 idle 视频是否复制成功

已复制成功。

来源路径：

`/Users/macos/Documents/vibe coding 创作/人物首屏素材/定稿动态素材/启动界面动态素材.mp4`

项目内路径：

`public/assets/hero/hero-boot-final.mp4`

页面引用路径：

`/assets/hero/hero-boot-final.mp4`

## 04 首页 idle 当前实际引用路径

当前 `heroVideos` 配置为：

- `startup`: `/assets/hero/hero-boot-final.mp4`
- `idle`: `/assets/hero/hero-boot-final.mp4`
- `idlePoster`: 空字符串

因此首页刷新、无 hover 状态、鼠标离开菜单后的默认状态，都会回到：

`/assets/hero/hero-boot-final.mp4`

## 05 是否仍保留角色档案页面动画，以及它用于哪里

仍然保留。

`/assets/hero/hero-idle-final.mp4` 不再作为首页 idle 默认视频使用。

它目前保留在 `menuModules[0]` 的 `archive` 模块视频中，用于「角色档案」菜单项 hover preview 场景。

这样可以避免“角色档案页面动画.mp4”误占首页默认启动界面，同时保留它作为角色档案模块预览素材。

## 06 Hover Preview 卡片如何调整尺寸

模块预览卡从“小提示框”调整为更明确的系统模块预览卡：

- 首页中间 preview 列宽从约 `270px - 340px` 提升到约 `400px - 470px`。
- `.v4-brief` 宽度提升到 `460px` 上限。
- preview 卡片 padding 从 `p-4` 提升到 `p-6 / sm:p-7`。
- 卡片圆角从 `30px` 调整为 `34px`。
- 玻璃阴影和背景透明度略微增强，但仍保持 Liquid Glass 轻盈感。
- 主菜单与 preview 卡之间的间距从 `gap-6` 微调为 `gap-5`，让 hover 关联关系更近。

## 07 Title / 描述 / 按钮如何调整

标题：

- 改为中文主标题优先显示，例如「角色档案」。
- 英文 `Character Archive` 降级为小号辅助标签。
- 字号提升到约 `23px - 28px` 区间，增强系统模块入口感。

描述：

- 字号提升到 `14px`。
- 行距提升到 `leading-7`。
- 左侧分隔线透明度降低，避免普通信息框感。

标签 chips：

- padding 增加到 `px-3 py-2`。
- 字号提升到 `12px`。
- 保持低饱和玻璃胶囊，不使用高饱和颜色。

按钮：

- 高度提升到约 `48px`。
- 文案改为中文优先：
  - `进入档案`
  - `打开存档`
  - `进入技能树`
  - `查看成就`
  - `打开指引`
- 不再只显示英文 `ENTER ARCHIVE` 这类入口文案。

## 08 哪些地方保持不变

本轮严格保持以下内容不变：

- 首页主菜单整体尺寸没有继续放大。
- 首页左右构图没有重做。
- 右侧人物清晰度、雾化和背景处理没有重新调整。
- 角色档案页没有修改。
- 工牌展示没有修改。
- Career Map / Mission Case File / Skill Tree 没有修改。
- `src/data/achievements.ts` 没有修改。
- 没有删除任何旧素材文件。

## 09 Build 结果

已执行：

`npm run build`

构建结果：

通过。

构建过程没有 TypeScript 或 Vite 报错。

## 10 当前仍未解决的问题

- 本轮没有用浏览器截图验证刷新首帧是否完全无旧帧残留，需要用户刷新首页实际观察。
- hover preview 卡已经放大，但它与右侧人物脸部的遮挡关系仍需要通过真实截图确认。
- 首页其他交互细节没有继续调整，后续如果要更接近 Apple Vision Pro 空间系统，可以单独做首页微动效和空间层级验收。

## 11 下一步建议

建议下一步先由用户刷新首页并截图验收：

- 首次刷新默认视频是否为启动界面动态素材。
- 鼠标 hover / leave 后是否正确回到启动界面动态素材。
- preview 卡是否足够像系统模块预览。
- preview 卡是否遮挡人物脸部或显得过大。

验收通过后，再继续决定是否进入 Patch 3。
