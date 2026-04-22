'use client'

import Link from 'next/link'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

export default function ArchitectQuote() {
  const { tr } = useLang()

  return (
    <section className="py-24 md:py-32 bg-[var(--charcoal)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <RevealWrapper className="max-w-2xl mx-auto text-center">
          <SectionLabel>{tr('design_label') as string}</SectionLabel>
          <blockquote className="font-serif text-white font-light leading-[1.65] mb-8"
            style={{ fontSize: 'clamp(20px, 2.5vw, 30px)' }}>
            "{tr('arch_quote') as string}"
          </blockquote>
          <p className="text-[var(--terra-light)] text-[11px] tracking-[.15em] uppercase mb-12">
            — {tr('arch_author') as string}
          </p>
          <Link href="/galeri" className="btn-ghost">
            {tr('btn_gallery') as string}
          </Link>
        </RevealWrapper>
      </div>
    </section>
  )
}
