'use client'

import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'

export default function CtaBand() {
  const { tr } = useLang()
  const titleLines = tr('cta_title') as string[]

  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-[var(--charcoal)]">
      <div className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/uploads/FINALScene 54.jpg)' }} />
      <div className="relative z-10 max-w-[1392px] mx-auto px-8 md:px-14 text-center">
        <RevealWrapper>
          <h2 className="font-serif text-white font-light leading-[1.15] mb-6"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}>
            {titleLines[0]}<br />
            <em style={{ fontStyle: 'italic', color: 'var(--terra-light)' }}>{titleLines[1]}</em>
          </h2>
          <p className="text-white/50 text-[15px] mb-10 max-w-md mx-auto">
            {tr('cta_sub') as string}
          </p>
          <Link href="/iletisim" className="btn-primary">
            {tr('cta_btn') as string}
          </Link>
        </RevealWrapper>
      </div>
    </section>
  )
}
