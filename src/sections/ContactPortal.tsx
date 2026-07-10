import { motion } from 'framer-motion'
import { Mail, ArrowUpRight } from '../components/icons'
import { personas } from '../data/personas'

const socials = [
  { label: '抖音 Douyin', handle: '@Dylan', href: '#' },
  { label: '小红书 RED', handle: '@Dylan', href: '#' },
  { label: 'B 站 Bilibili', handle: '@Dylan', href: '#' },
  { label: '微信公众号', handle: 'Dylan 创作笔记', href: '#' },
]

const EMAIL = 'Dylan106112@foxmail.com'

export default function ContactPortal() {
  return (
    <section id="credits" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.5rem] glass-strong px-6 py-20 text-center sm:px-12 sm:py-24"
      >
        {/* convergence backdrop: every capability accent bleeding toward the center */}
        <div className="pointer-events-none absolute inset-0">
          {personas.map((p, i) => {
            const angle = (i / personas.length) * Math.PI * 2 - Math.PI / 2
            const x = 50 + Math.cos(angle) * 40
            const y = 42 + Math.sin(angle) * 36
            return (
              <div
                key={p.id}
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(28% 28% at ${x}% ${y}%, ${p.glow} 0%, transparent 70%)`,
                }}
              />
            )
          })}
          <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />
        </div>

        {/* orbiting capability nodes converging on the title */}
        <ConvergenceOrbit />

        <div className="relative">
          <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] accent-text">
            Credits / 制作人员 · Agent 协作作品
          </div>

          {/* kinetic outline headline */}
          <h2 className="relative font-display text-[15vw] font-extrabold leading-[0.92] tracking-tight sm:text-7xl">
            <span className="block text-white">Work with</span>
            <motion.span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(100deg, ${personas
                  .map((p) => p.accent)
                  .join(', ')})`,
                backgroundSize: '200% 100%',
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              Dylan
            </motion.span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base text-white/60">
            多条能力线，一个创作者。
            <br className="hidden sm:block" />
            把好看的 AI 创作，变成可被看见、可被复制、有价值的内容。
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="group mt-10 inline-flex items-center gap-3 rounded-full px-7 py-4 text-base font-medium text-ink-950 transition-transform hover:scale-[1.03]"
            style={{ background: 'var(--accent)', boxShadow: '0 18px 50px -16px var(--glow)' }}
          >
            <Mail className="h-5 w-5" />
            {EMAIL}
          </a>

          {/* socials */}
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group glass rounded-2xl p-4 text-left transition hover:bg-white/5"
              >
                <div className="flex items-center justify-between text-sm font-medium text-white/85">
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/30 transition group-hover:text-white" />
                </div>
                <div className="mt-1 font-mono text-[11px] text-white/40">{s.handle}</div>
              </a>
            ))}
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-white/30">
            社媒链接占位 · 后续替换为真实账号
          </p>
        </div>
      </motion.div>

      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/40 sm:flex-row">
        <span>© {new Date().getFullYear()} Dylan Deng / 邓磊 · New Game Portfolio</span>
        <span className="font-mono uppercase tracking-[0.2em]">Brand × IP × Social × AI</span>
      </footer>
    </section>
  )
}

/** Five capability-colored nodes slowly orbiting and converging. */
function ConvergenceOrbit() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[38%] hidden h-0 w-0 -translate-x-1/2 sm:block">
      {personas.map((p, i) => {
        const angle = (i / personas.length) * 360
        return (
          <motion.span
            key={p.id}
            className="absolute h-2 w-2 rounded-full"
            style={{ background: p.accent, boxShadow: `0 0 12px 2px ${p.glow}` }}
            initial={false}
            animate={{
              x: [
                Math.cos((angle * Math.PI) / 180) * 190,
                Math.cos(((angle + 360) * Math.PI) / 180) * 190,
              ],
              y: [
                Math.sin((angle * Math.PI) / 180) * 120,
                Math.sin(((angle + 360) * Math.PI) / 180) * 120,
              ],
              opacity: [0.3, 0.9, 0.3],
            }}
            transition={{
              duration: 18 + i,
              repeat: Infinity,
              ease: 'linear',
              opacity: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        )
      })}
    </div>
  )
}
