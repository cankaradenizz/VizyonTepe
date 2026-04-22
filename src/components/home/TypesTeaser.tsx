'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'
import { apartments } from '@/lib/apartments'

const featured = apartments.filter((a, _, arr) =>
  ['1+1', '2+1', '3+1'].includes(a.type)
).filter((a, i, arr) => {
  const seen = arr.slice(0, i).map(x => x.type)
  return !seen.includes(a.type)
})

export default function TypesTeaser() {
  const { lang, tr } = useLang()
  const titleLines = tr('types_title') as string[]

  return (
    <section className="py-24 md:py-32 bg-[var(--bg)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <RevealWrapper className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <SectionLabel>{tr('types_label') as string}</SectionLabel>
            <h2 className="section-title mb-0">
              {titleLines[0]}<br />{titleLines[1]}
            </h2>
          </div>
          <Link href="/daireler" className="btn-outline self-start md:self-auto flex-shrink-0">
            {tr('details') as string}
          </Link>
        </RevealWrapper>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((apt, i) => (
            <RevealWrapper key={apt.id} delay={i * 100}
              className="group bg-white overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={apt.images[0]} alt={apt.type} fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 33vw" />
                {apt.badge && (
                  <span className="absolute top-4 left-4 bg-[var(--terra)] text-white
                    text-[10px] tracking-[.12em] uppercase px-3 py-1">
                    {apt.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-xl font-light text-[var(--ink)]">{apt.type}</h3>
                  <span className="text-[13px] text-[var(--muted)]">
                    {apt.area}{apt.areaMax ? `–${apt.areaMax}` : ''} m²
                  </span>
                </div>
                <Link href="/daireler"
                  className="text-[11px] tracking-[.12em] uppercase text-[var(--terra)]
                    hover:text-[var(--ink)] transition-colors">
                  {tr('details') as string} →
                </Link>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
