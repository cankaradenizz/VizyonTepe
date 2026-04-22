'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useLang } from '@/context/LangContext'

const navItems = [
  { href: '/',         key: 0 },
  { href: '/proje',    key: 1 },
  { href: '/daireler', key: 2 },
  { href: '/tur',      key: 3 },
  { href: '/galeri',   key: 4 },
  { href: '/konum',    key: 5 },
  { href: '/iletisim', key: 6 },
]

export default function Nav() {
  const { lang, setLang, tr } = useLang()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const navLabels = tr('nav') as string[]
  const isHero = ['/', '/proje', '/daireler', '/galeri', '/tur', '/konum', '/iletisim'].includes(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = scrolled || !isHero
    ? 'bg-[var(--charcoal)] shadow-lg'
    : 'bg-transparent'

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
           style={{ height: 76 }}>
        <div className="max-w-[1392px] mx-auto px-4 sm:px-8 lg:px-14 h-full flex items-center justify-between gap-2">

          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0" style={{ height: 36 }}>
            <Image src="/uploads/logo2.png" alt="Vizyon Tepe"
              width={110} height={36}
              style={{ objectFit: 'contain', height: 36, width: 'auto' }} priority />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0">
            {navItems.map((item, i) => (
              <Link key={item.href} href={item.href}
                className={`px-4 py-1 text-[11px] tracking-[.1em] uppercase transition-colors duration-200
                  ${pathname === item.href
                    ? 'text-[var(--terra-light)]'
                    : 'text-white/70 hover:text-white'}`}>
                {navLabels[i]}
              </Link>
            ))}
          </div>

          {/* Right: lang + CTA + burger */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="hidden md:flex items-center gap-1">
              {(['tr', 'en'] as const).map(l => (
                <button key={l} onClick={() => setLang(l)}
                  className={`px-2 py-1 text-[11px] tracking-widest uppercase transition-colors
                    ${lang === l ? 'text-[var(--terra-light)]' : 'text-white/40 hover:text-white/70'}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <Link href="/iletisim"
              className="hidden md:flex btn-primary !py-1.5 !px-4 text-[10px]">
              {tr('cta') as string}
            </Link>
            <button onClick={() => setOpen(!open)}
              className="lg:hidden flex flex-col gap-[5px] p-2 ml-1"
              aria-label="Menü">
              <span className={`block w-5 h-px bg-white transition-all ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
              <span className={`block w-5 h-px bg-white transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-white transition-all ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 flex flex-col bg-[var(--charcoal)] transition-all duration-300
        ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ paddingTop: 76 }}>
        <div className="flex flex-col p-8 gap-2">
          {navItems.map((item, i) => (
            <Link key={item.href} href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-[13px] tracking-[.1em] uppercase text-white/70 hover:text-white
                border-b border-white/5 transition-colors">
              {navLabels[i]}
            </Link>
          ))}
          <div className="flex gap-3 mt-6">
            {(['tr', 'en'] as const).map(l => (
              <button key={l} onClick={() => { setLang(l); setOpen(false) }}
                className={`px-3 py-1 text-[11px] tracking-widest uppercase border transition-colors
                  ${lang === l ? 'border-[var(--terra-light)] text-[var(--terra-light)]' : 'border-white/20 text-white/40'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
