import { motion } from 'framer-motion'
import { SectionHeading } from './PersonaArchive'
import { personas, getPersona } from '../data/personas'
import { Download, MapPin } from 'lucide-react'

const attributes = [
  { label: '品牌营销', en: 'BRAND', value: 95, id: 'brand' as const },
  { label: 'AI 视觉', en: 'AI VISUAL', value: 92, id: 'ai' as const },
  { label: '内容运营', en: 'CONTENT', value: 90, id: 'real' as const },
  { label: '游戏 / IP', en: 'GAME IP', value: 90, id: 'cyber' as const },
  { label: 'Agent 自动化', en: 'AGENT', value: 88, id: 'code' as const },
]

const coreStats = [
  { value: '5 年', label: '内容 / 营销经验' },
  { value: '30+', label: '落地项目' },
  { value: '2 亿+', label: '项目曝光' },
  { value: '100+', label: '爆款内容' },
]

const profile = [
  { k: '称号', v: 'Brand × IP × Social × AI Creator' },
  { k: '坐标', v: '广州 · 深圳' },
  { k: '定位', v: '个人 AI 创作者 IP' },
  { k: '阵营', v: '品牌营销 / 自媒体 / Agent 工作流' },
]

export default function CharacterPanel() {
  const real = getPersona('real')
  return (
    <section id="character" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Character / 人物面板"
        title="角色信息"
        sub="主角本体的基础档案。先认识真实的 Dylan，再进入他的技能树与任务存档。"
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* ---- left: avatar render card ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] glass"
        >
          <div className="relative aspect-[4/5] sm:aspect-auto sm:h-full">
            {real.image && (
              <img
                src={real.image}
                alt="Dylan Deng / 邓磊"
                className="h-full w-full object-cover"
                style={{ objectPosition: 'center 20%' }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
            {/* HUD corner */}
            <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.3em] accent-text">
              MAIN BODY · LV.MAX
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
                Dylan Deng
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold">邓磊</h3>
              <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/65">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                广州 · 深圳
              </div>
            </div>
          </div>
        </motion.div>

        {/* ---- right: stats sheet ---- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          {/* profile rows */}
          <div className="rounded-[2rem] glass p-6 sm:p-7">
            <p className="text-[15px] leading-relaxed text-white/70">
              Dylan Deng / 邓磊。5 年互联网、游戏、品牌营销与内容运营经验，一个把营销直觉与 AI
              创作能力长在一起的个人创作者。把本人出镜、热门 IP 与情绪价值，做成可被看见、可被复制的内容资产。
            </p>
            <div className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {profile.map((p) => (
                <div key={p.k} className="flex items-baseline gap-3 border-b border-white/[0.06] pb-2.5">
                  <span className="w-10 shrink-0 font-mono text-[11px] uppercase tracking-wider text-white/35">
                    {p.k}
                  </span>
                  <span className="text-[13.5px] text-white/80">{p.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* attribute bars */}
          <div className="rounded-[2rem] glass p-6 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-white/90">属性能力值</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
                ATTRIBUTES
              </span>
            </div>
            <div className="space-y-3.5">
              {attributes.map((a, i) => {
                const p = getPersona(a.id)
                return (
                  <div key={a.label} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-[13px] text-white/75">{a.label}</span>
                    <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${a.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{ background: p.accent, boxShadow: `0 0 12px ${p.glow}` }}
                      />
                    </span>
                    <span className="w-8 shrink-0 text-right font-mono text-[12px]" style={{ color: p.accent }}>
                      {a.value}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* core numbers + resume */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              {coreStats.map((s) => (
                <div key={s.label} className="rounded-2xl glass px-4 py-3 text-center">
                  <div className="font-display text-xl font-bold accent-text">{s.value}</div>
                  <div className="mt-0.5 text-[11px] leading-tight text-white/50">{s.label}</div>
                </div>
              ))}
            </div>
            <a
              href="#load"
              className="group flex items-center justify-center gap-2.5 rounded-2xl py-4 font-medium text-ink-950 transition-transform hover:scale-[1.02]"
              style={{ background: 'var(--accent)' }}
            >
              <Download className="h-5 w-5" />
              查看完整存档 / 经历
            </a>
          </div>
        </motion.div>
      </div>

      {/* form lineup teaser */}
      <div className="mt-10 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
          关键能力线
        </span>
        {personas.map((p) => (
          <a
            key={p.id}
            href="#skills"
            className="rounded-full px-3 py-1.5 text-[12px] font-medium transition hover:scale-105"
            style={{ background: p.accentSoft, color: p.accent }}
          >
            {p.gameTitle}
          </a>
        ))}
      </div>
    </section>
  )
}
