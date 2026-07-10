# Patch 1E：Hero Asset Residual Audit & Fix 执行报告

## 01 本轮目标

Patch 1E 的目标是排查并修复首页刷新时短暂闪出旧首屏素材的问题。

本轮只处理首页 hero 视频 / poster / fallback / hover preview / 初始 idle 状态的素材引用和加载闪屏问题。

不做：

- 不修改首页布局。
- 不修改 Character Archive。
- 不进入 Patch 3。
- 不修改 Career Map / Mission Case File / Skill Tree。
- 不删除不确定用途的旧素材文件。

## 02 修改文件

本轮修改文件：

- `src/data/portfolioV3.ts`
- `src/sections/V3MainMenu.tsx`
- `src/index.css`

本轮新增素材文件：

- `public/assets/hero/hero-idle-final.mp4`

本轮新增报告文件：

- `docs/patch-reports/PATCH_1E_HERO_ASSET_RESIDUAL_FIX_REPORT.md`

未修改文件：

- `src/sections/SystemPanels.tsx`
- `src/data/achievements.ts`
- 角色档案页未修改。
- 后续页面未修改。

## 03 搜索到的旧素材引用

排查范围包含：

- `.mp4`
- `hero`
- `idle`
- `archive`
- `video`
- `poster`
- `background`

重点文件：

- `src/sections/V3MainMenu.tsx`
- `src/data/portfolioV3.ts`
- `src/index.css`
- `public/assets/hero/`

发现的关键旧引用：

- `heroVideos.startup` 原本指向 `/assets/hero/archive.mp4`
- `heroVideos.idle` 原本指向 `/assets/hero/idle.mp4`
- `heroVideos.idlePoster` 原本指向 `/assets/hero/idle-poster.png`
- `menuModules[0].video` 原本指向 `/assets/hero/startup.mp4`

这些路径可能导致：

- 首页初始 idle 状态先显示旧视频。
- 角色档案菜单 hover 时切回旧视频。
- video poster 在视频加载前显示旧图。

## 04 最终 idle 素材是否复制成功

最终源文件：

```text
/Users/macos/Documents/vibe coding 创作/人物首屏素材/定稿动态素材/角色档案页面动画.mp4
```

复制到：

```text
public/assets/hero/hero-idle-final.mp4
```

复制结果：

- 已复制成功。
- 使用新文件名，避免沿用旧文件名造成浏览器缓存旧帧。

## 05 首页当前实际引用的 idle 视频路径

当前首页 idle 视频路径：

```text
/assets/hero/hero-idle-final.mp4
```

已更新：

- `heroVideos.startup`
- `heroVideos.idle`
- `menuModules[0].video`

当前无 hover / 初始 idle 状态使用：

```ts
const src = module?.video ?? heroVideos.idle
```

因此：

- 刷新页面默认 src 是最终素材。
- 鼠标离开菜单后回到最终素材。
- 角色档案 hover 也使用最终素材。

## 06 Poster / Fallback 是否存在旧素材

旧 poster：

```text
/assets/hero/idle-poster.png
```

处理方式：

- `heroVideos.idlePoster` 置为空字符串。
- `V3MainMenu` 中 poster 逻辑改为只有存在有效 poster 时才传入。

当前实际效果：

- 首页 idle video 不再使用旧 poster。
- 如果视频未加载完成，页面显示浅色 hero 背景和渐变 fallback。

新增 fallback：

- `.hero-media-stage` 增加浅色渐变背景。
- 避免视频加载前出现空白或旧素材。

## 07 如何避免刷新时显示旧帧

在 `VideoStage` 中新增加载状态：

- `readySrc`
- `useEffect` 在 src 改变时重置为 `null`
- `onLoadedData` 设置当前 src ready
- `onCanPlay` 设置当前 src ready

视频显现逻辑：

- 初始 opacity 为 0。
- 只有当前视频加载完成后才 opacity 为 1。
- 切换视频时不会直接显示未加载完成的视频帧。

目的：

- 避免刷新时先显示旧 poster。
- 避免浏览器在 video 挂载瞬间露出旧帧。
- 使用浅色背景作为安全 fallback。

## 08 Hover Preview 逻辑是否修复

当前 hover preview 逻辑保持原结构：

- hover 菜单时使用对应 module 的 video。
- 无 hover 时回到 `heroVideos.idle`。

已修复关键点：

- 无 hover / 初始状态不再使用 `/assets/hero/archive.mp4`。
- 角色档案模块 hover 不再使用 `/assets/hero/startup.mp4`。
- 鼠标离开后回到 `/assets/hero/hero-idle-final.mp4`。

未删除：

- `public/assets/hero/archive.mp4`
- `public/assets/hero/startup.mp4`
- `public/assets/hero/idle.mp4`
- `public/assets/hero/idle-poster.png`

原因：

- 本轮要求不删除不确定用途的素材文件。
- 只修复当前首页实际引用链。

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

仍需刷新验收的问题：

- 浏览器强缓存下是否仍会短暂显示旧素材。
- hover 其他菜单后再离开，是否平滑回到最终 idle 视频。
- 首次冷启动视频加载时，浅色 fallback 是否足够自然。

未处理的问题：

- 其他菜单 hover 视频仍使用各自已有素材，例如 load / skill-tree / achievements / map-guide。
- 旧素材文件未删除。
- 未生成 final poster，因为本轮选择移除旧 poster，使用浅色背景 fallback。

## 11 下一步建议

建议用户刷新首页验收：

- 强制刷新一次。
- 普通刷新一次。
- 鼠标 hover 菜单再移开。
- 观察是否还会闪出旧素材画面。

如果仍出现旧帧：

- 优先清理浏览器缓存或使用新 dev server 端口验证。
- 再检查是否有浏览器层缓存旧 video。
- 必要时可为 `hero-idle-final.mp4` 增加版本化文件名。

当前不建议进入 Patch 3 前继续做其他页面。
