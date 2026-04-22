'use client'

import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { apartments } from '@/lib/apartments'
import { Apartment } from '@/types'
import ApartmentCard from './ApartmentCard'
import ApartmentModal from './ApartmentModal'
import RevealWrapper from '@/components/ui/RevealWrapper'

type Filter = 'all' | '1+1' | '2+1' | '3+1'

export default function ApartmentsClient() {
  const { tr } = useLang()
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState<Apartment | null>(null)

  const filtered = filter === 'all' ? apartments : apartments.filter(a => a.type === filter)

  return (
    <>
      {/* Filter bar */}
      <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-10 flex flex-col sm:flex-row
        items-start sm:items-center justify-between gap-4 border-b border-[var(--cream)]">
        <div className="flex gap-2 flex-wrap">
          {(['all', '1+1', '2+1', '3+1'] as Filter[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-[11px] tracking-[.1em] uppercase transition-colors
                ${filter === f
                  ? 'bg-[var(--terra)] text-white'
                  : 'bg-[var(--cream)] text-[var(--muted)] hover:text-[var(--ink)]'}`}>
              {f === 'all' ? tr('filter_all') as string : f}
            </button>
          ))}
        </div>
        <span className="text-[12px] text-[var(--muted)] tracking-wide">
          {tr('filter_meta') as string}
        </span>
      </div>

      {/* Grid */}
      <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((apt, i) => (
            <RevealWrapper key={apt.id} delay={i * 60}>
              <ApartmentCard apt={apt} onClick={() => setSelected(apt)} />
            </RevealWrapper>
          ))}
        </div>
      </div>

      <ApartmentModal apt={selected} onClose={() => setSelected(null)} />
    </>
  )
}
