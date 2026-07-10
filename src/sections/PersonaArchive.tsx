import { motion } from 'framer-motion'
import { personas, type Persona } from '../data/personas'
import PersonaVisual from '../components/PersonaVisual'

export default function PersonaArchive() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Skill Tree / 技能树"
        title="技能树：五条能力线"
        sub="把品牌营销、AI 视觉、Agent 工作流、游戏/IP 理解和内容运营拆成可阅读的能力节点。"
      />
      <div className="mt-16 flex flex-col gap-24 sm:gap-32">
        {personas.map((p, i) => (
          <ArchiveCard key={p.id} persona={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function ArchiveCard({ persona, flip }: { persona: Persona; flip: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${flip ? 'lg:[direction:rtl]' : ''}`}
    >
      {/* visual side */}
      <div className="relative [direction:ltr]">
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-[2rem] glass"
          style={{
            background: `radial-gradient(90% 80% at 50% 12%, ${persona.glow} 0%, rgba(10,12,18,0) 60%)`,
          }}
        >
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute inset-0">
            <PersonaVisual persona={persona} />
          </div>
          {/* index badge */}
          <div className="absolute left-5 top-5 font-mono text-xs uppercase tracking-[0.3em] text-white/55">
            {persona.no} / {persona.name}
          </div>
          {/* gradient floor for text legibility */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent" />
        </div>
      </div>

      {/* info side */}
      <div className="[direction:ltr]">
        <span
          className="inline-block rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.24em]"
          style={{ background: persona.accentSoft, color: persona.accent }}
        >
          {persona.nameEn}
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{persona.gameTitle}</h3>
        <p className="mt-1 text-sm" style={{ color: persona.accent }}>
          {persona.role}
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">{persona.intro}</p>

        {/* capabilities */}
        <div className="mt-7 space-y-3">
          {persona.capabilities.map((c) => (
            <div key={c.title} className="flex gap-3.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: persona.accent }}
              />
              <div>
                <div className="text-sm font-medium text-white/90">{c.title}</div>
                <div className="text-sm text-white/50">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* stats / stack */}
        {persona.stats && (
          <div className="mt-7 grid grid-cols-3 gap-3">
            {persona.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-3 py-3 text-center">
                <div className="font-display text-lg font-bold" style={{ color: persona.accent }}>
                  {s.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-tight text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        )}
        {persona.stack && (
          <div className="mt-6 flex flex-wrap gap-2">
            {persona.stack.map((t) => (
              <span
                key={t}
                className="glass-pill rounded-lg px-2.5 py-1 font-mono text-[11px] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string
  title: string
  sub?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl"
    >
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] accent-text">{kicker}</div>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-white/55">{sub}</p>}
    </motion.div>
  )
}
