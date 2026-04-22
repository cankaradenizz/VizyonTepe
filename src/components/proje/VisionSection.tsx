'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

export default function VisionSection() {
  const { tr } = useLang()
  const titleLines = tr('vision_title') as string[]

  return (
    <section className="py-24 md:py-32 bg-[var(--bg)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <RevealWrapper className="relative aspect-[3/4]">
            <Image src="/uploads/FINALScene 23.jpg" alt="Proje Vizyonu" fill
              className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </RevealWrapper>

          <RevealWrapper delay={150}>
            <SectionLabel>{tr('vision_label') as string}</SectionLabel>
            <h2 className="section-title">
              {titleLines[0]}<br />
              <em className="not-italic text-[var(--terra)]">{titleLines[1]}</em>
            </h2>
            <div className="space-y-5 text-[var(--muted)] text-[15px] leading-[1.85] mb-10">
              <p>{tr('vision_p1') as string}</p>
              <p>{tr('vision_p2') as string}</p>
              <p>{tr('vision_p3') as string}</p>
            </div>
            <Link href="/daireler" className="btn-primary">
              {tr('btn_apartments') as string}
            </Link>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
