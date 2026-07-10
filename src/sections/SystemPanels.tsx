import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  FileText,
  FolderOpen,
  Globe2,
  Handshake,
  Mail,
  Phone,
  Share2,
} from 'lucide-react'
import {
  bestFor,
  menuModules,
  missionReplayStages,
  profileBasics,
  proofStats,
  saveSlots,
  skillBranches,
} from '../data/portfolioV3'
import type { MenuModule } from '../data/portfolioV3'
import { achievementWall, brandProjectCases } from '../data/achievements'
import type { AchievementCase } from '../data/achievements'
import type { CSSProperties, ReactNode } from 'react'

type DetailModule = Pick<MenuModule, 'no' | 'cn' | 'en' | 'accent' | 'detailImage' | 'detailImagePosition' | 'headline' | 'summary' | 'tags'> & {
  id: string
}

export default function SystemPanels() {
  const panels: Array<{ module: DetailModule; content: ReactNode }> = [
    { module: menuModules[0], content: <ArchivePanel /> },
    { module: menuModules[1], content: <LoadPanel /> },
    { module: menuModules[2], content: <SkillPanel /> },
    { module: menuModules[3], content: <AchievementPanel /> },
    { module: menuModules[4], content: <ConnectionTerminalPanel /> },
  ]

  return (
    <section id="system-panel" className="v4-system workspace-shell relative overflow-hidden bg-[var(--os-bg)] px-4 pb-16 pt-4 text-[var(--os-text-main)] sm:px-6 lg:px-8 lg:pb-20 lg:pt-6">
      <div className="pointer-events-none absolute inset-0 v4-grid opacity-45" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-400/20 to-transparent" />
      <div className="workspace-transition pointer-events-none absolute inset-x-0 top-0" aria-hidden />

      <SystemSideRail />

      <div className="v4-system-content relative max-w-7xl space-y-12 lg:space-y-16">
        <div className="v4-system-header workspace-status-bar os-specular-highlight flex items-center gap-3 p-2.5">
          <span className="os-glass-chip grid h-9 w-9 place-items-center rounded-xl p-1.5">
            <img src="/assets/brand/dylan-stone-logo.png" alt="Dylan logo" className="h-full w-full object-contain" />
          </span>
          <div>
            <div className="font-display text-sm font-semibold">Dylan OS V3</div>
            <div className="font-mono text-[9px] uppercase tracking-[0.1em] text-slate-500">workspace online</div>
          </div>
          <div className="workspace-status-meta ml-auto"><span>Workspace Mode</span><strong>5 modules ready</strong></div>
        </div>

        {panels.map(({ module, content }) => (
          <DetailSection key={module.id} module={module}>
            {content}
          </DetailSection>
        ))}
      </div>
    </section>
  )
}

const sideRailItems = [
  { no: '01', en: 'PROFILE', label: '角色档案', detail: '读取身份信息', target: 'character-archive' },
  { no: '02', en: 'CAREER ROUTE', label: '职业路线', detail: '查看工作经历', target: 'career-map' },
  { no: '03', en: 'SKILL TREE', label: '角色技能树', detail: '展开能力节点', target: 'skill-tree' },
  { no: '04', en: 'MISSION ARCHIVE', label: '任务成就', detail: '浏览作品案例', target: 'mission-case-file' },
  { no: '05', en: 'CONNECTION', label: '连接终端', detail: '联系与关注', target: 'connection-terminal' },
]

function SystemSideRail() {
  const [activeTarget, setActiveTarget] = useState(sideRailItems[0].target)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const system = document.getElementById('system-panel')
    const sections = sideRailItems
      .map((item) => document.getElementById(item.target))
      .filter((section): section is HTMLElement => Boolean(section))

    const systemObserver = system
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 })
      : null
    if (system && systemObserver) systemObserver.observe(system)

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (current) setActiveTarget(current.target.id)
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.1, 0.35] },
    )
    sections.forEach((section) => sectionObserver.observe(section))

    return () => {
      systemObserver?.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  return (
    <nav className={`dylan-side-rail ${visible ? 'dylan-side-rail-visible' : ''}`} aria-label="Dylan OS 页面导航">
      <div className="side-rail-brand">
        <span>D</span>
        <div>
          <strong>Dylan OS</strong>
          <small>系统导航</small>
        </div>
      </div>
      <div className="side-rail-menu">
        {sideRailItems.map((item) => {
          const active = activeTarget === item.target
          return (
            <a
              key={item.target}
              href={`#${item.target}`}
              className={`side-rail-item ${active ? 'side-rail-item-active' : ''}`}
              aria-current={active ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault()
                document.getElementById(item.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                window.history.replaceState(null, '', `#${item.target}`)
                setActiveTarget(item.target)
              }}
            >
              <span className="side-rail-no">{item.no}</span>
              <span className="side-rail-copy">
                <em>{item.en}</em>
                <strong>{item.label}</strong>
                <small>{item.detail}</small>
              </span>
              <span className="side-rail-dot" aria-hidden />
            </a>
          )
        })}
      </div>
    </nav>
  )
}

function DetailSection({ module, children }: { module: DetailModule; children: ReactNode }) {
  const isArchive = module.id === 'archive'
  const isLoad = module.id === 'load'
  const isSkills = module.id === 'skills'
  const isAchievements = module.id === 'achievements'
  const isMap = module.id === 'map'
  const sectionAnchorId = {
    archive: 'character-archive',
    load: 'career-map',
    skills: 'skill-tree',
    achievements: 'mission-case-file',
    map: 'connection-terminal',
  }[module.id] ?? module.id
  const sectionNo = module.no
  const sectionEn = module.en
  const sectionCn = module.cn
  const sectionHeadline = module.headline
  const sectionSummary = isLoad
    ? '四段经历，一条从平台、游戏、IP 到品牌内容与 AI 工作流的职业路线。不是复述简历，而是把每段经历整理成可迁移的任务节点。'
    : module.summary
  const sectionTags = isLoad ? ['职业路线', '任务节点', '能力迁移'] : module.tags

  return (
    <motion.section
      id={sectionAnchorId}
      className="v4-detail-section scroll-mt-6"
      initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
    >
      <span id={module.id} className="v4-legacy-anchor" aria-hidden />
      <div className={`v4-section-hero v4-section-gate os-specular-highlight relative mb-5 overflow-hidden ${isArchive ? 'section-gate-archive' : ''} ${isLoad ? 'section-gate-career' : ''} ${isSkills ? 'section-gate-skill' : ''} ${isAchievements ? 'section-gate-mission' : ''} ${isMap ? 'section-gate-map' : ''}`}>
        <img
          src={module.detailImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50 blur-[0.5px] saturate-[0.82]"
          style={{ objectPosition: module.detailImagePosition ?? 'center center' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(62%_70%_at_72%_42%,rgba(255,255,255,0.18)_0%,transparent_58%),linear-gradient(90deg,rgba(250,252,255,0.92)_0%,rgba(244,248,252,0.76)_38%,rgba(245,249,253,0.32)_72%,rgba(246,248,250,0.76)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,transparent_38%,rgba(255,255,255,0.42)_100%)]" />
        <div className="absolute inset-0 v4-detail-scan" />
        <div className="section-gate-layout relative z-10 grid items-end gap-5 p-5 sm:p-6 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">{sectionNo} / {sectionEn}</div>
            <h2 className="section-gate-title mt-2 max-w-[620px] font-display font-semibold tracking-normal text-slate-950">
              {sectionCn}
            </h2>
            <div className="section-gate-tags mt-3 flex flex-wrap gap-2">
              {sectionTags.map((tag) => (
                <span key={tag} className="section-gate-chip os-glass-chip text-slate-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="v4-section-brief section-gate-question os-specular-highlight self-end p-4 lg:max-w-xl">
            <div className="font-mono text-[10px] uppercase text-slate-500">
              core question
            </div>
            <h3 className="font-display font-semibold text-slate-950">{sectionHeadline}</h3>
            <p className="text-slate-600">{sectionSummary}</p>
          </div>
        </div>
      </div>

      <div className="v4-module-frame os-specular-highlight relative overflow-hidden p-3 sm:p-4 lg:p-5">
        <span className="v4-frame-corner left-0 top-0" />
        <span className="v4-frame-corner right-0 top-0 rotate-90" />
        <span className="v4-frame-corner bottom-0 left-0 -rotate-90" />
        <span className="v4-frame-corner bottom-0 right-0 rotate-180" />
        <div className="relative z-10">{children}</div>
      </div>
    </motion.section>
  )
}

function ArchivePanel() {
  const direction = profileBasics.find((item) => item.label === '方向')?.value ?? '品牌内容 / 游戏/IP 营销 / AI 创意 / 社媒运营 / Agent 工作流'
  const status = profileBasics.find((item) => item.label === '状态')?.value ?? '在职看机会'
  const city = profileBasics.find((item) => item.label === '城市')?.value ?? '广州 / 深圳'
  const identityKeywords = ['整合营销', '内容策划', '项目统筹', '游戏/IP', 'AIGC 提效', 'Vibe Coding']

  return (
    <div className="character-profile-grid grid gap-5">
      <div className="identity-badge-showcase relative overflow-visible">
        <div className="identity-orbit-glow" aria-hidden />
        <div className="identity-badge-lanyard" aria-hidden />
        <div className="identity-badge-clip" aria-hidden>
          <span className="identity-badge-pin" />
        </div>
        <div className="identity-badge-shadow" aria-hidden />
        <div className="identity-badge-frame">
          <span className="identity-badge-glare" aria-hidden />
          <span className="identity-badge-edge-light" aria-hidden />
          <img src="/assets/identity/dylan-id-badge-3d.png" alt="邓磊 Dylan 个人身份工牌" className="identity-badge-image" />
        </div>
        <div className="identity-badge-caption">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Verified Identity</span>
          <span className="text-sm font-medium text-slate-700">个人品牌身份档案</span>
        </div>
      </div>

      <div className="identity-terminal os-specular-highlight relative overflow-hidden p-5 sm:p-6">
        <div className="identity-terminal-label flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
          <span className="identity-status-dot" />
          Identity Terminal
        </div>
        <div className="identity-terminal-intro">
          <h3 className="font-display font-semibold leading-none text-slate-950">
            邓磊
            <span className="ml-3 bg-gradient-to-r from-slate-900 via-[#6f89b8] to-slate-500 bg-clip-text text-transparent">Dylan</span>
          </h3>
          <p className="identity-terminal-role">
            品牌营销项目经理 / AI 内容创作者 / Vibe Coding 实践者
          </p>
          <p className="identity-terminal-claim">
            把 <span className="font-semibold text-slate-900">品牌营销</span>、<span className="font-semibold text-slate-900">内容创意</span> 和 <span className="font-semibold text-slate-900">AI 工作流</span>，做成可展示、可复盘、可复制的个人创作系统。
          </p>
        </div>

        <div className="identity-matrix">
          <div className="identity-info-unit">
            <div className="identity-info-label">城市</div>
            <div className="identity-info-value">{city}</div>
          </div>
          <div className="identity-info-unit">
            <div className="identity-info-label">状态</div>
            <div className="identity-info-value">{status}</div>
          </div>
          <div className="identity-info-unit">
            <div className="identity-info-label">核心角色</div>
            <div className="identity-info-value">品牌营销 × 内容创意 × AI 工作流</div>
          </div>
          <div className="identity-info-unit">
            <div className="identity-info-label">重点方向</div>
            <div className="identity-info-value">{direction}</div>
          </div>
        </div>

        <div className="identity-capability-section">
          <div className="identity-capability-heading"><span>Capability Rail</span><strong>能力节点</strong></div>
          <div className="identity-capability-rail">
            {identityKeywords.map((item, index) => (
              <span key={item} className="identity-capability-node">
                <small>{String(index + 1).padStart(2, '0')}</small>
                <strong>{item}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="identity-proof-row">
        {proofStats.map((item) => (
          <div key={item.label} className="identity-proof-chip os-specular-highlight">
            <div className="font-display text-[clamp(1.65rem,2.5vw,2.6rem)] font-semibold text-slate-950">{item.value}</div>
            <div className="mt-2 text-xs leading-relaxed text-slate-600">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="identity-action-row os-specular-highlight">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Best For</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {bestFor.map((item) => (
              <span key={item} className="os-glass-chip px-3 py-2 text-sm font-semibold text-slate-700">
                {item}
              </span>
            ))}
          </div>
        </div>
        <a
          href="mailto:dylan106112@foxmail.com"
          className="os-glass-button inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800"
        >
          <Mail className="h-4 w-4" />
          CONTACT
        </a>
      </div>
    </div>
  )
}

function LoadPanel() {
  const logoByOrg: Record<string, string> = {
    '腾讯 · 微信': '/assets/career-map/logos/tencent-wechat.png',
    '9377 游戏': '/assets/career-map/logos/9377.png',
    '御宅文化': '/assets/career-map/logos/otaku.png',
    '广州通食界营销服务有限公司': '/assets/career-map/logos/tongshijie.png',
  }
  const routeNodes = [...saveSlots].reverse()

  return (
    <div className="career-map-shell">
      <div className="career-map-panel os-specular-highlight">
        <div className="career-map-background" aria-hidden />
        <div className="career-route-line" aria-hidden />
        <div className="career-route-orbit" aria-hidden />

        <div className="career-map-intro">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">CAREER ROUTE</div>
          <h3 className="mt-3 font-display text-[clamp(1.9rem,3vw,3.4rem)] font-semibold leading-tight text-slate-950">
            从平台生态，到游戏内容，再到品牌项目与 AI 工作流。
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            这不是完整简历复述，而是一条可迁移能力的路线图：理解平台、理解玩家、理解品牌交付，再把创意沉淀为可复用系统。
          </p>
        </div>

        <div className="career-route-grid">
          {routeNodes.map((slot, index) => (
            <motion.article
              key={slot.slot}
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.42, delay: index * 0.06 }}
              className={`career-route-node os-specular-highlight ${index === routeNodes.length - 1 ? 'career-route-node-current' : ''}`}
            >
              <div className="career-node-topline">
                <div className="career-node-logo">
                  <img src={logoByOrg[slot.org]} alt={`${slot.org} logo`} />
                </div>
                <div className="career-node-index">
                  {index === routeNodes.length - 1 ? 'Current Mission' : `Node 0${index + 1}`}
                </div>
              </div>

              <div className="career-node-meta">
                <h3>{slot.org}</h3>
                <div>{slot.period}</div>
                <p>{slot.role}</p>
              </div>

              <div className="career-node-task">{slot.taskType}</div>
              <div className="career-node-achievement">{slot.bullets[0]}</div>

              <div className="career-node-expanded">
                {slot.bullets.slice(1, 3).map((item) => (
                  <div key={item}>{item}</div>
                ))}
                <div className="career-node-tags">
                  {slot.upgrades.slice(0, 3).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="career-route-decoder os-specular-highlight">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Route Decoder</div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950">路线解码</h3>
          </div>
          <div className="career-decoder-grid">
            {[
              ['平台侧', '理解内容生态'],
              ['游戏/IP', '理解玩家语境'],
              ['品牌侧', '理解项目交付'],
              ['AI 工作流', '把创意变成可复用系统'],
            ].map(([label, value]) => (
              <div key={label} className="career-decoder-item">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SkillPanel() {
  return (
    <div className="space-y-5">
      <div className="skill-system-claim v4-reader v4-story-card os-specular-highlight p-5">
        <div className="font-mono text-[10px] uppercase text-slate-500">Core Question</div>
        <h3 className="mt-3 font-display text-[clamp(1.9rem,2.7vw,3.4rem)] font-semibold leading-[1.02]">
          把创意、内容、AI 和项目交付，组合成一套可执行的工作系统。
        </h3>
      </div>

      <div className="skill-module-grid grid items-start gap-4 md:grid-cols-2">
        {skillBranches.map((branch) => {
          const display = skillDisplayMap[branch.title] ?? {
            cnTitle: branch.title,
            enTitle: '',
            subtitle: branch.cn,
            desc: branch.desc,
            deliverables: branch.deliverables,
          }

          return (
            <article key={branch.title} className="v4-skill-card skill-module-card os-specular-highlight p-5">
              <div className="skill-module-head">
                <div>
                  <div className="font-mono text-[10px] text-slate-500">{branch.no}</div>
                  <h3 className="skill-module-title">
                    <span>{display.cnTitle}</span>
                    <em>{display.enTitle}</em>
                  </h3>
                  <div className="mt-1 text-sm text-slate-600">{display.subtitle}</div>
                </div>
                <span className="os-glass-chip px-2.5 py-1 font-mono text-[10px] text-slate-600">LV.{branch.level}</span>
              </div>
              <p className="skill-module-desc">{display.desc}</p>
              <SkillVisualLayer title={branch.title} />
              <div className="skill-card-footer">
                {branch.title === 'Agent Workflow' ? (
                  <div className="skill-process-rail" aria-label="Agent 工作流交付路径">
                    {['需求拆解', 'Agent 协作', '代码 / 文档交付', '复盘沉淀'].map((step) => <span key={step}>{step}</span>)}
                  </div>
                ) : null}
                <div className="skill-deliverable-row">
                  {display.deliverables.slice(0, 5).map((item) => (
                    <span key={item} className={`os-glass-chip px-2.5 py-1.5 text-xs text-slate-600 ${contentDeliverableNotes[item] ? 'skill-deliverable-with-note' : ''}`}>
                      {contentDeliverableNotes[item] ? <><strong>{item}</strong><small>{contentDeliverableNotes[item]}</small></> : item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

const skillDisplayMap: Record<string, { cnTitle: string; enTitle: string; subtitle: string; desc: string; deliverables: string[] }> = {
  'Brand Quest': {
    cnTitle: '品牌营销',
    enTitle: 'Brand Marketing',
    subtitle: '品牌营销 / 整合传播 / 项目统筹',
    desc: '能把客户目标拆解为传播主题、内容节奏、资源协同和复盘结果。',
    deliverables: ['传播方案', '内容排期', '项目推进表', '复盘报告'],
  },
  'Content Engine': {
    cnTitle: '内容引擎',
    enTitle: 'Content Engine',
    subtitle: '短视频策划 / 社媒矩阵 / 内容营销 / 爆款拆解',
    desc: '能根据品牌目标和平台语境，规划新媒体内容矩阵、栏目节奏、账号运营策略和多平台内容分发。',
    deliverables: ['内容矩阵规划', '平台运营策略', '选题栏目体系', '数据复盘增长'],
  },
  'AI Creative System': {
    cnTitle: '创意生产',
    enTitle: 'Creative Production',
    subtitle: 'AI 内容创作 / 图像设计 / 视频制作 / 分镜脚本',
    desc: '覆盖 AI 内容创作、图像设计和视频制作，从概念、提示词、视觉到剪辑交付形成完整生产链路。',
    deliverables: ['角色设定', '视觉提示词', '分镜脚本', '视频剪辑', '封面素材'],
  },
  'Agent Workflow': {
    cnTitle: 'Agent 工作流',
    enTitle: 'Agent Workflow',
    subtitle: 'Codex / Claude Code / OpenClaw / Vibe Coding',
    desc: '能用 Agent 工具串联网页搭建、资料整理、文档生成、流程拆解，并沉淀为可展示案例。',
    deliverables: ['网页原型', '资料系统', '流程文档', '自媒体案例'],
  },
}

const contentDeliverableNotes: Record<string, string> = {
  内容矩阵规划: '平台组合',
  平台运营策略: '节奏与角色',
  选题栏目体系: '长期栏目',
  数据复盘增长: '反馈迭代',
}

type SkillIconItem = {
  label: string
  src?: string
  secondarySrc?: string
  fallback: string
}

const skillVisualMap: Record<string, SkillIconItem[]> = {
  'Content Engine': [
    { label: '抖音', src: '/assets/skill-icons/content/douyin.png', fallback: '抖' },
    { label: '小红书', src: '/assets/skill-icons/content/xiaohongshu.png', fallback: 'RED' },
    { label: 'B站', src: '/assets/skill-icons/content/bilibili.png', fallback: 'B' },
    { label: '公众号', src: '/assets/skill-icons/content/wechat-official.png', fallback: '微' },
    { label: '微博', src: '/assets/skill-icons/content/weibo.png', fallback: 'WB' },
    { label: 'YouTube', src: '/assets/skill-icons/content/youtube.png', fallback: 'YT' },
    { label: 'Instagram', src: '/assets/skill-icons/content/instagram.png', fallback: 'IG' },
    { label: 'X', src: '/assets/skill-icons/content/x.png', fallback: 'X' },
  ],
  'Agent Workflow': [
    { label: 'Codex', src: '/assets/skill-icons/agent/codex.png', fallback: 'CX' },
    { label: 'Claude Code', src: '/assets/skill-icons/agent/claude.png', fallback: 'CL' },
    { label: 'OpenClaw', src: '/assets/skill-icons/agent/openclaw.jpeg', fallback: 'OC' },
    { label: 'GitHub', src: '/assets/skill-icons/agent/github.png', fallback: 'GH' },
    { label: 'Hermes Agent', src: '/assets/skill-icons/agent/anthropic.png', fallback: 'H' },
    { label: 'Notion / 飞书', src: '/assets/skill-icons/agent/notion.png', secondarySrc: '/assets/skill-icons/agent/feishu.png', fallback: 'NF' },
  ],
}

const creativeVisualGroups: Array<{ title: string; items: SkillIconItem[] }> = [
  {
    title: 'AI Creation',
    items: [
      { label: 'ChatGPT', src: '/assets/skill-icons/creative/chatgpt.png', fallback: 'GPT' },
      { label: 'Lovart', src: '/assets/skill-icons/creative/lovart.png', fallback: 'LV' },
      { label: '即梦', src: '/assets/skill-icons/creative/jimeng.png', fallback: '即' },
      { label: 'ComfyUI', src: '/assets/skill-icons/creative/comfyui.png', fallback: 'CF' },
      { label: 'Midjourney', src: '/assets/skill-icons/creative/midjourney.png', fallback: 'MJ' },
    ],
  },
  {
    title: 'Design / Video Production',
    items: [
      { label: 'Photoshop', src: '/assets/skill-icons/creative/photoshop.png', fallback: 'PS' },
      { label: 'Premiere', src: '/assets/skill-icons/creative/premiere.png', fallback: 'PR' },
      { label: 'DaVinci', src: '/assets/skill-icons/creative/davinci.webp', fallback: 'DR' },
      { label: '剪映', src: '/assets/skill-icons/creative/jianying.png', fallback: '剪' },
      { label: 'Canva', src: '/assets/skill-icons/creative/canva.png', fallback: 'CV' },
    ],
  },
]

function SkillVisualLayer({ title }: { title: string }) {
  if (title === 'Brand Quest') {
    return <BrandQuestVisual />
  }

  if (title === 'AI Creative System') {
    return <CreativeProductionVisual />
  }

  const icons = skillVisualMap[title] ?? []
  const isWorkflow = title === 'Agent Workflow'

  return (
    <div className={`skill-visual-grid ${isWorkflow ? 'skill-visual-grid-workflow' : 'skill-visual-grid-dense'}`} aria-label={`${title} visual tools`}>
      <div className="skill-visual-orbit" aria-hidden />
      {icons.map((item, index) => (
        <SkillIconCube key={item.label} item={item} index={index} />
      ))}
    </div>
  )
}

function SkillIconCube({ item, index }: { item: SkillIconItem; index: number }) {
  return (
    <div className={`skill-icon-cube ${item.label === '剪映' ? 'skill-icon-cube-jianying' : ''}`} style={{ '--cube-index': index } as CSSProperties}>
      {item.src && item.secondarySrc ? (
        <span className="skill-icon-duo" aria-label={item.label}>
          <img src={item.src} alt="" />
          <img src={item.secondarySrc} alt="" />
        </span>
      ) : item.src ? (
        <img src={item.src} alt={item.label} className={`skill-icon-img ${item.label === '剪映' ? 'skill-icon-img-jianying' : ''}`} />
      ) : (
        <span className="skill-icon-placeholder">{item.fallback}</span>
      )}
      <span>{item.label}</span>
    </div>
  )
}

function CreativeProductionVisual() {
  return (
    <div className="skill-creative-stack" aria-label="Creative Production System tools">
      {creativeVisualGroups.map((group) => (
        <div key={group.title} className="skill-creative-row">
          <div className="skill-creative-row-title">{group.title}</div>
          <div className="skill-creative-icons">
            {group.items.map((item, index) => (
              <SkillIconCube key={item.label} item={item} index={index} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function BrandQuestVisual() {
  const brandLogos: SkillIconItem[] = [
    { label: '腾讯', src: '/assets/skill-icons/brand/tencent.png', fallback: 'T' },
    { label: '网易', src: '/assets/skill-icons/brand/netease.png', fallback: 'N' },
    { label: '米哈游', src: '/assets/skill-icons/brand/mihoyo.png', fallback: 'M' },
    { label: '王老吉', src: '/assets/skill-icons/brand/wanglaoji.png', fallback: '王' },
  ]
  const artifacts = [
    { label: 'Brief', value: 'Campaign', meta: '需求拆解' },
    { label: 'Timeline', value: '4 Phases', meta: '项目节奏' },
    { label: 'KOL / Vendor', value: 'Nodes', meta: '资源协同' },
    { label: 'Data Review', value: 'ROI', meta: '复盘结果' },
  ]

  return (
    <div className="skill-brand-artifact" aria-label="Brand Quest project console">
      <div className="skill-brand-proof-row">
        {brandLogos.map((item, index) => (
          <SkillIconCube key={item.label} item={item} index={index} />
        ))}
      </div>
      <div className="skill-brand-brief">
        <span>Campaign Brief</span>
        <strong>传播主题 / 内容节奏 / 资源协同</strong>
      </div>
      <div className="skill-brand-assets">
        {artifacts.map((item) => (
          <div key={item.label} className="skill-brand-chip">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <em>{item.meta}</em>
          </div>
        ))}
      </div>
    </div>
  )
}

type ArchiveSharedRuntime = {
  paused: boolean
  pointerInside: boolean
  reducedMotion: boolean
  visible: boolean
  resumeTimer: number
  viewports: Set<HTMLDivElement>
}

type ArchiveRailProps = {
  items: AchievementCase[]
  direction: 'left' | 'right'
  speed: number
  ariaLabel: string
  rowIndex: number
  sharedRuntimeRef: { current: ArchiveSharedRuntime }
  pauseAll: () => void
  scheduleResume: () => void
}

function ArchiveRail({ items, direction, speed, ariaLabel, rowIndex, sharedRuntimeRef, pauseAll, scheduleResume }: ArchiveRailProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const runtimeRef = useRef({
    dragging: false,
    touching: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
    suppressClick: false,
    lastTimestamp: 0,
    cruiseTimer: 0,
  })

  const normalizeScroll = () => {
    const viewport = viewportRef.current
    const groupWidth = groupRef.current?.scrollWidth ?? 0
    if (!viewport || !groupWidth) return
    if (viewport.scrollLeft >= groupWidth) viewport.scrollLeft -= groupWidth
    else if (viewport.scrollLeft <= 0) viewport.scrollLeft += groupWidth
  }

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current
    const runtime = runtimeRef.current
    if (!viewport) return
    pauseAll()
    if (event.pointerType === 'touch') {
      runtime.touching = true
      return
    }
    if (event.button !== 0) return
    const groupWidth = groupRef.current?.scrollWidth ?? 0
    if (viewport.scrollLeft < 2 && groupWidth) viewport.scrollLeft += groupWidth
    runtime.dragging = true
    runtime.startX = event.clientX
    runtime.startScrollLeft = viewport.scrollLeft
    runtime.moved = false
    viewport.setAttribute('data-mode', 'dragging')
    viewport.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current
    const runtime = runtimeRef.current
    if (!viewport || !runtime.dragging) return
    const delta = event.clientX - runtime.startX
    viewport.scrollLeft = runtime.startScrollLeft - delta
    runtime.moved = runtime.moved || Math.abs(delta) > 6
    normalizeScroll()
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current
    const runtime = runtimeRef.current
    if (event.pointerType === 'touch') {
      runtime.touching = false
      if (!sharedRuntimeRef.current.pointerInside) scheduleResume()
      return
    }
    if (!viewport || !runtime.dragging) return
    runtime.dragging = false
    runtime.suppressClick = runtime.moved
    viewport.setAttribute('data-mode', 'paused')
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId)
    if (!sharedRuntimeRef.current.pointerInside) scheduleResume()
  }

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const runtime = runtimeRef.current
    const shared = sharedRuntimeRef.current
    shared.viewports.add(viewport)

    const alignReverseRail = window.requestAnimationFrame(() => {
      if (direction === 'right') viewport.scrollLeft = groupRef.current?.scrollWidth ?? 0
    })

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 1 && Math.abs(event.deltaX) < 1) return
      pauseAll()
      viewport.scrollLeft += event.deltaX + event.deltaY
      normalizeScroll()
      event.preventDefault()
    }

    const tick = () => {
      const timestamp = performance.now()
      const isMobile = window.matchMedia('(max-width: 767px)').matches
      if (!shared.paused && !runtime.dragging && !runtime.touching && !shared.reducedMotion && shared.visible && !isMobile) {
        if (runtime.lastTimestamp) {
          const distance = ((timestamp - runtime.lastTimestamp) / 1000) * speed
          viewport.scrollLeft += direction === 'left' ? distance : -distance
        }
        normalizeScroll()
      }
      runtime.lastTimestamp = timestamp
    }

    viewport.addEventListener('wheel', onWheel, { passive: false })
    runtime.cruiseTimer = window.setInterval(tick, 32)

    return () => {
      window.cancelAnimationFrame(alignReverseRail)
      window.clearInterval(runtime.cruiseTimer)
      viewport.removeEventListener('wheel', onWheel)
      shared.viewports.delete(viewport)
    }
  }, [])

  return (
    <div
      ref={viewportRef}
      className={`achievement-archive-viewport achievement-archive-row ${rowIndex === 1 ? 'achievement-archive-row-1' : 'achievement-archive-row-2'}`}
      data-mode="cruise"
      data-direction={direction}
      aria-label={ariaLabel}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={(event) => {
        if (!runtimeRef.current.suppressClick) return
        event.preventDefault()
        event.stopPropagation()
        runtimeRef.current.suppressClick = false
      }}
    >
      <div className="achievement-archive-track">
        {[false, true].map((isClone) => (
          <div
            key={isClone ? `archive-row-${rowIndex}-clone` : `archive-row-${rowIndex}-primary`}
            ref={isClone ? undefined : groupRef}
            className="achievement-archive-group"
            aria-hidden={isClone ? true : undefined}
          >
            {[...items, ...items].map((item, itemIndex) => {
              const isDuplicate = isClone || itemIndex >= items.length
              const cardStyle = {
                '--archive-media-ratio': item.mediaRatio,
                '--archive-object-position': item.objectPosition ?? 'center',
              } as CSSProperties
              const cardContent = (
                <>
                  <img className="archive-card-image" src={item.image} alt={isDuplicate ? '' : `${item.title}作品封面`} />
                  <span className="archive-card-no">{item.no}</span>
                  <span className="archive-card-state">{item.href ? <ArrowUpRight aria-hidden /> : '案例图集'}</span>
                  <span className="archive-card-mobile-title">{item.title}</span>
                  <span className="archive-card-info">
                    <span><small>{item.type}</small><strong>{item.title}</strong></span>
                    <span><em>{item.result}</em><b>{item.href ? '查看作品' : '案例图集'}</b></span>
                  </span>
                </>
              )

              return item.href ? (
                <a
                  key={`${isClone ? 'clone' : 'main'}-${rowIndex}-${item.no}-${itemIndex}`}
                  className={`archive-work-card archive-work-card-${item.format}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={cardStyle}
                  tabIndex={isDuplicate ? -1 : undefined}
                  aria-hidden={isDuplicate ? true : undefined}
                  aria-label={isDuplicate ? undefined : `查看作品：${item.title}`}
                >
                  {cardContent}
                </a>
              ) : (
                <article
                  key={`${isClone ? 'clone' : 'main'}-${rowIndex}-${item.no}-${itemIndex}`}
                  className={`archive-work-card archive-work-card-${item.format}`}
                  style={cardStyle}
                  aria-hidden={isDuplicate ? true : undefined}
                >
                  {cardContent}
                </article>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

function AchievementPanel() {
  const [activeProjectNo, setActiveProjectNo] = useState(brandProjectCases[0]?.no ?? '')
  const achievementArchiveRef = useRef<HTMLDivElement>(null)
  const archiveSharedRuntimeRef = useRef<ArchiveSharedRuntime>({
    paused: false,
    pointerInside: false,
    reducedMotion: false,
    visible: true,
    resumeTimer: 0,
    viewports: new Set(),
  })
  const activeProject = brandProjectCases.find((item) => item.no === activeProjectNo) ?? brandProjectCases[0]
  const getAchievement = (no: string) => achievementWall.find((item) => item.no === no)
  const archiveRows = [
    ['ACHV 01', 'ACHV 05', 'ACHV 04', 'ACHV 07'].map(getAchievement).filter((item): item is AchievementCase => Boolean(item)),
    ['ACHV 03', 'ACHV 02', 'ACHV 08', 'ACHV 06'].map(getAchievement).filter((item): item is AchievementCase => Boolean(item)),
  ]

  const clearArchiveResume = () => {
    const runtime = archiveSharedRuntimeRef.current
    if (runtime.resumeTimer) window.clearTimeout(runtime.resumeTimer)
    runtime.resumeTimer = 0
  }

  const pauseArchive = () => {
    clearArchiveResume()
    const runtime = archiveSharedRuntimeRef.current
    runtime.paused = true
    runtime.viewports.forEach((viewport) => viewport.setAttribute('data-mode', 'paused'))
  }

  const scheduleArchiveResume = () => {
    clearArchiveResume()
    const runtime = archiveSharedRuntimeRef.current
    runtime.resumeTimer = window.setTimeout(() => {
      if (runtime.pointerInside) return
      runtime.paused = false
      runtime.viewports.forEach((viewport) => viewport.setAttribute('data-mode', 'cruise'))
    }, 1500)
  }

  useEffect(() => {
    const runtime = archiveSharedRuntimeRef.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => { runtime.reducedMotion = reduceMotion.matches }
    const syncVisibility = () => { runtime.visible = document.visibilityState === 'visible' }
    const syncPointerPosition = (event: MouseEvent) => {
      const rect = achievementArchiveRef.current?.getBoundingClientRect()
      if (!rect) return
      const isInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
      if (isInside && !runtime.pointerInside) {
        runtime.pointerInside = true
        pauseArchive()
      } else if (!isInside && runtime.pointerInside) {
        runtime.pointerInside = false
        scheduleArchiveResume()
      }
    }
    syncMotion()
    syncVisibility()
    reduceMotion.addEventListener('change', syncMotion)
    document.addEventListener('visibilitychange', syncVisibility)
    document.addEventListener('mousemove', syncPointerPosition, { passive: true })

    const updateFullBleedWidth = () => {
      const archive = achievementArchiveRef.current
      if (!archive) return
      archive.style.setProperty('--archive-full-width', `${Math.max(0, window.innerWidth - archive.getBoundingClientRect().left)}px`)
    }
    updateFullBleedWidth()
    const resizeObserver = new ResizeObserver(updateFullBleedWidth)
    if (achievementArchiveRef.current) resizeObserver.observe(achievementArchiveRef.current)
    window.addEventListener('resize', updateFullBleedWidth)

    return () => {
      clearArchiveResume()
      reduceMotion.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncVisibility)
      document.removeEventListener('mousemove', syncPointerPosition)
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateFullBleedWidth)
    }
  }, [])

  if (!activeProject) return null

  return (
    <div className="mission-case-file space-y-10">
        <div className="mission-case-header v4-reader v4-story-card os-specular-highlight">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">MISSION ARCHIVE</div>
        <h3>作品与项目，被整理成可以快速浏览的任务档案。</h3>
        <p>
          沿任务档案流浏览 Dylan 的个人作品；带外链标识的作品可以直接打开原内容。
        </p>
      </div>

      <section className="mission-case-section">
        <div className="mission-section-heading">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Section A / Self-media Works</div>
            <h3>个人作品</h3>
          </div>
          <p>自己全流程产出的 AI 视频、游戏内容、AI 图像系列和 Vibe Coding 案例。</p>
        </div>

        <div
          ref={achievementArchiveRef}
          className="achievement-archive achievement-archive-full-bleed"
          onMouseEnter={() => {
            archiveSharedRuntimeRef.current.pointerInside = true
            pauseArchive()
          }}
          onMouseLeave={() => {
            archiveSharedRuntimeRef.current.pointerInside = false
            scheduleArchiveResume()
          }}
        >
          <div className="achievement-archive-toolbar">
            <div><span>Dual Archive Stream / Auto Cruise</span><strong>双行作品档案正在反向巡航。移入区域暂停，滚轮或拖拽即可接管对应轨道。</strong></div>
            <div className="archive-controls"><span>{String(achievementWall.length).padStart(2, '0')} Archives / 02 Rails</span></div>
          </div>
          <div className="achievement-archive-stream">
            <ArchiveRail
              items={archiveRows[0]}
              direction="left"
              speed={26}
              ariaLabel="个人作品第一行，向左自动巡航"
              rowIndex={1}
              sharedRuntimeRef={archiveSharedRuntimeRef}
              pauseAll={pauseArchive}
              scheduleResume={scheduleArchiveResume}
            />
            <ArchiveRail
              items={archiveRows[1]}
              direction="right"
              speed={21}
              ariaLabel="个人作品第二行，向右自动巡航"
              rowIndex={2}
              sharedRuntimeRef={archiveSharedRuntimeRef}
              pauseAll={pauseArchive}
              scheduleResume={scheduleArchiveResume}
            />
          </div>
        </div>
      </section>

      <section className="mission-case-section">
        <div className="mission-section-heading">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Section B / Brand Project Cases</div>
            <h3>工作项目</h3>
          </div>
          <p>来自品牌营销、游戏/IP、直播营销和社媒运营项目的真实项目片段。</p>
        </div>

        <div className="brand-case-browser">
          <article className="brand-case-feature os-specular-highlight" aria-live="polite">
            <div className="brand-case-feature-proof">
              <img src={activeProject.image} alt={`${activeProject.title}项目证明图`} />
              <span className="brand-case-proof-label os-glass-chip">PROJECT PROOF</span>
              <span className="brand-case-no os-glass-chip">{activeProject.no}</span>
            </div>
            <div className="brand-case-feature-info">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">{activeProject.type}</div>
              <h3>{activeProject.title}</h3>
              <div className="brand-case-result">{activeProject.result}</div>
              <p><span>我的角色</span>{activeProject.role}</p>
              <div className="brand-case-tags">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              {activeProject.proofNote ? <small className="brand-proof-note">{activeProject.proofNote}</small> : null}
            </div>
          </article>

          <div className="brand-case-track" role="list" aria-label="工作项目案例索引">
            {brandProjectCases.map((item) => {
              const active = item.no === activeProject.no
              return (
                <button
                  key={item.no}
                  type="button"
                  role="listitem"
                  className={`brand-case-track-item ${active ? 'brand-case-track-item-active' : ''}`}
                  onMouseEnter={() => setActiveProjectNo(item.no)}
                  onFocus={() => setActiveProjectNo(item.no)}
                  onClick={() => setActiveProjectNo(item.no)}
                  aria-pressed={active}
                >
                  <span className="brand-track-proof"><img src={item.image} alt="" /></span>
                  <span className="brand-track-copy"><small>{item.no}</small><strong>{item.title}</strong><em>{item.result}</em></span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
      <MissionReplay />
      </div>
  )
}

const knowledgeBaseUrl = 'https://my.feishu.cn/wiki/space/7650606964824624373?ccm_open_type=lark_wiki_spaceLink&open_tab_from=wiki_home'

function MissionReplay() {
  const collaborators = [
    {
      name: 'Dylan',
      role: 'Creative Director / Product Owner',
      desc: '负责创意方向、内容判断、素材生产、审美反馈和最终验收。',
      icon: '/assets/brand/dylan-stone-logo.png',
    },
    {
      name: 'Claude Code',
      role: 'Project Brain / 项目大脑',
      desc: '负责需求对齐、架构判断、任务拆解、上下文管理和全局推进策略。',
      icon: '/assets/skill-icons/agent/claude.png',
    },
    {
      name: 'Codex',
      role: 'Execution Engineer / 执行工程师',
      desc: '负责代码实现、组件修改、素材接入、构建验证和 Patch 落地。',
      icon: '/assets/skill-icons/agent/codex.png',
    },
    {
      name: 'GPT / GPT Image',
      role: 'Creative & Visual Partner',
      desc: '负责网页策略、文案梳理、交互建议、视觉生成和设计校正。',
      icon: '/assets/skill-icons/creative/chatgpt.png',
    },
  ]

  return (
    <section id="vibe-coding-lab" className="vibe-lab-section mission-case-section scroll-mt-8">
      <div className="vibe-lab-shell os-specular-highlight">
        <header className="vibe-lab-header">
          <div>
            <span>Vibe Coding Lab / CASE 01</span>
            <h3>Vibe Coding 案例</h3>
          </div>
          <p>用真实项目展示 Dylan 如何组织多个 AI Agent，将创意、视觉、代码和内容迭代成可交付产品。</p>
        </header>

        <div className="vibe-case-grid">
          <div className="vibe-browser-window">
            <div className="vibe-browser-chrome"><i /><i /><i /><span>Dylan OS / Local Build</span></div>
            <img src="/assets/vibe-coding/dylan-os-homepage.png" alt="Dylan OS 首页首屏效果" />
          </div>

          <article className="vibe-case-summary">
            <span className="vibe-case-no">CASE 01</span>
            <h4>Dylan OS 个人品牌操作系统</h4>
            <p className="vibe-case-positioning">次时代 3A 游戏角色系统式个人品牌官网，也是可投递互动简历、作品档案与 Vibe Coding 实践案例。</p>
            <div className="vibe-case-goals">
              <span>个人品牌系统</span><span>求职与合作</span><span>作品包装</span><span>Agent 工作流</span>
            </div>
            <p className="vibe-case-principle">这不是让一个 AI 自动生成网页，而是 Dylan 组织不同 Agent 分工协作完成项目。</p>
            <div className="vibe-agent-compact" aria-label="多 Agent 协作摘要">
              {collaborators.map((agent) => (
                <div key={agent.name}><img src={agent.icon} alt="" /><span><strong>{agent.name}</strong><small>{agent.role}</small></span></div>
              ))}
            </div>
            <div className="vibe-case-actions">
              <span className="vibe-site-pending" aria-disabled="true"><Globe2 aria-hidden /> 线上地址待发布</span>
              <a href={knowledgeBaseUrl} target="_blank" rel="noreferrer">查看制作复盘 <ArrowUpRight aria-hidden /></a>
            </div>
          </article>
        </div>

        <div className="vibe-production-console">
          <div className="vibe-stage-rail" aria-label="Dylan OS 五阶段制作流程">
            {missionReplayStages.map((stage) => <span key={stage.key}><small>{stage.no}</small><strong>{stage.en === 'Iterate & Publish' ? 'Publish' : stage.en}</strong></span>)}
          </div>
          <details className="vibe-process-disclosure">
            <summary>展开制作流程</summary>
            <div className="vibe-process-details">
              {missionReplayStages.map((stage) => <article key={stage.key}><span>{stage.no} / {stage.en}</span><strong>{stage.title}</strong><p>{stage.desc}</p></article>)}
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}

function ConnectionTerminalPanel() {
  const [emailCopied, setEmailCopied] = useState(false)
  const [wechatCopied, setWechatCopied] = useState(false)
  const creatorChannels = [
    { label: '抖音', en: 'Douyin', href: 'https://v.douyin.com/XbIrkgWkj2o/', icon: '/assets/skill-icons/content/douyin.png' },
    { label: 'B站', en: 'Bilibili', href: 'https://b23.tv/LJcnDoD', icon: '/assets/skill-icons/content/bilibili.png' },
    { label: '小红书', en: 'RED', href: 'https://xhslink.com/m/65OTNQNFwk8', icon: '/assets/skill-icons/content/xiaohongshu.png' },
    { label: 'YouTube', en: 'Video Channel', href: 'https://www.youtube.com/@DylanDye-k6i', icon: '/assets/skill-icons/content/youtube.png' },
    { label: 'GitHub', en: 'Code Practice', href: 'https://github.com/dl268406-art', icon: '/assets/skill-icons/agent/github.png' },
  ]

  const copyText = async (value: string) => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value)
        return true
      } catch {
        // Fall through for browsers that deny clipboard permission.
      }
    }
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    textarea.remove()
    return copied
  }

  const copyEmail = async () => {
    try {
      if (!await copyText('dylan106112@foxmail.com')) return
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1600)
    } catch {
      setEmailCopied(false)
    }
  }

  const copyWechatId = async () => {
    try {
      if (!await copyText('gh_b09ea94965cd')) return
      setWechatCopied(true)
      window.setTimeout(() => setWechatCopied(false), 1600)
    } catch {
      setWechatCopied(false)
    }
  }

  return (
    <div className="map-action-hub">
      <header className="map-hub-intro">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Connection Terminal</div>
        <h3>连接 Dylan</h3>
        <p>从职位机会、项目合作、创作者网络或直接联系方式，进入 Dylan 的外部连接网络。</p>
      </header>

      <section className="map-primary-section" aria-labelledby="map-primary-title">
        <div className="map-tier-heading"><span>Top Actions</span><h4 id="map-primary-title">主要行动</h4></div>
        <div className="map-primary-actions">
          <a className="map-primary-card os-specular-highlight" href={`mailto:dylan106112@foxmail.com?subject=${encodeURIComponent('Dylan 求职机会沟通')}`}>
            <span className="map-action-icon"><BriefcaseBusiness aria-hidden /></span>
            <span className="map-destination-label">Job Opportunity</span>
            <h3>求职机会</h3>
            <p>品牌内容 / 游戏与 IP 营销 / 社媒运营 / AI 创意</p>
            <span className="map-primary-cta">发送职位邀请 <ArrowUpRight aria-hidden /></span>
          </a>
          <a className="map-primary-card os-specular-highlight" href={`mailto:dylan106112@foxmail.com?subject=${encodeURIComponent('Dylan 项目合作沟通')}`}>
            <span className="map-action-icon"><Handshake aria-hidden /></span>
            <span className="map-destination-label">Business Collaboration</span>
            <h3>项目合作</h3>
            <p>品牌内容策划 / 新媒体运营 / AI 视频 / 游戏 IP / Vibe Coding</p>
            <span className="map-primary-cta">发起项目合作 <ArrowUpRight aria-hidden /></span>
          </a>
        </div>
      </section>

      <section className="creator-network-shell os-specular-highlight" aria-labelledby="creator-network-title">
        <header className="creator-network-header">
          <div><span>Creator Network</span><h4 id="creator-network-title">创作者网络</h4></div>
          <div><strong>6 Channels Connected</strong><p>查看 Dylan 的 AI 创意、游戏内容、制作过程、项目复盘与代码实践。</p></div>
        </header>
        <div className="creator-network-stage">
          <div className="creator-network-core"><span><Share2 aria-hidden /></span><strong>Dylan</strong><small>Creator Node</small></div>
          <div className="creator-network-grid">
            {creatorChannels.map((channel) => (
              <a key={channel.label} className="creator-channel-node" href={channel.href} target="_blank" rel="noreferrer">
                <img src={channel.icon} alt="" />
                <span><small>{channel.en}</small><strong>{channel.label}</strong><em>进入频道</em></span>
                <ArrowUpRight aria-hidden />
              </a>
            ))}
            <article className="creator-channel-node creator-channel-wechat">
              <img src="/assets/skill-icons/content/wechat-official.png" alt="" />
              <span><small>WeChat Official</small><strong>公众号</strong><em>搜索 ID：gh_b09ea94965cd</em></span>
              <button type="button" onClick={copyWechatId}>{wechatCopied ? <Check aria-hidden /> : <Copy aria-hidden />}{wechatCopied ? '已复制' : '复制 ID'}</button>
            </article>
          </div>
        </div>
      </section>

      <div className="terminal-bottom-bar">
        <section className="terminal-resources" aria-label="继续了解 Dylan">
          <a href="#mission-case-file" onClick={(event) => {
            event.preventDefault()
            document.getElementById('mission-case-file')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}><FolderOpen aria-hidden /><span><small>Portfolio</small><strong>查看作品</strong></span><ArrowUpRight aria-hidden /></a>
          <a href={knowledgeBaseUrl} target="_blank" rel="noreferrer"><img src="/assets/skill-icons/agent/feishu.png" alt="" /><span><small>Knowledge Base</small><strong>开放知识库 <em>建设中</em></strong></span><ArrowUpRight aria-hidden /></a>
        </section>

        <section className="direct-contact-bar os-specular-highlight" aria-label="直接联系方式">
          <div className="direct-contact-heading"><span>Direct Contact</span><strong>直接联系</strong></div>
          <div className="direct-contact-item">
            <Mail aria-hidden /><a href="mailto:dylan106112@foxmail.com"><small>Email</small><strong>dylan106112@foxmail.com</strong></a>
            <button type="button" onClick={copyEmail} aria-label="复制邮箱地址">{emailCopied ? <Check aria-hidden /> : <Copy aria-hidden />}{emailCopied ? '已复制' : '复制'}</button>
          </div>
          <div className="direct-contact-item"><Phone aria-hidden /><a href="tel:15200837422"><small>Phone</small><strong>15200837422</strong></a></div>
          <div className="direct-contact-item direct-contact-disabled" aria-disabled="true"><FileText aria-hidden /><span><small>Resume</small><strong>Dylan_邓磊_2026 简历 PDF</strong><em>文件待接入</em></span></div>
        </section>
      </div>
    </div>
  )
}
