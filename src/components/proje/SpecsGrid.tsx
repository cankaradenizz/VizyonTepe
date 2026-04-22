'use client'

import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const specs = [
  { tr: 'A ve B olmak üzere 2 blok',        en: '2 blocks — A and B' },
  { tr: 'Toplam 90 daire',                   en: '90 total apartments' },
  { tr: '1+1, 2+1, 3+1 daire tipleri',       en: '1+1, 2+1, 3+1 apartment types' },
  { tr: 'Net alan: 56–125 m²',               en: 'Net area: 56–125 m²' },
  { tr: 'Zemin katta ticari alanlar',         en: 'Ground-floor commercial units' },
  { tr: 'Kapalı otopark',                    en: 'Underground car park' },
  { tr: 'Yüzme havuzu ve jakuzi',            en: 'Swimming pool & jacuzzi' },
  { tr: 'Basketbol sahası',                  en: 'Basketball court' },
  { tr: 'Çocuk oyun parkı',                  en: "Children's playground" },
  { tr: 'Mermer zemin ve premium kaplama',   en: 'Marble floors & premium finishes' },
  { tr: 'Akıllı kapı kilit sistemi',         en: 'Smart door lock system' },
  { tr: 'Video interkom',                    en: 'Video intercom' },
]

export default function SpecsGrid() {
  const { lang, tr } = useLang()
  const titleLines = tr('specs_title') as string[]

  return (
    <section className="py-24 md:py-32 bg-[var(--cream)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <RevealWrapper className="text-center mb-16">
          <SectionLabel>{tr('specs_label') as string}</SectionLabel>
          <h2 className="section-title">{titleLines[0]}<br />{titleLines[1]}</h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-[var(--ink)]/8">
          {specs.map((s, i) => (
            <RevealWrapper key={i} delay={i * 40}
              className="bg-[var(--cream)] p-6 flex items-center gap-4">
              <div className="w-1.5 h-1.5 bg-[var(--terra)] flex-shrink-0" />
              <span className="text-[14px] text-[var(--ink)]">
                {lang === 'tr' ? s.tr : s.en}
              </span>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
