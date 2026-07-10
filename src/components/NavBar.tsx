import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { href: '#hero', label: '主菜单' },
  { href: '#character', label: '人物面板' },
  { href: '#load', label: '读取存档' },
  { href: '#skills', label: '技能树' },
  { href: '#works', label: '任务成就' },
  { href: '#credits', label: '制作人员' },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [past, setPast] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // hide the global nav over the hero — the game HUD owns that screen
      setPast(window.scrollY > window.innerHeight * 0.72)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={false}
      animate={{ y: past ? 0 : -90, opacity: past ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      style={{ pointerEvents: past ? 'auto' : 'none' }}
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-6 ${
          scrolled ? 'glass-pill' : 'border border-transparent'
        }`}
      >
        <a href="#hero" className="flex items-center gap-2.5">
          <span
            className="grid h-7 w-7 place-items-center rounded-full text-[13px] font-bold text-ink-950"
            style={{ background: 'var(--accent)' }}
          >
            D
          </span>
          <span className="font-display text-sm font-semibold tracking-wide">Dylan Deng</span>
        </a>

        {/* desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.slice(1).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-sm text-white/65 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#credits"
            className="ml-2 rounded-full px-4 py-1.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03]"
            style={{ background: 'var(--accent)' }}
          >
            合作
          </a>
        </div>

        {/* mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-full glass-pill md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full bg-white transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`}
            />
            <span
              className={`absolute left-0 top-[5px] h-[1.5px] w-full bg-white transition-opacity ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-white transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </nav>

      {/* mobile sheet */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute inset-x-4 top-20 flex flex-col gap-1 rounded-3xl p-3 md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base text-white/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  )
}
