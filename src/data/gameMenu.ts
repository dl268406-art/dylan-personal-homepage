import type { PersonaId } from './personas'

export type GameMenuId =
  | 'new-game'
  | 'character'
  | 'save'
  | 'skill-tree'
  | 'achievements'
  | 'map'
  | 'settings'
  | 'credits'

export interface HudMetric {
  label: string
  value: string
}

export interface GameMenuScene {
  id: GameMenuId
  no: string
  cn: string
  en: string
  command: string
  href: string
  personaId: PersonaId
  accent: string
  title: string
  subtitle: string
  body: string
  status: string
  systemLine: string
  cta: string
  metrics: HudMetric[]
  tags: string[]
}

export const gameMenuScenes: GameMenuScene[] = [
  {
    id: 'new-game',
    no: '00',
    cn: 'New Game',
    en: 'START',
    command: '启动个人主页',
    href: '#works',
    personaId: 'cyber',
    accent: '#7C9BFF',
    title: 'Dylan: New Game',
    subtitle: '把自己做成一个可交互的个人主页',
    body:
      '这不是普通简历首页，而是一段用 AI 视觉、Agent 工作流和个人审美搭出来的可玩式入口。先进入世界，再理解我能为公司、客户和内容项目带来什么。',
    status: 'SYSTEM BOOT READY',
    systemLine: '2.5D layered menu / AI creator portfolio / v2 rebuild',
    cta: '查看任务成就',
    metrics: [
      { label: '定位', value: 'AI Creator' },
      { label: '模式', value: 'Portfolio RPG' },
      { label: '目标', value: '求职 / 合作 / 自媒体' },
    ],
    tags: ['AI 视觉', '游戏化简历', 'Agent 工作流'],
  },
  {
    id: 'character',
    no: '01',
    cn: '人物面板',
    en: 'CHARACTER',
    command: '查看主角档案',
    href: '#character',
    personaId: 'real',
    accent: '#D8B98A',
    title: '主角档案',
    subtitle: 'Dylan Deng / 邓磊',
    body:
      '5 年互联网、游戏、品牌营销与内容运营经验。现在的主线任务，是把品牌营销、AI 视觉创作和 Agent 工作流整合成一个可持续输出的个人 IP。',
    status: 'MAIN BODY ONLINE',
    systemLine: 'Guangzhou / Shenzhen / brand x IP x social x AI',
    cta: '打开人物面板',
    metrics: [
      { label: '经验', value: '5 年' },
      { label: '项目', value: '30+' },
      { label: '曝光', value: '2 亿+' },
    ],
    tags: ['品牌营销', '内容运营', '个人 IP'],
  },
  {
    id: 'save',
    no: '02',
    cn: '读取存档',
    en: 'LOAD DATA',
    command: '回看经历记录',
    href: '#load',
    personaId: 'brand',
    accent: '#FF6A3D',
    title: '职业存档',
    subtitle: '从平台内容到品牌项目的供能矩阵',
    body:
      '经历不是线性时间轴，而是能力来源：平台内容生态、游戏广告创意、IP 项目整合、品牌新媒体运营，共同构成现在的 Dylan。',
    status: 'SAVE FILES FOUND',
    systemLine: 'Tencent / games / IP campaign / brand social media',
    cta: '读取存档',
    metrics: [
      { label: '履历', value: '4 段核心' },
      { label: '关键词', value: '营销 / IP / 内容' },
      { label: '用途', value: '求职理解' },
    ],
    tags: ['工作经历', '项目经历', '能力来源'],
  },
  {
    id: 'skill-tree',
    no: '03',
    cn: '人物技能树',
    en: 'SKILL TREE',
    command: '展开能力节点',
    href: '#skills',
    personaId: 'code',
    accent: '#5EE08A',
    title: '技能树',
    subtitle: 'Brand x AI Visual x Agent x Content',
    body:
      '核心不是“会用工具”，而是能把工具连接成工作流：选题、脚本、提示词、视觉、视频、发布、复盘，让一个人的产能接近小团队。',
    status: 'NODE MAP ACTIVE',
    systemLine: 'Codex / Claude Code / Midjourney / Runway / Kling / RED / Douyin',
    cta: '查看技能树',
    metrics: [
      { label: 'AI 工具', value: '多模型' },
      { label: '流程', value: '端到端' },
      { label: '产能', value: 'Agent 增幅' },
    ],
    tags: ['vibe coding', '自动化', '内容系统'],
  },
  {
    id: 'achievements',
    no: '04',
    cn: '任务成就',
    en: 'QUESTS',
    command: '打开作品库',
    href: '#works',
    personaId: 'ai',
    accent: '#5FE3C7',
    title: '任务成就',
    subtitle: 'AI 图片、AI 视频、教程拆解、游戏主角计划',
    body:
      '这里展示的是可被看见的结果：把自己做进 3A 游戏世界、冲破社媒屏幕、AI 创意短片、教程图文，以及即将补齐的 Agent 工作流实录。',
    status: 'ACHIEVEMENTS UNLOCKED',
    systemLine: '56 images / 4 videos / workflow placeholders ready',
    cta: '进入作品库',
    metrics: [
      { label: '图片', value: '56' },
      { label: '视频', value: '4' },
      { label: '系列', value: '6+' },
    ],
    tags: ['AI 视频', 'AI 生图', '教程图文'],
  },
  {
    id: 'map',
    no: '05',
    cn: '打开地图',
    en: 'WORLD MAP',
    command: '查看全站路线',
    href: '#credits',
    personaId: 'cyber',
    accent: '#9E7BFF',
    title: '世界地图',
    subtitle: '从主菜单进入每一个能力区域',
    body:
      '全站被设计成一个小型游戏世界：人物面板负责认识我，读取存档解释经历，技能树说明能力，任务成就展示作品，制作人员告诉你这个网站如何被做出来。',
    status: 'NAVIGATION SYNCED',
    systemLine: 'hero / profile / archive / skills / works / credits',
    cta: '跳到制作人员',
    metrics: [
      { label: '章节', value: '6' },
      { label: '导航', value: '主菜单' },
      { label: '移动端', value: '底部菜单' },
    ],
    tags: ['全站导航', '信息结构', '游戏世界'],
  },
  {
    id: 'settings',
    no: '06',
    cn: '设置',
    en: 'SETTINGS',
    command: '调整体验参数',
    href: '#credits',
    personaId: 'code',
    accent: '#8AF5FF',
    title: '系统设置',
    subtitle: '动效、性能、语言和联系方式',
    body:
      '动效需要高级，但不能喧宾夺主。首版以轻量 2.5D、鼠标视差、HUD 反馈和作品悬停为主；后续可接入你手动生成的人物待机视频作为增强素材。',
    status: 'PERFORMANCE MODE BALANCED',
    systemLine: 'motion safe / static fallback / video slot reserved',
    cta: '查看联系方式',
    metrics: [
      { label: '动效', value: '可关闭' },
      { label: '性能', value: '优先' },
      { label: '素材', value: '可替换' },
    ],
    tags: ['性能模式', '动效开关', '素材插槽'],
  },
  {
    id: 'credits',
    no: '07',
    cn: '制作人员',
    en: 'CREDITS',
    command: '联系 Dylan',
    href: '#credits',
    personaId: 'real',
    accent: '#F2D7A5',
    title: '制作人员',
    subtitle: 'Dylan / 邓磊 / vibe coding + Agent workflow',
    body:
      '这个网站本身就是作品：从定位、素材、提示词、设计判断到代码落地，由 Dylan 和 AI Agent 协作完成。适合用于求职、合作沟通和自媒体内容展示。',
    status: 'CREDIT ROLL READY',
    systemLine: 'built with Codex / Claude Code legacy / AI visual workflow',
    cta: '联系 Dylan',
    metrics: [
      { label: '作者', value: 'Dylan' },
      { label: '工作流', value: 'Agent' },
      { label: '用途', value: '合作入口' },
    ],
    tags: ['个人主页', '求职作品', '联系方式'],
  },
]

export const defaultGameMenuId: GameMenuId = 'new-game'

export function getGameMenuScene(id: GameMenuId) {
  return gameMenuScenes.find((scene) => scene.id === id) ?? gameMenuScenes[0]
}
