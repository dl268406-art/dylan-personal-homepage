import type { HTMLAttributes, ReactNode } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  strong?: boolean
  className?: string
}

export default function GlassCard({ children, strong, className = '', ...rest }: Props) {
  return (
    <div
      className={`rounded-3xl ${strong ? 'glass-strong' : 'glass'} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
