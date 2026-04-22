'use client'

import Image from 'next/image'
import { Apartment } from '@/types'
import { useLang } from '@/context/LangContext'

interface Props {
  apt: Apartment
  onClick: () => void
}

export default function ApartmentCard({ apt, onClick }: Props) {
  const { tr } = useLang()

  return (
    <button onClick={onClick}
      className="group bg-white text-left overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={apt.images[0]} alt={apt.type} fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw" />
        {apt.badge && (
          <span className="absolute top-4 left-4 bg-[var(--terra)] text-white
            text-[10px] tracking-[.12em] uppercase px-3 py-1">
            {apt.badge}
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-xl font-light text-[var(--ink)]">{apt.type}</h3>
          <span className="text-[13px] text-[var(--muted)]">
            {apt.area}{apt.areaMax ? `–${apt.areaMax}` : ''} m²
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          {apt.features.slice(0, 3).map((f) => (
            <span key={f} className="text-[11px] text-[var(--muted)] bg-[var(--cream)]
              px-2 py-1 tracking-wide">
              {f}
            </span>
          ))}
        </div>
        <span className="text-[11px] tracking-[.12em] uppercase text-[var(--terra)]
          group-hover:text-[var(--ink)] transition-colors">
          {tr('details') as string} →
        </span>
      </div>
    </button>
  )
}
