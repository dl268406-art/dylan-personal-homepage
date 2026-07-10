import { motion } from 'framer-motion'
import type { Persona } from '../data/personas'

interface Props {
  persona: Persona
  /** parallax offset in px, supplied by the hero mouse tracker */
  parallax?: { x: number; y: number }
  priority?: boolean
  /** focal point for object-position, defaults to center */
  objectPosition?: string
}

/**
 * Cinematic persona scene. Fills its (relative, overflow-hidden) parent with
 * the dropped-in image as a cover layer + subtle parallax. Falls back to a
 * premium gradient silhouette when the image is missing, so nothing breaks.
 */
export default function PersonaVisual({
  persona,
  parallax = { x: 0, y: 0 },
  priority,
  objectPosition = 'center',
}: Props) {
  if (!persona.image) return <Placeholder persona={persona} />

  return (
    <motion.img
      src={persona.image}
      alt={`${persona.nameEn} — ${persona.nameCn}`}
      loading={priority ? 'eager' : 'lazy'}
      draggable={false}
      className="absolute inset-0 h-full w-full select-none object-cover"
      style={{ objectPosition }}
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 1, scale: 1.06, x: parallax.x, y: parallax.y }}
      transition={{
        opacity: { duration: 0.8 },
        scale: { duration: 0.8 },
        x: { type: 'spring', stiffness: 60, damping: 18, mass: 0.6 },
        y: { type: 'spring', stiffness: 60, damping: 18, mass: 0.6 },
      }}
    />
  )
}

/** Abstract gradient silhouette — stands in for a missing persona render. */
function Placeholder({ persona }: { persona: Persona }) {
  return (
    <div className="absolute inset-0 flex items-end justify-center">
      <div
        className="pointer-events-none absolute bottom-[8%] left-1/2 h-40 w-[78%] -translate-x-1/2 rounded-[50%] blur-3xl"
        style={{ background: persona.glow }}
      />
      <svg
        viewBox="0 0 320 460"
        className="relative z-10 h-[84%] w-auto animate-float"
        style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.55))' }}
        aria-hidden
      >
        <defs>
          <linearGradient id={`pv-${persona.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={persona.accent} stopOpacity="0.95" />
            <stop offset="55%" stopColor={persona.accent} stopOpacity="0.32" />
            <stop offset="100%" stopColor={persona.accent} stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id={`pv-head-${persona.id}`} cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor={persona.accent} stopOpacity="0.4" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="96" r="58" fill={`url(#pv-head-${persona.id})`} />
        <path
          d="M58 460 C58 320 96 232 160 232 C224 232 262 320 262 460 Z"
          fill={`url(#pv-${persona.id})`}
        />
      </svg>
    </div>
  )
}
