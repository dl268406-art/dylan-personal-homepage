import { useState } from 'react'
import { motion } from 'framer-motion'
import { experience } from '../data/experience'
import { personas, getPersona, type PersonaId } from '../data/personas'
import { SectionHeading } from './PersonaArchive'

export default function ExperienceMatrix() {
  // hovered row index, or hovered persona column id — drives the cross-highlight
  const [row, setRow] = useState<number | null>(null)
  const [col, setCol] = useState<PersonaId | null>(null)

  return (
    <section id="load" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Load Data / 读取存档"
        title="经历供能矩阵"
        sub="每段经历都在为某几个能力模块供能。把鼠标放到行或列上，看平台、游戏、IP、品牌项目如何连接到现在的 Dylan。"
      />

      {/* ---------- desktop: true matrix ---------- */}
      <div className="mt-14 hidden md:block">
        <div className="overflow-hidden rounded-[2rem] glass">
          {/* header: persona columns */}
          <div
            className="grid items-stretch border-b border-white/10"
            style={{ gridTemplateColumns: `minmax(220px,1.4fr) repeat(${personas.length}, 1fr)` }}
          >
            <div className="flex items-end p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/35">
                来源 \ 能力
              </span>
            </div>
            {personas.map((p) => {
              const active = col === p.id
              return (
                <button
                  key={p.id}
                  onMouseEnter={() => setCol(p.id)}
                  onMouseLeave={() => setCol(null)}
                  className="relative flex flex-col items-center gap-1.5 p-4 text-center transition-colors"
                  style={{ background: active ? p.tint : 'transparent' }}
                >
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full font-mono text-[11px] font-bold transition-transform"
                    style={{
                      background: p.accentSoft,
                      color: p.accent,
                      transform: active ? 'scale(1.18)' : 'scale(1)',
                    }}
                  >
                    {p.no}
                  </span>
                  <span
                    className="text-[11px] font-medium leading-tight transition-colors"
                    style={{ color: active ? p.accent : 'rgba(255,255,255,0.55)' }}
                  >
                    {p.gameTitle}
                  </span>
                  {/* column beam */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-full h-[420px] transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(to bottom, ${p.glow}, transparent 70%)`,
                      opacity: active ? 1 : 0,
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* rows: experiences */}
          {experience.map((node, r) => {
            const rowActive = row === r
            return (
              <div
                key={node.org}
                onMouseEnter={() => setRow(r)}
                onMouseLeave={() => setRow(null)}
                className="grid items-stretch border-b border-white/[0.06] transition-colors last:border-0"
                style={{
                  gridTemplateColumns: `minmax(220px,1.4fr) repeat(${personas.length}, 1fr)`,
                  background: rowActive ? 'rgba(255,255,255,0.03)' : 'transparent',
                }}
              >
                {/* source label */}
                <div className="flex flex-col justify-center p-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-base font-bold text-white">{node.org}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                      {node.period}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[13px] text-white/55">{node.role}</div>
                  <p
                    className="grid text-[12.5px] leading-relaxed text-white/45 transition-all duration-300"
                    style={{
                      gridTemplateRows: rowActive ? '1fr' : '0fr',
                      opacity: rowActive ? 1 : 0,
                      marginTop: rowActive ? 8 : 0,
                    }}
                  >
                    <span className="overflow-hidden">{node.feeds}</span>
                  </p>
                </div>

                {/* persona cells */}
                {personas.map((p) => {
                  const powered = node.powers.includes(p.id)
                  const lit = powered && (rowActive || col === p.id || (row === null && col === null))
                  const dim = !powered
                  return (
                    <div
                      key={p.id}
                      className="relative grid place-items-center p-4"
                      style={{ background: col === p.id ? p.tint : 'transparent' }}
                    >
                      {powered ? (
                        <span className="relative grid place-items-center">
                          {/* pulse ring when its row or column is active */}
                          {(rowActive || col === p.id) && (
                            <motion.span
                              className="absolute h-9 w-9 rounded-full"
                              style={{ border: `1px solid ${p.accent}` }}
                              initial={{ scale: 0.6, opacity: 0.8 }}
                              animate={{ scale: 1.5, opacity: 0 }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                            />
                          )}
                          <span
                            className="h-3.5 w-3.5 rounded-full transition-all duration-300"
                            style={{
                              background: p.accent,
                              boxShadow: lit ? `0 0 16px 2px ${p.glow}` : 'none',
                              transform: rowActive || col === p.id ? 'scale(1.25)' : 'scale(1)',
                            }}
                          />
                        </span>
                      ) : (
                        <span
                          className="h-1 w-1 rounded-full bg-white/10 transition-opacity"
                          style={{ opacity: dim && (rowActive || col === p.id) ? 0.25 : 0.5 }}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" /> = 供能 ·
          <span className="h-1 w-1 rounded-full bg-white/20" /> = 无关
        </div>
      </div>

      {/* ---------- mobile: stacked cards with power dots ---------- */}
      <div className="mt-12 space-y-4 md:hidden">
        {experience.map((node, i) => (
          <motion.div
            key={node.org}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="rounded-3xl glass p-5"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg font-bold">{node.org}</h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                {node.period}
              </span>
            </div>
            <div className="mt-0.5 text-[13px] text-white/60">{node.role}</div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">{node.feeds}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">powers</span>
              {node.powers.map((id) => {
                const p = getPersona(id)
                return (
                  <span
                    key={id}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{ background: p.accentSoft, color: p.accent }}
                  >
                    {p.gameTitle}
                  </span>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
