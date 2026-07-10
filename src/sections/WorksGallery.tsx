import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionHeading } from './PersonaArchive'
import { getPersona } from '../data/personas'
import {
  gameForms,
  flagshipLink,
  seriesWorks,
  videoWorks,
  type SeriesWork,
  type VideoWork,
} from '../data/achievements'
import { ArrowUpRight, PlayCircle, Trophy, Lock, X, ChevronLeft, ChevronRight } from '../components/icons'

export default function WorksGallery() {
  const [open, setOpen] = useState<SeriesWork | null>(null)

  return (
    <section id="works" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Achievements / 任务成就"
        title="解锁的创作成就"
        sub="真人出镜 × 热门 IP × AI 视觉。把自己写进每一个想去的世界。"
      />

      {/* ===== flagship achievement: 3A 游戏主角 ===== */}
      <Flagship />

      {/* ===== image series ===== */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {seriesWorks.map((s, i) => (
          <SeriesCard key={s.id} work={s} delay={i * 0.05} onOpen={() => setOpen(s)} />
        ))}
        <LockedCard />
      </div>

      {/* ===== video works ===== */}
      <div className="mt-12">
        <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
          <PlayCircle className="h-4 w-4" /> Video Quests / 视频作品
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {videoWorks.map((v, i) => (
            <VideoCard key={v.id} work={v} delay={i * 0.05} />
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>{open && <Lightbox work={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

/* ----------------------------------------------------------- flagship */
function Flagship() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mt-14 overflow-hidden rounded-[2rem] glass"
    >
      <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em]" style={{ color: '#7C9BFF' }}>
            <Trophy className="h-3.5 w-3.5" /> Achievement Unlocked · 招牌成就
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">把自己打造为 3A 游戏主角</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">
            用 AI 把本人放进六款 3A 大作的实机质感里 —— 从 GTA 主菜单到法环褪色者。完整工作流已拆成教程。
          </p>
        </div>
        <a
          href={flagshipLink}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03]"
          style={{ background: '#7C9BFF' }}
        >
          <PlayCircle className="h-4 w-4" />
          看拆解教程
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* 6 game stills */}
      <div className="grid grid-cols-2 gap-px bg-white/5 sm:grid-cols-3">
        {gameForms.map((g, i) => (
          <motion.div
            key={g.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative aspect-[16/10] overflow-hidden bg-ink-900"
          >
            <img
              src={g.img}
              alt={g.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <div className="font-display text-sm font-semibold text-white">{g.name}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">{g.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

/* ----------------------------------------------------------- series card */
function SeriesCard({ work, delay, onOpen }: { work: SeriesWork; delay: number; onOpen: () => void }) {
  const p = getPersona(work.persona)
  return (
    <motion.button
      onClick={onOpen}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-3xl glass text-left"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={work.images[0]}
          alt={work.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/15 to-transparent" />
        <span
          className="absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium"
          style={{ background: p.accentSoft, color: p.accent, backdropFilter: 'blur(8px)' }}
        >
          {work.count}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
          {work.titleEn}
        </div>
        <h3 className="mt-1 flex items-center justify-between font-display text-lg font-semibold">
          {work.title}
          <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
        </h3>
        <p className="mt-1 text-[13px] leading-snug text-white/55">{work.desc}</p>
      </div>
    </motion.button>
  )
}

/* ----------------------------------------------------------- locked card */
function LockedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: 0.2 }}
      className="relative flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-white/15 p-6 text-center"
      style={{ minHeight: 200 }}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5">
        <Lock className="h-5 w-5 text-white/40" strokeWidth={1.5} />
      </span>
      <div>
        <div className="font-display text-base font-semibold text-white/80">vibe coding · Agent 工作流</div>
        <p className="mx-auto mt-1.5 max-w-[16rem] text-[13px] leading-snug text-white/45">
          用 Agent 把选题 → 脚本 → 素材 → 成片 → 复盘跑成流水线。系统搭建中。
        </p>
      </div>
      <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/45">
        Coming Soon
      </span>
    </motion.div>
  )
}

/* ----------------------------------------------------------- video card */
function VideoCard({ work, delay }: { work: VideoWork; delay: number }) {
  const p = getPersona(work.persona)
  const external = !!work.href
  const Wrapper = external ? motion.a : motion.div
  return (
    <Wrapper
      {...(external ? { href: work.href, target: '_blank', rel: 'noreferrer' } : {})}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ y: -5 }}
      className="group relative block overflow-hidden rounded-2xl glass"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={work.poster}
          alt={work.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-ink-950/30 transition-colors group-hover:bg-ink-950/10" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 backdrop-blur transition-transform group-hover:scale-110">
            <PlayCircle className="h-7 w-7 text-white" strokeWidth={1.4} />
          </span>
        </div>
        <span
          className="absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium"
          style={{ background: p.accentSoft, color: p.accent, backdropFilter: 'blur(8px)' }}
        >
          {work.platform}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 to-transparent p-3">
          <div className="font-display text-[13px] font-semibold leading-tight text-white">{work.title}</div>
          <div className="mt-0.5 flex items-center justify-between font-mono text-[10px] text-white/55">
            <span>{work.titleEn}</span>
            <span style={{ color: p.accent }}>{work.stat}</span>
          </div>
        </div>
      </div>
    </Wrapper>
  )
}

/* ----------------------------------------------------------- lightbox */
function Lightbox({ work, onClose }: { work: SeriesWork; onClose: () => void }) {
  const [i, setI] = useState(0)
  const p = getPersona(work.persona)
  const n = work.images.length
  const prev = () => setI((v) => (v - 1 + n) % n)
  const next = () => setI((v) => (v + 1) % n)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-950/85 p-4 backdrop-blur-xl"
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full glass-pill text-white/80 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
              {work.titleEn} · {work.count}
            </div>
            <h3 className="font-display text-xl font-bold">{work.title}</h3>
          </div>
          <div className="font-mono text-xs text-white/45">
            {i + 1} / {n}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900">
          <AnimatePresence mode="wait">
            <motion.img
              key={i}
              src={work.images[i]}
              alt={`${work.title} ${i + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-h-[68vh] w-full object-contain"
            />
          </AnimatePresence>
          {n > 1 && (
            <>
              <button
                aria-label="Previous"
                onClick={prev}
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full glass-pill text-white/80 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                aria-label="Next"
                onClick={next}
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full glass-pill text-white/80 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* thumbs */}
        {n > 1 && (
          <div className="mt-3 flex justify-center gap-2">
            {work.images.map((src, idx) => (
              <button
                key={src}
                onClick={() => setI(idx)}
                className="h-12 w-12 overflow-hidden rounded-lg border transition"
                style={{ borderColor: idx === i ? p.accent : 'rgba(255,255,255,0.12)' }}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
