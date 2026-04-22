'use client'

import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/context/LangContext'

function CountUp({ target, duration = 1400 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setValue(Math.round(ease * target))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        obs.disconnect()
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return <span ref={ref}>{value}</span>
}

export default function StatsBar() {
  const { tr } = useLang()

  const stats = [
    { numeric: 90,  display: null,            label: tr('stat_units') as string },
    { numeric: null, display: 'A + B',        label: tr('stat_blocks') as string },
    { numeric: null, display: '56–125 m²',    label: tr('stat_sizes') as string },
    { numeric: null, display: '1+1 · 2+1 · 3+1', label: tr('stat_types') as string },
  ]

  return (
    <div className="bg-[var(--charcoal)] text-white border-t border-white/5">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {stats.map((s, i) => (
            <div key={s.label}
              className="px-6 first:pl-0 last:pr-0 py-8 animate-count-up"
              style={{ animationDelay: `${i * 120}ms` }}>
              <div className="text-3xl md:text-4xl font-light mb-2 tracking-tight">
                {s.numeric != null
                  ? <><CountUp target={s.numeric} /><span className="text-[var(--terra-light)]">+</span></>
                  : <span>{s.display}</span>
                }
              </div>
              <div className="text-[10px] tracking-[.18em] uppercase text-white/35">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
