export type ModuleId = 'archive' | 'load' | 'skills' | 'achievements' | 'map'

export interface MenuModule {
  id: ModuleId
  no: string
  cn: string
  en: string
  command: string
  accent: string
  video: string
  detailImage: string
  detailImagePosition?: string
  headline: string
  summary: string
  tags: string[]
  previewTitle: string
  previewSummary: string
  previewKeywords: string[]
  enterLabel: string
}

export const heroVideos = {
  startup: '/assets/hero/hero-idle-character-archive.mp4',
  idle: '/assets/hero/hero-idle-character-archive.mp4',
  idlePoster: '',
}

export const menuModules: MenuModule[] = [
  {
    id: 'archive',
    no: '01',
    cn: '角色档案',
    en: 'PROFILE',
    command: '读取身份信息',
    accent: '#8fd8ff',
    video: '/assets/hero/hero-preview-boot-interface.mp4',
    detailImage: '/assets/detail/archive.png',
    headline: 'Dylan 是谁？',
    summary: '用最短路径看清身份、城市、当前状态和适合方向。',
    tags: ['身份', '定位', '适合方向'],
    previewTitle: 'PROFILE',
    previewSummary: '了解 Dylan 是谁，以及为什么适合品牌内容、游戏/IP 营销、AI 创意和 Agent 工作流相关机会。',
    previewKeywords: ['Identity', 'Proof', 'Best For'],
    enterLabel: 'ENTER ARCHIVE',
  },
  {
    id: 'load',
    no: '02',
    cn: '职业路线',
    en: 'CAREER ROUTE',
    command: '查看工作经历',
    accent: '#f2c46d',
    video: '/assets/hero/load.mp4',
    detailImage: '/assets/detail/load.png',
    detailImagePosition: 'center top',
    headline: 'Dylan 的职业路径如何升级？',
    summary: '四段经历，一条从平台、游戏、IP 到品牌内容与 AI 工作流的职业路线。',
    tags: ['职业经历', '项目战绩', '能力沉淀'],
    previewTitle: 'CAREER ROUTE',
    previewSummary: '查看职业经历与项目战绩，快速判断 Dylan 的项目经验、数据结果和可迁移能力。',
    previewKeywords: ['Save Slot', 'Career Data', 'Project Result'],
    enterLabel: 'OPEN SAVE',
  },
  {
    id: 'skills',
    no: '03',
    cn: '角色技能树',
    en: 'SKILL TREE',
    command: '展开能力节点',
    accent: '#7cffb2',
    video: '/assets/hero/skill-tree.mp4',
    detailImage: '/assets/detail/skills.png',
    headline: '能力结构是什么？',
    summary: '把品牌营销、内容引擎、AI 创意和 Agent 工作流拆成 4 条可交付能力分支。',
    tags: ['品牌营销', '内容引擎', 'AI / Agent'],
    previewTitle: 'SKILL TREE',
    previewSummary: '查看 AI、内容、营销和 Agent 工作流的能力结构，以及每条能力能交付什么结果。',
    previewKeywords: ['Brand', 'Content', 'Agent'],
    enterLabel: 'ENTER SKILL TREE',
  },
  {
    id: 'achievements',
    no: '04',
    cn: '任务成就',
    en: 'MISSION ARCHIVE',
    command: '浏览作品案例',
    accent: '#8b9cff',
    video: '/assets/hero/achievements.mp4',
    detailImage: '/assets/detail/achievements.png',
    headline: 'Dylan 做过哪些值得查看的内容和项目？',
    summary: '个人内容作品 + 品牌项目案例，一页看清 Dylan 的创意、执行和交付记录。',
    tags: ['Self-media Works', 'Brand Cases', 'Mission File'],
    previewTitle: 'MISSION ARCHIVE',
    previewSummary: '查看个人 AI 作品、游戏内容、品牌项目和可复盘的任务档案。',
    previewKeywords: ['Self-media', 'Brand Case', 'Project Proof'],
    enterLabel: 'ENTER ACHIEVEMENTS',
  },
  {
    id: 'map',
    no: '05',
    cn: '连接终端',
    en: 'CONNECTION',
    command: '联系与关注',
    accent: '#d8a6ff',
    video: '/assets/hero/map-guide.mp4',
    detailImage: '/assets/detail/map.png',
    headline: '下一步，想从哪里连接 Dylan？',
    summary: '通过作品、社媒账号、职位机会、项目合作或直接联系方式，进入 Dylan 的外部连接网络。',
    tags: ['创作者网络', '求职合作', '直接联系'],
    previewTitle: 'CONNECTION',
    previewSummary: '通过创作者网络、求职合作和直接联系方式连接 Dylan。',
    previewKeywords: ['Creator Network', 'Collaboration', 'Contact'],
    enterLabel: 'OPEN TERMINAL',
  },
]

export const profileBasics = [
  { label: '姓名', value: '邓磊 / Dylan' },
  { label: '城市', value: '广州 / 深圳' },
  { label: '身份', value: '品牌营销项目经理 / AI 内容创作者 / Vibe Coding 实践者' },
  { label: '状态', value: '在职看机会' },
  { label: '方向', value: '品牌内容 / 游戏/IP 营销 / AI 创意 / 社媒运营 / Agent 工作流' },
]

export const profileOneLine = '我是 Dylan，一个把品牌营销、内容创意和 AI 工作流结合起来的复合型内容项目经理。'

export const proofStats = [
  { value: '5Y+', label: '互联网 / 游戏 / 品牌内容经验' },
  { value: '30+', label: '游戏与 IP 项目参与经验' },
  { value: '2亿+', label: '代表项目累计曝光' },
  { value: '300万+', label: '个人自媒体作品累计播放 / 曝光' },
  { value: 'AI', label: 'Agent / 图像 / 视频 / Vibe Coding 持续实践中' },
]

export const bestFor = [
  '品牌内容策划',
  '游戏/IP 整合营销',
  '社媒内容运营',
  'AI 创意内容',
  'AIGC 工作流搭建',
  'Vibe Coding 内容案例',
]

export const saveSlots = [
  {
    slot: 'SAVE 04',
    mission: '当前任务 / Current Mission',
    org: '广州通食界营销服务有限公司',
    role: 'AM / 项目经理',
    period: '2025.08 - 至今',
    taskType: '官方自媒体代运营 / 品牌内容项目 / AI 品牌内容探索',
    bullets: [
      '吉迎新年话题曝光 6746 万+',
      '《吉迎新年》微电影播放 5780 万+',
      '参与小红书、抖音、B站、视频号、微博、头条等平台内容运营',
      '参与 AI 视频、AI 短片、品牌内容脚本与视觉创意探索',
    ],
    upgrades: ['客户需求拆解', '内容排期', '审核推进', '供应商协同', '数据复盘', 'AI 内容提效'],
  },
  {
    slot: 'SAVE 03',
    mission: 'IP 战役 / Campaign Mission',
    org: '御宅文化',
    role: 'PM / 公关媒介市场',
    period: '2023.04 - 2025.06',
    taskType: '游戏与 IP 整合营销 / KOL 内容 / 线下活动 / 官方内容矩阵',
    bullets: [
      '参与 30+ 游戏/IP 项目落地',
      '《大话西游2》累计 2 亿+ 曝光',
      '100+ 爆款视频，官号粉丝增长 15 万+',
      '周年项目话题阅读破 1.2 亿',
    ],
    upgrades: ['项目统筹', 'IP 内容包装', 'KOL 协同', '活动执行', '复盘沉淀'],
  },
  {
    slot: 'SAVE 02',
    mission: '素材迭代 / Ad Creative Mission',
    org: '9377 游戏',
    role: '广告创意策划',
    period: '2022.08 - 2023.03',
    taskType: '游戏广告创意 / 短视频脚本 / 投放素材迭代',
    bullets: [
      '根据产品卖点和渠道反馈产出广告脚本、拍摄方案和剪辑方向',
      '运营官方抖音号并协同投放优化',
      '沉淀“卖点 - 脚本 - 拍摄 - 投放 - 迭代”的素材流程',
      '官方抖音号涨粉 1 万+',
    ],
    upgrades: ['游戏卖点提炼', '短视频脚本', '素材测试', '投放反馈', '内容迭代'],
  },
  {
    slot: 'SAVE 01',
    mission: '平台任务 / Platform Mission',
    org: '腾讯 · 微信',
    role: '市场部品牌营销外包岗',
    period: '2020.10 - 2022.07',
    taskType: '视频号品牌整合营销 / 直播专题 / 创作者运营',
    bullets: [
      '参与视频号品牌整合营销和直播专题项目',
      '协助传播方案、活动推进、投放计划和数据报告',
      '名嘴迎新年总播放量 3000 万+',
      '播客新年说总播放量 150 万+',
    ],
    upgrades: ['平台生态理解', '品牌传播', '活动推进', '数据报告', '创作者运营'],
  },
]

export const skillBranches = [
  {
    no: '01',
    title: 'Brand Quest',
    cn: '品牌营销 / 整合传播 / 项目统筹',
    level: 'A',
    desc: '能把客户目标拆解为传播主题、内容节奏、资源协同和复盘结果。',
    tools: ['Campaign Brief', 'Project Timeline', 'KOL / Vendor', 'Data Review'],
    deliverables: ['传播方案', '内容排期', '项目推进表', '复盘报告'],
  },
  {
    no: '02',
    title: 'Content Engine',
    cn: '短视频策划 / 社媒矩阵 / 游戏内容 / 爆款拆解',
    level: 'A+',
    desc: '能根据不同平台语境，把同一主题拆成视频、图文、长文、教程和复盘内容。',
    tools: ['抖音', '小红书', 'B站', '公众号'],
    deliverables: ['短视频脚本', '图文笔记', '教程拆解', '栏目规划'],
  },
  {
    no: '03',
    title: 'AI Creative System',
    cn: 'AI 图像 / AI 视频 / 视觉设定 / 分镜脚本',
    level: 'S',
    desc: '能用 AI 工具完成角色设定、视觉风格探索、视频创意和内容素材试错。',
    tools: ['GPT Image', 'Midjourney', '即梦', 'Kling'],
    deliverables: ['角色设定', '视觉提示词', '视频分镜', '封面素材'],
  },
  {
    no: '04',
    title: 'Agent Workflow',
    cn: 'Codex / Claude Code / OpenClaw / Vibe Coding',
    level: 'S',
    desc: '能用 Agent 工具搭建网页、整理资料、生成文档、拆解流程，并沉淀为可展示案例。',
    tools: ['Codex', 'Claude Code', 'OpenClaw', 'Vibe Coding'],
    deliverables: ['网页原型', '资料系统', '流程文档', '自媒体案例'],
  },
]

export const missionReplayStages = [
  {
    no: '01',
    key: 'concept',
    en: 'Concept',
    title: '概念设定',
    desc: '先确定网站要同时服务求职、合作、作品展示和个人品牌沉淀，再把它收敛为次时代角色系统。',
    tools: ['项目需求', '页面叙事', 'Design Bible'],
    output: '信息架构 / 五个一级入口 / 个人品牌 OS 定位',
    result: '从“游戏皮肤简历”转向可持续更新的个人品牌系统。',
  },
  {
    no: '02',
    key: 'visual',
    en: 'Visual',
    title: '视觉资产生成',
    desc: '生成并筛选人物主视觉、身份工牌、动态背景和案例素材，统一到白色空间与液态玻璃系统。',
    tools: ['GPT Image', '人物主视觉', '工牌资产', '视频素材'],
    output: 'Hero 视频 / 身份工牌 / 页面视觉资产',
    result: '建立 Apple Vision Pro × Detroit Become Human 的统一视觉基底。',
  },
  {
    no: '03',
    key: 'architecture',
    en: 'Architecture',
    title: '项目判断与任务拆解',
    desc: '由 Claude Code 负责需求对齐、架构判断、任务拆解、上下文管理与全局推进策略。',
    tools: ['Claude Code', '上下文管理', '任务拆解', '架构判断'],
    output: 'Patch 边界 / 页面架构 / 执行顺序',
    result: '把复杂的持续迭代拆成边界清晰、可验证的执行任务。',
  },
  {
    no: '04',
    key: 'build',
    en: 'Build',
    title: 'Codex 工程执行',
    desc: '由 Codex 根据任务边界完成 React / TypeScript 组件修改、素材接入、响应式实现与构建验证。',
    tools: ['Codex', 'React', 'TypeScript', 'Framer Motion'],
    output: '页面组件 / 素材接入 / 响应式交互',
    result: '将设计判断转化为可运行、可继续维护的网站系统。',
  },
  {
    no: '05',
    key: 'iterate-publish',
    en: 'Iterate & Publish',
    title: '迭代、验证与内容复用',
    desc: '通过截图反馈与 Patch 验证持续校正页面，并把过程沉淀为可复盘、可传播的内容资产。',
    tools: ['页面截图', 'Patch Report', 'Build 验证', '飞书知识库'],
    output: '浏览器验收 / 执行报告 / 自媒体内容',
    result: '让一次网页制作持续转化为作品、方法论和个人品牌资产。',
  },
]
