'use client'

import { useReveal } from '@/hooks/useReveal'

interface Props {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function RevealWrapper({ children, className = '', delay = 0 }: Props) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
