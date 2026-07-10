// Experience expressed as "capability sources", not a résumé timeline.
// Each role feeds one or more of Dylan's personas.
import type { PersonaId } from './personas'

export interface ExperienceNode {
  org: string
  orgEn: string
  period: string
  role: string
  /** what this experience contributes to the multi-persona identity */
  feeds: string
  /** persona ids this experience powers */
  powers: PersonaId[]
}

export const experience: ExperienceNode[] = [
  {
    org: '腾讯微信',
    orgEn: 'Tencent · WeChat',
    period: '平台内容生态',
    role: '内容生态 / 品牌营销',
    feeds: '平台级内容生态与品牌营销视角，理解大体量内容如何被分发与放大。',
    powers: ['brand', 'real'],
  },
  {
    org: '9377 游戏',
    orgEn: '9377 Games',
    period: '游戏广告创意',
    role: '广告创意 / 短视频',
    feeds: '游戏产品表达、广告创意与短视频节奏，懂玩家情绪与转化。',
    powers: ['cyber', 'brand'],
  },
  {
    org: '御宅文化',
    orgEn: 'Otaku Culture',
    period: 'IP 项目整合',
    role: '游戏 / 文旅 / IP 项目管理',
    feeds: '游戏、文旅与 IP 项目的管理与整合营销，跨团队统筹落地能力。',
    powers: ['brand', 'cyber'],
  },
  {
    org: '广州通食界',
    orgEn: 'Guangzhou Tongshijie',
    period: '品牌新媒体',
    role: '品牌新媒体 / AI 创意',
    feeds: '品牌新媒体运营、客户沟通与 AI 创意落地，把 AI 能力接进真实业务。',
    powers: ['ai', 'code', 'real'],
  },
]
