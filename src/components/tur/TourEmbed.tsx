'use client'

import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const TOUR_URL = 'https://app.cloudpano.com/tours/k2Bwm_q9p'

export default function TourEmbed() {
  const { tr } = useLang()
  const titleLines = tr('tur_how_title') as string[]

  const howItems = [
    { titleKey: 'how1_title', descKey: 'how1_desc' },
    { titleKey: 'how2_title', descKey: 'how2_desc' },
    { titleKey: 'how3_title', descKey: 'how3_desc' },
  ] as const

  return (
    <>
      {/* Iframe */}
      <section className="bg-[var(--charcoal)]">
        <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-16">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={TOUR_URL}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
              sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-fullscreen"
              title="Vizyon Tepe 360° Sanal Tur"
            />
          </div>
        </div>
      </section>

      {/* How to section */}
      <section className="py-24 bg-[var(--bg)]">
        <div className="max-w-[1392px] mx-auto px-8 md:px-14">
          <RevealWrapper className="text-center mb-16">
            <SectionLabel>{tr('tur_how_label') as string}</SectionLabel>
            <h2 className="section-title">
              {titleLines[0]}<br />{titleLines[1]}
            </h2>
          </RevealWrapper>
          <div className="grid md:grid-cols-3 gap-8">
            {howItems.map((item, i) => (
              <RevealWrapper key={item.titleKey} delay={i * 80}
                className="text-center p-8 bg-[var(--cream)]">
                <div className="w-10 h-10 bg-[var(--terra)]/10 mx-auto mb-6 flex items-center justify-center">
                  <span className="text-[var(--terra)] font-light text-lg">{i + 1}</span>
                </div>
                <h3 className="text-[15px] font-medium text-[var(--ink)] mb-3">
                  {tr(item.titleKey) as string}
                </h3>
                <p className="text-[var(--muted)] text-[13px] leading-relaxed">
                  {tr(item.descKey) as string}
                </p>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
