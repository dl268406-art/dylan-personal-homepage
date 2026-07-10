# Patch 1G：Hero Video Mapping Correction + Vertical Preview Card Pass 执行报告

## 01 本轮目标

本轮只修复首页首屏两个问题：

- 修正 Patch 1F 后反掉的视频素材映射关系。
- 将 hover preview 卡从横向宽卡改成更窄、更高的竖向模块预览卡，避免遮挡右侧人物脸部。

本轮不修改角色档案页、不修改工牌、不进入 Career Map / Mission Case File / Skill Tree，也不进入 Patch 3。

## 02 修改文件

- `src/data/portfolioV3.ts`
- `src/sections/V3MainMenu.tsx`
- `src/index.css`
- `public/assets/hero/hero-idle-character-archive.mp4`
- `public/assets/hero/hero-preview-boot-interface.mp4`

## 03 Idle 默认视频当前实际引用路径

当前首页无交互 / idle / 默认状态视频为：

`/assets/hero/hero-idle-character-archive.mp4`

对应源文件：

`/Users/macos/Documents/vibe coding 创作/人物首屏素材/定稿动态素材/角色档案页面动画.mp4`

当前配置：

- `heroVideos.startup`: `/assets/hero/hero-idle-character-archive.mp4`
- `heroVideos.idle`: `/assets/hero/hero-idle-character-archive.mp4`
- `heroVideos.idlePoster`: 空字符串

因此首页首次刷新、无 hover 状态、鼠标离开菜单后都会回到角色档案页面动画素材。

## 04 角色档案 Hover Preview 当前实际引用路径

当前「角色档案」菜单 hover preview 视频为：

`/assets/hero/hero-preview-boot-interface.mp4`

对应源文件：

`/Users/macos/Documents/vibe coding 创作/人物首屏素材/定稿动态素材/启动界面动态素材.mp4`

当前配置：

- `menuModules[0].video`: `/assets/hero/hero-preview-boot-interface.mp4`

只有 hover 到「角色档案」菜单项时，才会切换到启动界面动态素材。

## 05 是否修正上一轮视频映射错误

已修正。

Patch 1F 后的问题是：

- 首页 idle 错误使用了启动界面动态素材。
- 角色档案 hover 错误使用了角色档案页面动画。

Patch 1G 已改为：

- 首页 idle 使用角色档案页面动画。
- 角色档案 hover preview 使用启动界面动态素材。

旧文件 `hero-boot-final.mp4` 和 `hero-idle-final.mp4` 未删除，但不再作为当前首页 idle 的引用路径。

## 06 Preview 卡片宽度 / 高度如何调整

已从横向宽卡改为竖向模块卡：

- 首页中间 preview 列宽从 Patch 1F 的约 `400px - 470px` 收回到约 `340px - 390px`。
- `.v4-brief` 宽度从 `460px` 收回为 `min(380px, calc(100vw - 48px))`。
- `.v4-brief` 最大宽度控制为 `390px`。
- 新增 `min-height: clamp(360px, 44vh, 420px)`，让卡片通过竖向空间承载信息。
- preview 区和主菜单间距从 `gap-5` 微调为 `gap-4`，让卡片更靠近主菜单而不是向人物方向扩张。
- preview 卡位置略微上移，避免压到底部状态区域。

## 07 Preview 内部信息如何重新排布

保留 Patch 1F 的中文优先结构，并针对竖向卡片做了排列调整：

- 顶部保留 `01 / Character Archive` 作为小号辅助信息。
- 主标题继续使用中文，如「角色档案」。
- 英文 `Character Archive` 保持为小号辅助标签。
- 描述区行距舒展，适配 2-3 行阅读。
- 标签区保留玻璃 chip，可自动换行。
- 按钮使用 `mt-auto` 下沉到卡片靠下位置，形成更稳定的竖向模块卡结构。
- 底部状态小字保留，但弱化为辅助状态信息。

## 08 是否避免遮挡人物脸部

已从代码层面降低遮挡风险：

- preview 卡横向宽度明显收回。
- 中间 preview 列不再向右扩展到 430px - 470px。
- 卡片更靠近主菜单，减少向人物脸部区域侵入。

但是否完全不遮挡人物脸部，需要通过实际首页截图确认，因为最终效果受浏览器窗口比例、视频画面构图和人物位置影响。

## 09 Build 结果

已执行：

`npm run build`

构建结果：

通过。

没有 TypeScript 或 Vite 报错。

## 10 当前仍未解决的问题

- 需要用户刷新首页确认 idle 第一帧是否为角色档案页面动画素材。
- 需要用户 hover「角色档案」确认是否切换到启动界面动态素材。
- preview 卡是否完全避开人物脸部，需要以实际截图为准。
- 本轮没有修改右侧人物清晰度、首页主菜单比例或后续页面。

## 11 下一步建议

建议先做首页截图验收：

- 刷新首页无交互状态。
- hover「角色档案」状态。
- 鼠标离开菜单后的回落状态。

确认视频映射和 preview 卡遮挡问题解决后，再决定是否进入 Patch 3。
