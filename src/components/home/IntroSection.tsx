'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

export default function IntroSection() {
  const { tr } = useLang()
  const titleLines = tr('intro_title') as string[]

  const features = [
    { titleKey: 'feat1_title', descKey: 'feat1_desc' },
    { titleKey: 'feat2_title', descKey: 'feat2_desc' },
    { titleKey: 'feat3_title', descKey: 'feat3_desc' },
  ] as const

  return (
    <section className="py-24 md:py-32 bg-[var(--bg)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <RevealWrapper>
            <SectionLabel>{tr('intro_label') as string}</SectionLabel>
            <h2 className="section-title">
              {titleLines[0]}<br /><em className="not-italic text-[var(--terra)]">{titleLines[1]}</em>
            </h2>
            <p className="text-[var(--muted)] text-[15px] leading-[1.85] mb-10">
              {tr('intro_body') as string}
            </p>
            <div className="space-y-6 mb-10">
              {features.map((f, i) => (
                <RevealWrapper key={f.titleKey} delay={i * 80}>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-[var(--terra)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-[var(--terra)]" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-medium tracking-wide text-[var(--ink)] mb-1">
                        {tr(f.titleKey) as string}
                      </h3>
                      <p className="text-[var(--muted)] text-[13px]">
                        {tr(f.descKey) as string}
                      </p>
                    </div>
                  </div>
                </RevealWrapper>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/proje" className="btn-primary">{tr('btn_project') as string}</Link>
              <Link href="/iletisim" className="btn-outline">{tr('btn_contact') as string}</Link>
            </div>
          </RevealWrapper>

          {/* Image */}
          <RevealWrapper delay={200} className="relative aspect-[4/5]">
            <Image src="/uploads/FINALScene 40.jpg" alt="Vizyon Tepe" fill
              className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
            <div className="absolute inset-0 border border-white/20 m-4 pointer-events-none" />
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
