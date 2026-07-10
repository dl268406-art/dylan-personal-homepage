import { personaImage } from '../lib/assets'

export type PersonaId = 'real' | 'ai' | 'code' | 'brand' | 'cyber'

export interface Capability {
  title: string
  desc: string
}

export interface Persona {
  id: PersonaId
  /** 01..05 — shown as the archive index */
  no: string
  /** short EN handle used in the switcher */
  name: string
  /** full english title */
  nameEn: string
  /** 中文形态名 */
  nameCn: string
  /** one-line role / tagline under the name */
  role: string
  /** 游戏职业名 — shown in the character-select stage */
  gameTitle: string
  /** english class name */
  gameTitleEn: string
  /** flavour level shown on the HUD */
  level: string
  /** in-character one-liner / battle cry */
  quote: string
  /** 2–4 capability keywords driving the chips */
  keywords: string[]
  /** short intro paragraph for hero + archive */
  intro: string
  /** capability bullets for the archive card */
  capabilities: Capability[]
  /** optional headline stats */
  stats?: { value: string; label: string }[]
  /** optional tool/stack chips */
  stack?: string[]
  /** resolved image url (undefined → gradient placeholder) */
  image?: string
  /** image filename expected in /assets/personas */
  imageFile: string
  /** persona accent + ambient color tokens */
  accent: string
  accentSoft: string
  glow: string
  tint: string
}

const base: Persona[] = [
  {
    id: 'real',
    no: '01',
    name: 'Real Dylan',
    nameEn: 'The Real Me',
    nameCn: '真实的我',
    role: 'Brand Marketing × IP Content × Social Media × AI Creative',
    gameTitle: '主理人 · 本体',
    gameTitleEn: 'The Creator',
    level: 'LV.MAX',
    quote: '一个把营销直觉和 AI 创作长在一起的人。',
    keywords: ['真实身份', '品牌营销', '内容运营', '创作者'],
    intro:
      'Dylan Deng / 邓磊。常驻广州·深圳。5 年互联网、游戏、品牌营销与内容运营经验，一个把营销直觉与 AI 创作能力长在一起的个人创作者。',
    capabilities: [
      { title: '品牌与内容策略', desc: '从洞察到落地，把品牌表达翻译成可被看见的内容。' },
      { title: '跨平台内容运营', desc: '微信 / 抖音 / 小红书 / B 站 的内容节奏与增长。' },
      { title: '创作者个人 IP', desc: '以真人出镜为核心，沉淀可持续的个人内容资产。' },
    ],
    stats: [
      { value: '5 年', label: '内容 / 营销经验' },
      { value: '30+', label: '落地项目' },
      { value: '多平台', label: '内容运营矩阵' },
    ],
    imageFile: 'real-dylan.png',
    accent: '#D8B98A',
    accentSoft: 'rgba(216,185,138,0.16)',
    glow: 'rgba(216,185,138,0.22)',
    tint: 'rgba(216,185,138,0.05)',
  },
  {
    id: 'ai',
    no: '02',
    name: 'AI Creator',
    nameEn: 'AI Visual Creator',
    nameCn: 'AI 视觉创作者的我',
    role: '本人出镜 × 热门 IP × 情绪价值',
    gameTitle: 'AI 视觉术士',
    gameTitleEn: 'Visual Sorcerer',
    level: 'LV.92',
    quote: '把好看的 AI 结果，变成可复刻的内容资产。',
    keywords: ['AI 生图', 'AI 视频', '自媒体', '视觉实验'],
    intro:
      '把本人出镜、热门 IP 与情绪价值结合，用 AI 生图与 AI 视频做视觉实验，再把好看的结果变成可复刻的内容资产。',
    capabilities: [
      { title: 'AI 生图工作流', desc: '人物一致性、风格控制、可复用的提示词与流程。' },
      { title: 'AI 视频与短片', desc: '从分镜到成片，情绪向的 AI 视觉短片。' },
      { title: '作品拆解教程', desc: '把方法讲清楚，让结果可被学习、可被复制。' },
    ],
    stats: [
      { value: '100+', label: '爆款视觉内容' },
      { value: '图 / 视频', label: '双线创作' },
      { value: '可复刻', label: '内容资产化' },
    ],
    stack: ['Midjourney', 'Flux', 'Runway', 'Kling', 'Nano Banana'],
    imageFile: 'ai-creator-dylan.png',
    accent: '#5FE3C7',
    accentSoft: 'rgba(95,227,199,0.16)',
    glow: 'rgba(95,227,199,0.22)',
    tint: 'rgba(95,227,199,0.05)',
  },
  {
    id: 'code',
    no: '03',
    name: 'Code Agent',
    nameEn: 'Code & Agent',
    nameCn: '电子代码与 Agent 的我',
    role: 'Agent 帮我做自媒体',
    gameTitle: 'Agent 指挥官',
    gameTitleEn: 'Agent Commander',
    level: 'LV.88',
    quote: '把一个人的产能，放大成一个团队。',
    keywords: ['Claude Code', 'Codex', 'Agent 工作流', '自动化系统'],
    intro:
      '让 Agent 帮我做自媒体：选题、脚本、素材、复盘的自动化协作系统。不是炫技，而是把一个人的产能放大成一个团队。',
    capabilities: [
      { title: 'Agent 内容流水线', desc: '选题 → 脚本 → 素材 → 成片 → 复盘的闭环编排。' },
      { title: '自动化选题与脚本', desc: '基于数据与热点，批量产出可执行的内容方案。' },
      { title: '数据复盘系统', desc: '用 Agent 把数据变成下一条内容的决策依据。' },
    ],
    stack: ['Claude', 'Codex', 'Gemini', 'OpenClaw', 'Hermes Agent'],
    imageFile: 'code-agent-dylan.png',
    accent: '#5EE08A',
    accentSoft: 'rgba(94,224,138,0.14)',
    glow: 'rgba(94,224,138,0.20)',
    tint: 'rgba(94,224,138,0.05)',
  },
  {
    id: 'brand',
    no: '04',
    name: 'Brand Strategist',
    nameEn: 'Brand Strategist',
    nameCn: '品牌营销的我',
    role: '把战役变成可被看见、可被复制的内容',
    gameTitle: '品牌操盘手',
    gameTitleEn: 'Brand Tactician',
    level: 'LV.95',
    quote: '从 big idea 到全链路落地，把战役打成爆款。',
    keywords: ['品牌战役', 'IP 内容', '项目管理', '社媒运营'],
    intro:
      '30+ 项目落地，服务过网易、腾讯、王老吉等品牌。从 campaign 策略到执行统筹，把营销战役做成可被看见、可被复制的内容。',
    capabilities: [
      { title: '整合营销战役', desc: '从 big idea 到全链路落地的 campaign 操盘。' },
      { title: 'IP 活动策划', desc: '游戏 / 文旅 / 品牌 IP 的内容与活动设计。' },
      { title: '项目统筹管理', desc: '跨团队、跨供应商的多项目并行交付。' },
    ],
    stats: [
      { value: '2 亿+', label: '项目曝光' },
      { value: '100+', label: '爆款内容' },
      { value: '30+', label: '落地项目' },
    ],
    imageFile: 'brand-strategist-dylan.png',
    accent: '#FF6A3D',
    accentSoft: 'rgba(255,106,61,0.16)',
    glow: 'rgba(255,106,61,0.22)',
    tint: 'rgba(255,106,61,0.05)',
  },
  {
    id: 'cyber',
    no: '05',
    name: 'Cyber Game',
    nameEn: 'Cyber & Game World',
    nameCn: '赛博游戏世界的我',
    role: '把自己做进某个世界',
    gameTitle: '世界旅人',
    gameTitleEn: 'World Walker',
    level: 'LV.90',
    quote: '机甲、海报、主菜单，都是把自己写进世界的载体。',
    keywords: ['游戏内容', 'CG 世界', '角色设定', '热门 IP'],
    intro:
      '理解游戏与 IP 的情绪价值，用 CG、角色设定与世界观，把自己做进某个世界——机甲、电影海报、游戏主菜单都是表达载体。',
    capabilities: [
      { title: '游戏内容理解', desc: '从玩家情绪出发，读懂 IP 的爽点与共鸣点。' },
      { title: '角色与世界观', desc: '角色设定卡、动态姿态、可延展的世界观设计。' },
      { title: 'CG · 机甲 · 海报', desc: '电影级视觉表达，把人设植入虚构世界。' },
    ],
    stack: ['Character Design', 'CG', 'Key Visual', 'World Building'],
    imageFile: 'cyber-game-dylan.png',
    accent: '#7C9BFF',
    accentSoft: 'rgba(124,155,255,0.16)',
    glow: 'rgba(124,155,255,0.24)',
    tint: 'rgba(124,155,255,0.06)',
  },
]

export const personas: Persona[] = base.map((p) => ({
  ...p,
  image: personaImage(p.imageFile),
}))

export const getPersona = (id: PersonaId) => personas.find((p) => p.id === id)!
