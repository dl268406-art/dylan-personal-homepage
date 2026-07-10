# Dylan 个人主页 OS

邓磊 Dylan 的个人品牌官网、互动简历与作品档案系统。

网站以白色空间、Liquid Glass 和未来个人身份系统为视觉方向，将个人介绍、职业经历、能力结构、作品案例、Vibe Coding 工作流与联系入口整合为一个可持续更新的 Personal Brand OS。

## 页面模块

- `PROFILE / 角色档案`：个人身份、方向与关键数据
- `CAREER ROUTE / 职业路线`：腾讯、9377、御宅文化与品牌项目经历
- `SKILL TREE / 角色技能树`：品牌、内容、创意生产与 Agent 工作流
- `MISSION ARCHIVE / 任务成就`：个人作品与工作项目案例
- `CONNECTION / 连接终端`：社媒、简历与合作入口

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

构建产物位于 `dist/`。

## 部署

项目可直接部署至 Vercel：

- Framework Preset：Vite
- Build Command：`npm run build`
- Output Directory：`dist`

## 目录说明

- `src/`：页面、组件、数据与样式
- `public/`：线上运行所需图片、视频和图标
- `docs/`：设计审计、阶段规范与 Patch 执行报告

本仓库只保存可运行网站与必要项目文档。大体积原始创作素材、测试缓存、临时截图和本机构建产物不会上传。
