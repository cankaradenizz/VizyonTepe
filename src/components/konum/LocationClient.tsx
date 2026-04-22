'use client'

import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const MAPS_EMBED = 'https://maps.google.com/maps?q=41.269920,28.012077&output=embed'
const MAPS_LINK  = 'https://maps.google.com/?q=41.269920,28.012077'

const nearbyTr = [
  { label: 'Çerkezköy Tren İstasyonu', dist: '~5 dk yürüyüş' },
  { label: 'Devlet Hastanesi',          dist: '~8 dk' },
  { label: 'Alışveriş Merkezi',         dist: '~10 dk' },
  { label: 'İlkokul & Ortaokul',        dist: '~5 dk' },
  { label: 'Şehir Merkezi',             dist: '~5 dk araç' },
  { label: 'İstanbul (E-5 / TEM)',      dist: '~60 dk araç' },
]

const nearbyEn = [
  { label: 'Çerkezköy Train Station', dist: '~5 min walk' },
  { label: 'State Hospital',           dist: '~8 min' },
  { label: 'Shopping Mall',            dist: '~10 min' },
  { label: 'Primary & Secondary School', dist: '~5 min' },
  { label: 'Town Centre',              dist: '~5 min by car' },
  { label: 'Istanbul (E-5 / TEM)',     dist: '~60 min by car' },
]

const transportTr = [
  { icon: '→', label: 'Tren', desc: "Çerkezköy Garı'na yürüme mesafesinde. İstanbul bağlantılı." },
  { icon: '→', label: 'Otobüs', desc: 'Toplu taşıma duraklarına yakın konum.' },
  { icon: '→', label: 'Araç', desc: 'E-5 ve TEM otoyoluna kolay erişim.' },
]

const transportEn = [
  { icon: '→', label: 'Train', desc: 'Walking distance to Çerkezköy Station. Istanbul connections.' },
  { icon: '→', label: 'Bus', desc: 'Close to public bus stops.' },
  { icon: '→', label: 'Car', desc: 'Easy access to the E-5 and TEM motorways.' },
]

export default function LocationClient() {
  const { lang, tr } = useLang()
  const nearby   = lang === 'tr' ? nearbyTr   : nearbyEn
  const transport = lang === 'tr' ? transportTr : transportEn
  const addrLines  = tr('address_title') as string[]
  const nearbyLines = tr('nearby_title') as string[]
  const transLines  = tr('transport_title') as string[]

  return (
    <>
      {/* Map + Address */}
      <section className="py-24 bg-[var(--bg)]">
        <div className="max-w-[1392px] mx-auto px-8 md:px-14">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <RevealWrapper>
              <SectionLabel>{tr('address_label') as string}</SectionLabel>
              <h2 className="section-title">
                {addrLines[0]}<br />
                <em className="not-italic text-[var(--terra)]">{addrLines[1]}</em>
              </h2>
              <p className="text-[var(--muted)] text-[15px] leading-relaxed mb-8">
                {tr('address_body') as string}
              </p>
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer"
                className="btn-primary">
                {tr('directions') as string}
              </a>
            </RevealWrapper>

            <RevealWrapper delay={200}
              className="relative h-[400px] overflow-hidden">
              <iframe src={MAPS_EMBED}
                className="absolute inset-0 w-full h-full border-0"
                title="Konum" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin" />
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Nearby */}
      <section className="py-24 bg-[var(--cream)]">
        <div className="max-w-[1392px] mx-auto px-8 md:px-14">
          <RevealWrapper className="mb-14">
            <SectionLabel>{tr('nearby_label') as string}</SectionLabel>
            <h2 className="section-title">
              {nearbyLines[0]}<br />{nearbyLines[1]}
            </h2>
          </RevealWrapper>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-[var(--ink)]/8">
            {nearby.map((n, i) => (
              <RevealWrapper key={n.label} delay={i * 40}
                className="bg-[var(--cream)] p-6 flex items-start gap-4">
                <div className="w-1.5 h-1.5 bg-[var(--terra)] flex-shrink-0 mt-2" />
                <div>
                  <p className="text-[14px] font-medium text-[var(--ink)]">{n.label}</p>
                  <p className="text-[12px] text-[var(--muted)] mt-1">{n.dist}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Transport */}
      <section className="py-24 bg-[var(--bg)]">
        <div className="max-w-[1392px] mx-auto px-8 md:px-14">
          <RevealWrapper className="mb-14">
            <SectionLabel>{tr('transport_label') as string}</SectionLabel>
            <h2 className="section-title">
              {transLines[0]}<br />{transLines[1]}
            </h2>
          </RevealWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {transport.map((t, i) => (
              <RevealWrapper key={t.label} delay={i * 80}
                className="p-8 bg-[var(--charcoal)] text-white">
                <h3 className="text-[13px] tracking-[.12em] uppercase text-[var(--terra-light)] mb-3">
                  {t.label}
                </h3>
                <p className="text-white/60 text-[14px] leading-relaxed">{t.desc}</p>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
