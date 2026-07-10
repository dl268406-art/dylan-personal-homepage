import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Archive, GitBranch, MapPinned, Play, Radar, Save, Trophy } from 'lucide-react'
import { heroVideos, menuModules, type MenuModule, type ModuleId } from '../data/portfolioV3'

const iconMap: Record<ModuleId, LucideIcon> = {
  archive: Archive,
  load: Save,
  skills: GitBranch,
  achievements: Trophy,
  map: MapPinned,
}

const previewEnterCopy: Record<ModuleId, string> = {
  archive: '进入档案',
  load: '查看职业路线',
  skills: '进入技能树',
  achievements: '查看成就',
  map: '打开连接终端',
}

interface V3MainMenuProps {
  activeId: ModuleId | null
  onSelect: (id: ModuleId, jump?: boolean) => void
}

export default function V3MainMenu({ activeId, onSelect }: V3MainMenuProps) {
  const [booted, setBooted] = useState(false)
  const [previewId, setPreviewId] = useState<ModuleId | null>(null)
  const displayId = previewId ?? activeId
  const displayModule = useMemo(() => menuModules.find((item) => item.id === displayId) ?? null, [displayId])

  useEffect(() => {
    const timer = window.setTimeout(() => setBooted(true), 3100)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="v4-hero relative min-h-[100svh] overflow-hidden bg-[var(--os-bg)] text-[var(--os-text-main)]">
      <VideoStage module={displayModule} />
      <div className="hero-ui-fog pointer-events-none absolute inset-0 z-10" />
      <div className="hero-depth-light pointer-events-none absolute inset-0 z-10" />
      <div className="pointer-events-none absolute inset-0 z-10 v4-grid" />
      <div className="pointer-events-none absolute inset-0 z-10 v4-scan" />
      <div className="pointer-events-none absolute bottom-[7%] left-[42%] z-10 hidden h-px w-[46vw] bg-gradient-to-r from-transparent via-slate-400/20 to-transparent lg:block" />
      <div className="pointer-events-none absolute right-[7%] top-[16%] z-10 hidden h-[68vh] w-px bg-gradient-to-b from-transparent via-slate-400/20 to-transparent lg:block" />

      <div className="relative z-20 flex min-h-[100svh] flex-col px-4 py-4 sm:px-6 lg:px-9">
        <HeroTopbar module={displayModule} booted={booted} />

        <div className="grid flex-1 items-end gap-4 pb-8 pt-8 lg:grid-cols-[minmax(380px,430px)_minmax(340px,380px)_minmax(0,1fr)] lg:items-center xl:grid-cols-[minmax(430px,470px)_minmax(360px,390px)_minmax(0,1fr)]">
          <aside className="self-end lg:self-center">
            <MainCommandPanel
              activeId={activeId}
              previewId={previewId}
              onPreview={setPreviewId}
              onSelect={onSelect}
            />
          </aside>

          <aside className="self-center lg:self-end lg:pb-[12vh]">
            <LiveStatus module={displayModule} booted={booted} onOpen={(id) => onSelect(id, true)} />
          </aside>

          <div className="pointer-events-none hidden self-end pb-8 lg:block" aria-hidden />
        </div>

        <HeroFooter module={displayModule} />
      </div>
    </section>
  )
}

function VideoStage({ module }: { module: MenuModule | null }) {
  const isIdle = !module
  const src = module?.video ?? heroVideos.idle
  const [readySrc, setReadySrc] = useState<string | null>(null)

  useEffect(() => {
    setReadySrc(null)
  }, [src])

  return (
    <div className="hero-media-stage absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.video
          key={src}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={isIdle && heroVideos.idlePoster ? heroVideos.idlePoster : undefined}
          onLoadedData={() => setReadySrc(src)}
          onCanPlay={() => setReadySrc(src)}
          initial={{ opacity: 0, scale: 1.025, filter: 'blur(10px)' }}
          animate={{ opacity: readySrc === src ? 1 : 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.015, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-[64%_50%] opacity-85 contrast-[1.06] saturate-[0.96] brightness-[1.03] lg:object-center"
        />
      </AnimatePresence>
    </div>
  )
}

function HeroTopbar({ module, booted }: { module: MenuModule | null; booted: boolean }) {
  const accent = module?.accent ?? '#8fd8ff'
  return (
    <header className="hero-topbar flex items-center justify-between gap-4">
      <a href="#hero" className="flex items-center gap-3">
        <span className="os-glass-chip grid h-11 w-11 place-items-center rounded-2xl p-1.5">
          <img src="/assets/brand/dylan-stone-logo.png" alt="Dylan logo" className="h-full w-full object-contain" />
        </span>
        <span>
          <span className="block font-display text-sm font-semibold leading-none text-slate-900">邓磊 Dylan</span>
          <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">Personal Brand OS</span>
        </span>
      </a>

      <div className="hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-400 md:flex">
        <span className="os-glass-chip px-3 py-2">
          {booted ? 'DYLAN OS ONLINE' : 'SYSTEM BOOTING'}
        </span>
        <span className="os-glass-chip px-3 py-2" style={{ color: accent }}>
          {module?.en ?? 'Idle Screen'}
        </span>
      </div>

      <a
        href="mailto:dylan106112@foxmail.com"
        className="os-glass-button px-4 py-2 text-xs font-semibold text-slate-700"
      >
        联系 Dylan
      </a>
    </header>
  )
}

function MainCommandPanel({
  activeId,
  previewId,
  onPreview,
  onSelect,
}: {
  activeId: ModuleId | null
  previewId: ModuleId | null
  onPreview: (id: ModuleId | null) => void
  onSelect: (id: ModuleId, jump?: boolean) => void
}) {
  return (
    <nav aria-label="Dylan 个人主页主菜单" className="v4-command os-specular-highlight relative">
      <div className="mb-10">
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
          <span className="h-px w-10 bg-slate-400/35" />
          PERSONAL BRAND OS / PORTFOLIO &amp; RESUME
        </div>
        <div className="mt-6 flex items-start gap-5">
          <span className="v4-title-logo grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/50 bg-white/35 p-2.5">
            <img src="/assets/brand/dylan-stone-logo.png" alt="" aria-hidden="true" className="h-full w-full object-contain" />
          </span>
          <div className="min-w-0">
            <h1 className="hero-brand-title font-display text-[clamp(2.15rem,3vw,3.4rem)] font-semibold leading-[1.02] tracking-normal text-slate-950">
              邓磊 Dylan
              <span className="hero-brand-os block bg-gradient-to-r from-slate-900 via-[#6f89b8] to-slate-500 bg-clip-text text-transparent">个人主页 OS</span>
            </h1>
            <div className="mt-4 grid gap-2 text-[12px] text-slate-600">
              <span className="border-l border-[#6f89b8]/35 pl-3 text-[11px] text-slate-600">品牌营销项目经理 / AI 内容创作者 / Vibe Coding 实践者</span>
              <span className="max-w-[340px] border-l border-slate-900/10 pl-3 leading-relaxed text-slate-700">
                把品牌营销、内容创意与 AI Agent，做成可交付、可展示、可复盘的项目。
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {menuModules.map((item) => {
          const Icon = iconMap[item.id]
          const active = activeId === item.id
          const preview = previewId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => onPreview(item.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(item.id)}
              onBlur={() => onPreview(null)}
              onClick={() => onSelect(item.id, false)}
              className="v4-menu-button group grid w-full grid-cols-[34px_1fr_36px] items-center gap-3.5 py-3 text-left transition duration-300"
              style={{
                color: active || preview ? 'rgba(15,23,42,0.88)' : 'rgba(37,47,63,0.68)',
                ['--module-accent' as string]: item.accent,
              }}
            >
              <span className="font-mono text-[10px] text-slate-400/85">{item.no}</span>
              <span className="hero-menu-copy">
                <span className="hero-menu-en">{item.en}</span>
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-slate-500" strokeWidth={1.55} />
                  <span className="font-display text-[17px] font-medium text-slate-900">{item.cn}</span>
                </span>
                <span className="mt-1.5 block text-[12px] leading-relaxed text-slate-500/90">{item.command}</span>
              </span>
              <span className="v4-play-dot grid h-8 w-8 place-items-center rounded-full border border-white/50 bg-white/35">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

function LiveStatus({
  module,
  booted,
  onOpen,
}: {
  module: MenuModule | null
  booted: boolean
  onOpen: (id: ModuleId) => void
}) {
  if (!module) {
    return null
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={module.id}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -16 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="v4-brief os-specular-highlight relative flex min-h-[360px] flex-col p-6 sm:p-7"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
              {module.no} / {module.en}
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.45rem,2.1vw,1.75rem)] font-semibold leading-tight text-slate-950">
              {module.cn}
            </h2>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              {module.en}
            </div>
          </div>
          <span className="os-glass-chip grid h-11 w-11 shrink-0 place-items-center rounded-2xl">
            <Radar className="h-[18px] w-[18px] text-slate-500" />
          </span>
        </div>

        <p className="mt-6 border-l border-slate-300/60 pl-4 text-[14px] leading-7 text-slate-600">
          {module.previewSummary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {module.previewKeywords.map((tag) => (
            <span key={tag} className="os-glass-chip px-3 py-2 text-[12px] font-medium leading-tight text-slate-700">
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpen(module.id)}
          className="os-glass-button mt-auto flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-[15px] font-semibold text-slate-800"
        >
          {previewEnterCopy[module.id]}
          <Play className="h-4 w-4 fill-current" />
        </button>

        <div className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-400">
          {booted ? 'hover menu preview / enter detail from briefing' : 'startup sequence rendering'}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

function HeroFooter({ module }: { module: MenuModule | null }) {
  return (
    <footer className="mt-3 hidden items-center justify-between border-t border-white/30 pt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400/70 md:flex">
      <span>System preview / enter detail</span>
      <span style={{ color: module?.accent ?? '#7d8fa9' }}>vibe coding + agent workflow</span>
    </footer>
  )
}
