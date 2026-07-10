import type { PersonaId } from './personas'

/** "把自己打造为 3A 游戏主角" — the flagship achievement, ties to the whole game concept. */
export const gameForms = [
  { name: 'GTA V', sub: '主菜单 · Online', img: '/works/game/gta.jpg' },
  { name: 'Cyberpunk 2077', sub: '夜之城 · V', img: '/works/game/cyberpunk.jpg' },
  { name: '艾尔登法环', sub: '交界地 · 褪色者', img: '/works/game/eldenring.jpg' },
  { name: '死亡搁浅', sub: '开罗尔 · 山姆', img: '/works/game/deathstranding.jpg' },
  { name: '生化危机', sub: '浣熊市 · 幸存者', img: '/works/game/residentevil.jpg' },
  { name: '星球大战 Jedi', sub: '银河 · 绝地', img: '/works/game/starwars.jpg' },
]

export const flagshipLink = 'https://www.bilibili.com/video/BV1DEJ76QEDv/'

export interface SeriesWork {
  id: string
  title: string
  titleEn: string
  desc: string
  count: string
  persona: PersonaId
  images: string[]
}

export const seriesWorks: SeriesWork[] = [
  {
    id: 'screen',
    title: '冲破社媒屏幕',
    titleEn: 'Break the Screen',
    desc: '把热门角色从屏幕里拽出来，冲破次元壁的合成创意。',
    count: '8 张',
    persona: 'cyber',
    images: ['/works/screen/2b.jpg', '/works/screen/tifa.jpg', '/works/screen/makima.jpg', '/works/screen/mikasa.jpg'],
  },
  {
    id: 'anime',
    title: '动漫人气角色联动',
    titleEn: 'Anime Crossover',
    desc: '和热门动漫角色同框的生活照，二次元 × 真实场景。',
    count: '6 张',
    persona: 'ai',
    images: ['/works/anime/naruto.jpg', '/works/anime/onepiece.jpg', '/works/anime/kimetsu.jpg', '/works/anime/jjk.jpg'],
  },
  {
    id: 'jojo',
    title: 'JOJO 精密仪器手办',
    titleEn: 'JOJO Figures',
    desc: '把 JOJO 替身做成精密仪器风格的手办设计。',
    count: '24 件',
    persona: 'cyber',
    images: ['/works/jojo/star.jpg', '/works/jojo/diamond.jpg', '/works/jojo/gold.jpg', '/works/jojo/stone.jpg'],
  },
  {
    id: 'music',
    title: 'AI 悬浮歌单卡片',
    titleEn: 'Floating Playlist',
    desc: '把歌单做成可悬浮、可环绕的沉浸式音乐卡片。',
    count: '系列',
    persona: 'ai',
    images: ['/works/covers/music.jpg', '/works/covers/music2.jpg'],
  },
  {
    id: 'tutorial',
    title: '小红书图文教程',
    titleEn: 'RED Tutorials',
    desc: '把 AI 创作方法拆成可复刻的小红书图文。',
    count: '图文',
    persona: 'real',
    images: ['/works/covers/tutorial.jpg'],
  },
]

export interface VideoWork {
  id: string
  title: string
  titleEn: string
  platform: string
  stat: string
  poster: string
  href?: string
  persona: PersonaId
}

export const videoWorks: VideoWork[] = [
  {
    id: 'gamehero',
    title: '用 AI 把自己打造为 3A 游戏主角',
    titleEn: 'AI 视频拆解复刻教程',
    platform: 'B 站',
    stat: '工作流拆解',
    poster: '/works/video/gamehero.jpg',
    href: 'https://www.bilibili.com/video/BV1DEJ76QEDv/',
    persona: 'cyber',
  },
  {
    id: 'talk',
    title: '燕云十六声缝合了多少游戏？',
    titleEn: '百万播放游戏杂谈',
    platform: '抖音',
    stat: '144 万播放',
    poster: '/works/video/talk.jpg',
    href: 'https://v.douyin.com/2EpMiWqulBk/',
    persona: 'brand',
  },
  {
    id: 'spiderman',
    title: '蜘蛛侠桌面穿越',
    titleEn: 'AI 创意短片',
    platform: '原创',
    stat: 'AI 合成',
    poster: '/works/video/spiderman.jpg',
    persona: 'ai',
  },
  {
    id: 'movie',
    title: '用 AI 篡改电影结局',
    titleEn: 'AI 二创短片',
    platform: '原创',
    stat: 'AI 重制',
    poster: '/works/video/movie.jpg',
    persona: 'ai',
  },
]

export interface AchievementCase {
  no: string
  title: string
  type: string
  highlight: string
  result: string
  tools: string[]
  contribution: string
  image: string
  format: 'landscape' | 'portrait' | 'square'
  mediaRatio: string
  objectPosition?: string
  href?: string
}

export interface BrandProjectCase {
  no: string
  title: string
  type: string
  result: string
  role: string
  tags: string[]
  image: string
  proofNote?: string
}

export const achievementWall: AchievementCase[] = [
  {
    no: 'ACHV 01',
    title: '用 AI 把自己打造为 3A 游戏主角',
    type: 'AI 视频 / 工作流拆解 / 自媒体案例',
    highlight: '把人物设定、视觉提示词、视频生成和教程拆解整合成完整 AI 内容案例。',
    result: 'B站视频作品',
    tools: ['AI 图像', 'AI 视频', '剪辑', 'Agent 文档'],
    contribution: '概念设定 / 提示词设计 / 内容包装 / 工作流拆解',
    image: '/works/video/gamehero.jpg',
    format: 'landscape',
    mediaRatio: '16 / 9',
    href: 'https://www.bilibili.com/video/BV1DEJ76QEDv/',
  },
  {
    no: 'ACHV 02',
    title: '燕云十六声缝合了多少游戏？',
    type: '游戏杂谈 / 爆款内容',
    highlight: '用游戏玩家能共鸣的方式拆解产品设计和玩法联想。',
    result: '144 万播放',
    tools: ['游戏拆解', '短视频脚本', '玩家语境'],
    contribution: '选题判断 / 内容结构 / 观点包装 / 视频表达',
    image: '/works/video/talk.jpg',
    format: 'landscape',
    mediaRatio: '16 / 9',
    href: 'https://v.douyin.com/2EpMiWqulBk/',
  },
  {
    no: 'ACHV 03',
    title: '蜘蛛侠桌面穿越',
    type: 'AI 创意短片',
    highlight: '用 AI 合成和视觉错位制造“角色突破现实”的短视频爽点。',
    result: 'AI 创意短片',
    tools: ['AI 合成', '视觉错位', '短视频剪辑'],
    contribution: '创意设定 / 画面包装 / 短视频节奏',
    image: '/works/video/spiderman.jpg',
    format: 'portrait',
    mediaRatio: '1280 / 2270',
    objectPosition: 'center 42%',
  },
  {
    no: 'ACHV 04',
    title: '用 AI 篡改电影结局',
    type: 'AI 二创短片',
    highlight: '把经典电影桥段改造成可传播的 AI 二创内容。',
    result: 'AI 重制作品',
    tools: ['AI 视频', 'IP 二创', '情绪改写'],
    contribution: '桥段选择 / 结局改写 / 视觉生成 / 内容包装',
    image: '/works/video/movie.jpg',
    format: 'landscape',
    mediaRatio: '16 / 9',
  },
  {
    no: 'ACHV 05',
    title: '冲破社媒屏幕',
    type: 'AI 图像系列',
    highlight: '把动漫/游戏角色做成突破手机界面的社媒视觉系列。',
    result: '8 张系列作品',
    tools: ['AI 图像', '角色设定', '社媒视觉'],
    contribution: '视觉设定 / 系列包装 / 封面方向',
    image: '/works/screen/2b.jpg',
    format: 'portrait',
    mediaRatio: '506 / 900',
    objectPosition: 'center 38%',
  },
  {
    no: 'ACHV 06',
    title: '动漫人气角色联动',
    type: 'AI 角色视觉系列',
    highlight: '探索不同角色在统一视觉设定下的跨作品联动感。',
    result: '6 张系列作品',
    tools: ['AI 图像', '角色同框', '视觉统一'],
    contribution: '角色选择 / 画面风格 / 系列化包装',
    image: '/works/anime/naruto.jpg',
    format: 'portrait',
    mediaRatio: '3 / 4',
  },
  {
    no: 'ACHV 07',
    title: 'JOJO 精密仪器手办',
    type: 'AI 商品视觉 / 手办设定',
    highlight: '把角色、机械、透明材质和收藏品展示结合成高质感视觉系列。',
    result: '24 件视觉设定',
    tools: ['AI 图像', '商品视觉', '材质设定'],
    contribution: '风格定义 / 材质提示词 / 系列展示',
    image: '/works/jojo/star.jpg',
    format: 'portrait',
    mediaRatio: '2 / 3',
  },
  {
    no: 'ACHV 08',
    title: 'AI 悬浮歌单卡片',
    type: 'AI 图文创意',
    highlight: '把音乐、城市、人像和社媒卡片包装成可连续更新的视觉栏目。',
    result: '系列栏目方向',
    tools: ['AI 图像', '歌单视觉', '社媒图文'],
    contribution: '栏目概念 / 视觉模板 / 内容包装',
    image: '/works/covers/music.jpg',
    format: 'portrait',
    mediaRatio: '502 / 900',
  },
]

export const brandProjectCases: BrandProjectCase[] = [
  {
    no: 'CASE 01',
    title: '微信视频号｜名嘴迎新年直播专场',
    type: '大型直播策划 / 微信视频号',
    result: '直播总观看 3000 万+，平均场观 100 万+',
    role: '品牌营销项目执行 / 直播专题推进 / 资源协同',
    tags: ['微信视频号', '直播专题', '资源协同'],
    image: '/assets/project-cases/wechat-video-channel.png',
  },
  {
    no: 'CASE 02',
    title: '微信视频号｜五条人独家演唱会',
    type: '品牌营销传播 / 独家直播',
    result: '391.7 万人观看',
    role: '微信视频号品牌整合营销项目参与',
    tags: ['独家直播', '品牌传播', '视频号'],
    image: '/assets/project-cases/wutiaoren-video-channel.png',
  },
  {
    no: 'CASE 03',
    title: '大话西游 21 周年烟花大会',
    type: '传播整合营销 / 游戏 IP',
    result: '总曝光 3586 万+，话题阅读破 1.2 亿',
    role: '传播方案 / KOL 联动 / 内容传播',
    tags: ['游戏 IP', 'KOL 联动', '话题传播'],
    image: '/assets/project-cases/dahua-firework.png',
  },
  {
    no: 'CASE 04',
    title: '大话西游 × 洛阳文旅联动',
    type: '跨界联动营销 / 文旅 IP',
    result: '活动曝光 100 万+，UGC 传播 20 万+',
    role: '线下活动传播方案 / 玩家打卡 / KOC 联动',
    tags: ['文旅联动', '玩家打卡', 'KOC'],
    image: '/assets/project-cases/dahua-luoyang.png',
  },
  {
    no: 'CASE 05',
    title: '蛋仔派对前瞻直播',
    type: '直播营销 / 游戏内容',
    result: '单场直播峰值观看 80 万+，全平台累计曝光 800 万+',
    role: '脚本统筹 / 拍摄执行 / 多平台推流',
    tags: ['游戏直播', '脚本统筹', '多平台推流'],
    image: '/assets/project-cases/eggyparty-live.png',
  },
  {
    no: 'CASE 06',
    title: '大话 2 自媒体官号精细化运营',
    type: '产品内容运营 / 官方内容矩阵',
    result: '总曝光 2 亿+，100+ 爆款视频，官号粉丝增长 15 万+',
    role: '内容策划 / 资源整合 / 拍摄执行 / 长线运营',
    tags: ['官方矩阵', '内容运营', '爆款视频'],
    image: '/assets/project-cases/dahua2-official-account.png',
  },
  {
    no: 'CASE 07',
    title: '网易创作热爱者计划',
    type: '创作者生态 / 社群运营',
    result: '运营 24 个社群，覆盖 1.7 亿粉丝，维系 713 位有效创作者',
    role: '创作者社群矩阵 / 内容孵化 / 社群运营',
    tags: ['创作者生态', '社群运营', '内容孵化'],
    image: '/assets/project-cases/netease-creator-plan.png',
  },
]
