# Claude Code 推荐 Skill / 插件 / MCP

这份清单是给 Claude Code 的工具建议。原则是：先把核心网站做出来，再用工具增强设计准确度、视觉验收和素材处理。不要一开始装一堆插件把项目复杂化。

## 第一优先级

### 1. Figma MCP / Figma Dev Mode

推荐程度：强烈推荐，但适合在“有 Figma 设计稿或要把网页视觉沉淀成设计稿”时使用。

用途：

- 把参考图和网站结构先整理成 Figma moodboard / wireframe / high-fidelity mockup。
- 让 Claude Code 根据 Figma 里的图层、间距、颜色、字体和组件信息写代码。
- 后续如果网页首版跑出来了，也可以反向整理成 Figma 设计稿，方便继续调视觉。

适合本项目的用法：

- 先做一个 Figma 文件，包含：
  - Hero Persona Switcher 首屏。
  - 5 个 Dylan persona 的角色档案卡。
  - Works Gallery 作品卡。
  - Experience Matrix 能力矩阵。
- 再让 Claude Code 读取 Figma 设计上下文，按设计稿实现。

给 Claude Code 的提示：

> 如果我提供 Figma 链接或开启 Figma MCP，请优先读取当前选中 frame 的 design context，再实现页面。不要只凭截图猜布局。实现后要尽量匹配 Figma 的间距、字体层级、颜色、玻璃质感和响应式结构。

注意：

- Figma MCP 更适合“从明确设计稿到代码”。
- 如果还没有设计稿，可以先不用 Figma，让 Claude Code 先做可交互原型。

### 2. Browser / Playwright 自动验收

推荐程度：强烈推荐。

用途：

- 自动打开本地网页。
- 截图检查首屏是否真的像“多面 Dylan 人设切换界面”。
- 检查移动端、桌面端有没有文字溢出、元素重叠、卡片过透明、图片变形。

给 Claude Code 的提示：

> 完成页面后，请用浏览器自动打开本地预览，分别检查桌面端和移动端截图。重点确认：首屏中心人物是否突出，persona 切换是否顺滑，文字是否清晰，玻璃卡片是否高级，移动端是否没有溢出。

### 3. Git / GitHub

推荐程度：推荐。

用途：

- 每完成一个阶段提交一次版本。
- 方便回退和对比设计迭代。
- 后续可部署到 Vercel / Netlify。

建议阶段：

- `v0-project-init`
- `v1-persona-switcher`
- `v2-persona-archive`
- `v3-works-gallery`
- `v4-polish-and-responsive`

## 第二优先级

### 4. Image / Asset Processing

推荐程度：推荐。

用途：

- 批量压缩图片。
- 生成 WebP / AVIF。
- 为作品视频生成封面图。
- 把素材复制到 `assets/selected-works/` 并改成规范文件名。

适合本项目的任务：

- 从 `/Users/macos/Documents/Dylan的图视频创作` 里抽样挑素材。
- 每类作品先挑 3-5 个代表素材，不要一次性处理全部。
- 统一输出到项目目录里。

### 5. Animation / Motion Skill

推荐程度：推荐。

用途：

- 设计 Framer Motion / GSAP 的动效节奏。
- 优化 persona 切换、滚动浮现、hover tilt、背景微动。

给 Claude Code 的提示：

> 动效请先用 Framer Motion 实现，保持克制和顺滑。只有当滚动编排确实复杂时再考虑 GSAP。不要为了炫技加入过多动画。

### 6. Three.js / WebGL

推荐程度：谨慎推荐。

用途：

- 做轻量背景粒子、流体光感、空间感。

限制：

- 首版不要上复杂 3D 人物模型。
- 不要让 WebGL 成为主要工程负担。
- 如果 Three.js 影响性能，就用 CSS、图片层和 Framer Motion 模拟空间感。

## 可选工具

### 7. Canva

适合：

- 快速做临时作品封面。
- 生成社媒风格展示图。
- 做个人主页发布宣传图。

不适合：

- 不建议用 Canva 决定网站主视觉系统。

### 8. Notion / Feishu / Docs

适合：

- 整理作品清单。
- 写 persona 文案。
- 记录后续网站版本规划。

当前项目不必强依赖。

## 不建议首版就使用

- 复杂 CMS：首版内容量不大，先用本地 `src/data/*.ts` 管理。
- 重型 3D 角色方案：成本高，容易拖慢。
- 过多 UI 组件库：会削弱网站个性，Tailwind + 自定义组件更适合。
- 纯模板站生成器：容易把“多面 Dylan”的核心概念做没。

## 推荐给 Claude Code 的实际执行顺序

1. 不接 Figma，先在代码里完成 `HeroPersonaSwitcher` 的交互原型。
2. 用浏览器截图检查首屏概念是否成立。
3. 如果首屏方向对，再补 `PersonaArchive`、`WorksGallery`、`ExperienceMatrix`。
4. 这时如果需要更精细视觉，再进入 Figma 做高保真设计稿。
5. 开启 Figma MCP，让 Claude Code 按设计稿精修。
6. 最后用 Browser / Playwright 做桌面端和移动端验收。

## 一句话建议

本项目的工具优先级是：

> Browser 验收 > Figma 精修 > Git 版本管理 > 素材处理 > 动效优化 > 轻量 WebGL

