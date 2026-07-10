import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  BatteryFull,
  Bot,
  Cpu,
  Gamepad2,
  GitBranch,
  Map,
  Play,
  Save,
  Settings,
  Trophy,
  User,
  Users,
  Volume2,
  Wifi,
  ArrowUpRight,
} from '../components/icons'
import { defaultGameMenuId, gameMenuScenes, type GameMenuId, type GameMenuScene } from '../data/gameMenu'
import { getPersona, type Persona } from '../data/personas'

const iconMap: Record<GameMenuId, LucideIcon> = {
  'new-game': Play,
  character: User,
  save: Save,
  'skill-tree': GitBranch,
  achievements: Trophy,
  map: Map,
  settings: Settings,
  credits: Users,
}

const mobileMenu = gameMenuScenes.filter((scene) => scene.id !== 'settings')

export default function GameMainMenu() {
  const [activeId, setActiveId] = useState<GameMenuId>(defaultGameMenuId)
  const [previewId, setPreviewId] = useState<GameMenuId | null>(null)
  const scene = useMemo(
    () => gameMenuScenes.find((item) => item.id === (previewId ?? activeId)) ?? gameMenuScenes[0],
    [activeId, previewId],
  )
  const activePersona = getPersona(scene.personaId)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 80, damping: 20, mass: 0.6 })
  const characterX = useTransform(sx, [-0.5, 0.5], [24, -24])
  const characterY = useTransform(sy, [-0.5, 0.5], [14, -14])
  const hudX = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const hudY = useTransform(sy, [-0.5, 0.5], [-6, 6])
  const bgX = useTransform(sx, [-0.5, 0.5], [-18, 18])
  const bgY = useTransform(sy, [-0.5, 0.5], [-12, 12])

  useEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--accent', scene.accent)
    root.setProperty('--accent-soft', `${scene.accent}24`)
    root.setProperty('--glow', `${scene.accent}55`)
    root.setProperty('--tint', `${scene.accent}12`)
  }, [scene])

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      id="hero"
      onMouseMove={onMouseMove}
      className="game-hero-shell relative isolate flex min-h-[100svh] w-full overflow-hidden bg-[#030407] text-white"
    >
      <HeroBackdrop scene={scene} persona={activePersona} bgX={bgX} bgY={bgY} />

      <div className="relative z-20 flex min-h-[100svh] w-full flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-6 lg:px-8">
        <TopHud scene={scene} />

        <div className="grid flex-1 items-center gap-5 py-5 lg:grid-cols-[300px_minmax(0,1fr)_330px] lg:gap-7 lg:py-0 xl:grid-cols-[340px_minmax(0,1fr)_360px]">
          <aside className="hidden lg:block">
            <MainMenu
              activeId={activeId}
              previewId={previewId}
              onActivate={setActiveId}
              onPreview={setPreviewId}
            />
          </aside>

          <CharacterStage scene={scene} persona={activePersona} x={characterX} y={characterY} />

          <motion.aside style={{ x: hudX, y: hudY }} className="hidden lg:block">
            <MissionHud scene={scene} />
          </motion.aside>
        </div>

        <MobileCommandDeck
          activeId={activeId}
          scene={scene}
          onActivate={setActiveId}
        />

        <BottomHud scene={scene} />
      </div>
    </section>
  )
}

function TopHud({ scene }: { scene: GameMenuScene }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <a href="#hero" className="group flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-white/[0.06] font-display text-lg font-black text-white shadow-[0_0_24px_rgba(255,255,255,0.06)] transition group-hover:scale-105"
          style={{ borderColor: `${scene.accent}66`, boxShadow: `0 0 26px -10px ${scene.accent}` }}
        >
          D
        </span>
        <span className="leading-none">
          <span className="block font-display text-[13px] font-bold uppercase tracking-[0.34em] text-white">
            DYLAN
          </span>
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.28em] text-white/38">
            New Game Build v2.0
          </span>
        </span>
      </a>

      <div className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 md:flex">
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2">
          {scene.status}
        </span>
        <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2">
          <Volume2 className="h-3.5 w-3.5" />
          <Wifi className="h-3.5 w-3.5" />
          <BatteryFull className="h-3.5 w-3.5" />
        </span>
      </div>

      <a
        href="#credits"
        className="group flex h-10 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-4 text-sm font-medium text-white/[0.84] backdrop-blur-xl transition hover:border-white/25 hover:bg-white/[0.1]"
      >
        联系
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </header>
  )
}

function MainMenu({
  activeId,
  previewId,
  onActivate,
  onPreview,
}: {
  activeId: GameMenuId
  previewId: GameMenuId | null
  onActivate: (id: GameMenuId) => void
  onPreview: (id: GameMenuId | null) => void
}) {
  return (
    <nav aria-label="Dylan New Game 主菜单" className="relative">
      <motion.div
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.36em] text-white/35">Main Menu</div>
        <h1 className="mt-2 max-w-[11ch] font-display text-[clamp(2.6rem,4.2vw,4.3rem)] font-black uppercase leading-[0.86] tracking-tight text-white">
          Dylan:
          <span className="block" style={{ color: 'var(--accent)' }}>
            New Game
          </span>
        </h1>
        <p className="mt-3 hidden max-w-[18rem] text-[13px] leading-relaxed text-white/[0.54] 2xl:block">
          用 3A 游戏主菜单的方式，展示一个 AI 视觉创作者、品牌营销人和 Agent 工作流实践者。
        </p>
      </motion.div>

      <div className="space-y-1">
        {gameMenuScenes.map((item, index) => {
          const Icon = iconMap[item.id]
          const active = item.id === activeId
          const preview = item.id === previewId
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.44, delay: 0.08 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onActivate(item.id)}
              onMouseEnter={() => onPreview(item.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(item.id)}
              onBlur={() => onPreview(null)}
              aria-pressed={active}
              className="group relative grid w-full grid-cols-[24px_1fr_auto] items-center gap-3 rounded-lg border px-3 py-2 text-left transition duration-300"
              style={{
                borderColor: active || preview ? `${item.accent}80` : 'rgba(255,255,255,0.08)',
                background:
                  active || preview
                    ? `linear-gradient(90deg, ${item.accent}20, rgba(255,255,255,0.045))`
                    : 'rgba(255,255,255,0.025)',
                boxShadow: active ? `0 0 32px -18px ${item.accent}` : 'none',
              }}
            >
              <span className="font-mono text-[10px] text-white/35">{item.no}</span>
              <span>
                <span className="flex items-center gap-2">
                  <Icon
                    className="h-4 w-4"
                    strokeWidth={1.55}
                    style={{ color: active || preview ? item.accent : 'rgba(255,255,255,0.48)' }}
                  />
                  <span className="font-display text-[13.5px] font-semibold text-white/[0.88]">
                    {item.cn}
                  </span>
                </span>
                <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.22em] text-white/30">
                  {item.en} / {item.command}
                </span>
              </span>
              <span
                className="h-2 w-2 rounded-full opacity-0 transition group-hover:opacity-100"
                style={{ background: item.accent, boxShadow: `0 0 14px ${item.accent}` }}
              />
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}

function CharacterStage({
  scene,
  persona,
  x,
  y,
}: {
  scene: GameMenuScene
  persona: Persona
  x: MotionValue<number>
  y: MotionValue<number>
}) {
  return (
    <div className="relative flex min-h-[420px] items-center justify-center lg:min-h-[680px]">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`title-${scene.id}`}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -28 }}
          transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[6%] z-0 overflow-hidden text-center"
        >
          <span className="select-none whitespace-nowrap font-display text-[17vw] font-black uppercase leading-none tracking-tight text-white/[0.04] lg:text-[11vw]">
            {scene.en}
          </span>
        </motion.div>
      </AnimatePresence>

      <motion.div
        aria-hidden
        className="game-orbit absolute left-1/2 top-1/2 z-0 h-[min(66vw,640px)] w-[min(66vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ borderColor: `${scene.accent}44`, boxShadow: `0 0 90px -55px ${scene.accent}` }}
      />

      <div className="pointer-events-none absolute inset-x-[10%] bottom-[10%] h-[22%] rounded-[50%] bg-black/65 blur-3xl" />

      <motion.div style={{ x, y }} className="relative z-10 flex w-full justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={scene.id}
            src={persona.image}
            alt={`${scene.title} - Dylan`}
            draggable={false}
            initial={{ opacity: 0, scale: 1.05, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="hero-character-render h-[44svh] max-h-[680px] min-h-[300px] w-full max-w-[900px] select-none object-contain lg:h-[80svh]"
            style={{
              objectPosition: 'center',
              filter: `drop-shadow(0 42px 70px rgba(0,0,0,0.62)) drop-shadow(0 0 30px ${scene.accent}33)`,
            }}
          />
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`name-${scene.id}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-[7%] left-1/2 z-20 hidden w-[min(78%,460px)] -translate-x-1/2 text-center lg:block"
        >
          <div className="mx-auto inline-flex rounded-full border border-white/10 bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-white/[0.48] backdrop-blur-xl">
            {scene.systemLine}
          </div>
          <span className="sr-only">{scene.title}</span>
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 z-30">
        <span className="hud-corner left-2 top-10 border-l border-t sm:left-8 sm:top-16" style={{ borderColor: `${scene.accent}88` }} />
        <span className="hud-corner right-2 top-10 border-r border-t sm:right-8 sm:top-16" style={{ borderColor: `${scene.accent}88` }} />
        <span className="hud-corner bottom-12 left-4 border-b border-l sm:left-10" style={{ borderColor: `${scene.accent}70` }} />
        <span className="hud-corner bottom-12 right-4 border-b border-r sm:right-10" style={{ borderColor: `${scene.accent}70` }} />
      </div>
    </div>
  )
}

function MissionHud({ scene }: { scene: GameMenuScene }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={scene.id}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -18 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-lg border border-white/12 bg-black/30 p-5 backdrop-blur-2xl"
        style={{ boxShadow: `0 0 70px -44px ${scene.accent}` }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em]" style={{ color: scene.accent }}>
              {scene.no} / {scene.en}
            </div>
            <h3 className="mt-2 font-display text-2xl font-black leading-tight text-white">{scene.subtitle}</h3>
          </div>
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-white/[0.05]"
            style={{ borderColor: `${scene.accent}66`, color: scene.accent }}
          >
            <Cpu className="h-5 w-5" strokeWidth={1.4} />
          </span>
        </div>

        <p className="mt-5 border-l pl-4 text-[13.5px] leading-relaxed text-white/64" style={{ borderColor: scene.accent }}>
          {scene.body}
        </p>

        <div className="mt-6 grid grid-cols-3 gap-2">
          {scene.metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/[0.34]">{metric.label}</div>
              <div className="mt-2 font-display text-lg font-bold leading-none" style={{ color: scene.accent }}>
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {scene.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border px-2.5 py-1 font-mono text-[10px]"
              style={{ borderColor: `${scene.accent}55`, background: `${scene.accent}14`, color: scene.accent }}
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={scene.href}
          className="group mt-7 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold text-[#05060A] transition hover:scale-[1.015]"
          style={{ background: scene.accent, boxShadow: `0 18px 48px -26px ${scene.accent}` }}
        >
          {scene.cta}
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>
    </AnimatePresence>
  )
}

function MobileCommandDeck({
  activeId,
  scene,
  onActivate,
}: {
  activeId: GameMenuId
  scene: GameMenuScene
  onActivate: (id: GameMenuId) => void
}) {
  return (
    <div className="relative z-30 lg:hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="mb-3 rounded-lg border border-white/10 bg-black/[0.32] p-4 text-center backdrop-blur-2xl"
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.26em]" style={{ color: scene.accent }}>
            {scene.status}
          </div>
          <h2 className="mt-2 font-display text-2xl font-black leading-tight">{scene.title}</h2>
          <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-white/[0.58]">{scene.body}</p>
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {mobileMenu.map((item) => {
          const Icon = iconMap[item.id]
          const active = item.id === activeId
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onActivate(item.id)}
              aria-pressed={active}
              className="flex min-h-12 items-center gap-2 rounded-lg border bg-white/[0.035] px-3 py-2 text-left text-sm transition"
              style={{
                borderColor: active ? `${item.accent}80` : 'rgba(255,255,255,0.08)',
                color: active ? item.accent : 'rgba(255,255,255,0.76)',
              }}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.55} />
              <span className="font-display text-[13px] font-semibold">{item.cn}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function BottomHud({ scene }: { scene: GameMenuScene }) {
  return (
    <div className="relative z-30 mt-4 hidden items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/[0.34] md:flex">
      <span className="flex items-center gap-2">
        <Gamepad2 className="h-3.5 w-3.5" />
        Mouse move = parallax / hover menu = preview / click = lock scene
      </span>
      <span className="flex items-center gap-2">
        <Bot className="h-3.5 w-3.5" style={{ color: scene.accent }} />
        Built with vibe coding + Agent workflow
      </span>
    </div>
  )
}

function HeroBackdrop({
  scene,
  persona,
  bgX,
  bgY,
}: {
  scene: GameMenuScene
  persona: Persona
  bgX: MotionValue<number>
  bgY: MotionValue<number>
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {persona.image && (
            <motion.img
              src={persona.image}
              alt=""
              aria-hidden
              style={{ x: bgX, y: bgY }}
              className="absolute inset-0 h-full w-full scale-125 object-cover opacity-[0.28] blur-[80px] saturate-150"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(58% 58% at 54% 44%, ${scene.accent}24 0%, transparent 62%),
                radial-gradient(34% 36% at 78% 18%, ${scene.accent}1f 0%, transparent 70%),
                radial-gradient(42% 42% at 18% 76%, rgba(255,255,255,0.08) 0%, transparent 72%)
              `,
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-[radial-gradient(120%_110%_at_50%_48%,rgba(0,0,0,0.12)_0%,rgba(3,4,7,0.82)_70%,#030407_100%)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.24] [mask-image:radial-gradient(75%_70%_at_50%_42%,black,transparent)]" />
      <div className="absolute inset-0 game-scanlines opacity-[0.09]" />
      <div className="absolute inset-0 game-noise opacity-[0.2]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#030407] to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[28vw] bg-gradient-to-r from-[#030407] to-transparent" />
      <div className="absolute inset-y-0 right-0 w-[26vw] bg-gradient-to-l from-[#030407] to-transparent" />
    </div>
  )
}
