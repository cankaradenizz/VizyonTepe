'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/context/LangContext'

const pages = [
  { href: '/',         key: 0 },
  { href: '/proje',    key: 1 },
  { href: '/daireler', key: 2 },
  { href: '/tur',      key: 3 },
  { href: '/galeri',   key: 4 },
  { href: '/konum',    key: 5 },
  { href: '/iletisim', key: 6 },
]

export default function Footer() {
  const { tr } = useLang()
  const navLabels = tr('nav') as string[]

  return (
    <footer className="bg-[var(--charcoal)] text-white/60">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image src="/uploads/logo2.png" alt="Vizyon Tepe" width={120} height={38}
                style={{ objectFit: 'contain', height: 38, width: 'auto' }} />
            </Link>
            <p className="text-[13px] leading-relaxed max-w-xs">
              {tr('footer_desc') as string}
            </p>
            <div className="mt-8 flex gap-6 text-center">
              {[
                { value: '90', label: tr('stat_units') as string },
                { value: '2', label: 'Blok' },
                { value: '3', label: tr('stat_types') as string },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-light text-white">{s.value}</div>
                  <div className="text-[10px] tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-[10px] tracking-[.2em] uppercase text-white mb-5">
              {tr('footer_pages') as string}
            </h3>
            <ul className="space-y-2">
              {pages.map((p, i) => (
                <li key={p.href}>
                  <Link href={p.href}
                    className="text-[13px] hover:text-white transition-colors">
                    {navLabels[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] tracking-[.2em] uppercase text-white mb-5">
              {tr('footer_contact') as string}
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <a href="tel:+905337785886" className="hover:text-white transition-colors">
                  +90 533 778 58 86
                </a>
              </li>
              <li>
                <a href="mailto:satis@vizyontepeevleri.com" className="hover:text-white transition-colors">
                  satis@vizyontepeevleri.com
                </a>
              </li>
              <li className="leading-relaxed">
                İstasyon Mah.<br />
                Çerkezköy, Tekirdağ
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px]">{tr('footer_copy') as string}</p>
          <div className="flex gap-1 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--terra-light)]" />
            <span className="text-[11px] ml-1">Çerkezköy · İstasyon</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
