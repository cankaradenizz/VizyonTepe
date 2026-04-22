'use client'

import Image from 'next/image'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const items = [
  { src: '/uploads/FINALScene%2030.jpg', labelTr: 'Yüzme Havuzu', labelEn: 'Swimming Pool' },
  { src: '/uploads/FINALScene%2031.jpg', labelTr: 'Ortak Alan',   labelEn: 'Common Area' },
  { src: '/uploads/FINALScene%2029.jpg', labelTr: 'Spor Sahası',  labelEn: 'Sports Court' },
  { src: '/uploads/FINALScene%2028.jpg', labelTr: 'Peyzaj',       labelEn: 'Landscaping' },
]

export default function HighlightsSection() {
  const { lang, tr } = useLang()
  const titleLines = tr('highlights_title') as string[]

  return (
    <section className="py-24 md:py-32 bg-[var(--cream)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <RevealWrapper className="text-center mb-16">
          <SectionLabel>{tr('highlights_label') as string}</SectionLabel>
          <h2 className="section-title">
            {titleLines[0]}<br />{titleLines[1]}
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {items.map((item, i) => (
            <RevealWrapper key={item.src} delay={i * 60}
              className="relative overflow-hidden aspect-[4/3] group">
              <Image src={item.src} alt={lang === 'tr' ? item.labelTr : item.labelEn}
                fill className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width:768px) 50vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 text-white text-[11px] tracking-[.12em] uppercase">
                {lang === 'tr' ? item.labelTr : item.labelEn}
              </p>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
