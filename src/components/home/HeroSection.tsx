'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/context/LangContext'

const SLIDES = [
  "/uploads/SALONScene%201.jpg",
  "/uploads/FINALScene%2030.jpg",
  "/uploads/OTURMAODASIScene%202.jpg",
  "/uploads/FINALScene%2040.jpg",
]

const TICKER_ITEMS = [
  'Vizyon Tepe', 'A + B Blok', 'Çerkezköy', '56–125 m²',
  'Premium Yaşam', 'İstasyon Mah.', '1+1 · 2+1 · 3+1',
]

export default function HeroSection() {
  const { tr } = useLang()
  const title = tr('hero_title') as string[]
  const [slide, setSlide] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setSlide(s => (s + 1) % SLIDES.length)
        setFading(false)
      }, 700)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden flex items-end bg-[var(--charcoal)]">

      {/* Background crossfade */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-hero-zoom"
          style={{
            backgroundImage: `url('${SLIDES[slide]}')`,
            filter: 'brightness(.90)',
            transition: 'opacity .7s ease',
            opacity: fading ? 0 : 1,
          }}
        />
        {/* Gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Animated corner brackets – top right */}
      <div className="absolute top-28 right-10 z-10 hidden lg:block">
        <div className="relative w-20 h-20">
          <div className="absolute top-0 right-0 w-full h-px bg-white/20 animate-draw-h"
            style={{ animationDelay: '1.2s', transform: 'scaleX(0)' }} />
          <div className="absolute top-0 right-0 w-px h-full bg-white/20 animate-draw-v"
            style={{ animationDelay: '1.4s', transform: 'scaleY(0)' }} />
        </div>
      </div>

      {/* Animated corner brackets – bottom left content area */}
      <div className="absolute bottom-28 left-10 z-10 hidden lg:block">
        <div className="relative w-20 h-20">
          <div className="absolute bottom-0 left-0 w-full h-px bg-white/20 animate-draw-h"
            style={{ animationDelay: '1.6s', transform: 'scaleX(0)' }} />
          <div className="absolute bottom-0 left-0 w-px h-full bg-white/20 animate-draw-v"
            style={{ animationDelay: '1.4s', transform: 'scaleY(0)' }} />
        </div>
      </div>

      {/* Vertical ticker – right edge */}
      <div className="absolute right-6 top-0 bottom-0 z-10 hidden xl:flex items-center">
        <div className="overflow-hidden h-64 w-4" style={{ writingMode: 'vertical-rl' }}>
          <div className="animate-marquee flex flex-col gap-8 text-white/15
            text-[9px] tracking-[.25em] uppercase whitespace-nowrap">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col gap-2">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setSlide(i)}
            className="w-1.5 rounded-full transition-all duration-300"
            style={{
              height: i === slide ? 28 : 6,
              background: i === slide ? 'var(--terra-light)' : 'rgba(255,255,255,.3)',
            }}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Floating accent dot with pulse ring */}
      <div className="absolute top-1/3 right-1/4 z-10 hidden lg:block pointer-events-none">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-[var(--terra-light)] animate-float"
            style={{ animationDelay: '.5s' }} />
          <div className="absolute inset-0 rounded-full bg-[var(--terra-light)]"
            style={{ animation: 'pulse-ring 3s ease-out infinite' }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1392px] mx-auto px-8 md:px-14 pb-20 md:pb-28">

        {/* Label line */}
        <div className="flex items-center gap-4 mb-6 animate-fade-up"
          style={{ animationDelay: '.2s' }}>
          <div className="h-px bg-[var(--terra-light)] animate-draw-h"
            style={{ width: 40, animationDelay: '.3s', transform: 'scaleX(0)' }} />
          <p className="text-[var(--terra-light)] text-[11px] tracking-[.18em] uppercase">
            {tr('hero_location') as string}
          </p>
        </div>

        {/* Title */}
        <h1 className="font-serif font-light text-white leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(52px, 8vw, 100px)' }}>
          <span className="block animate-fade-up" style={{ animationDelay: '.35s' }}>
            {title[0]}
          </span>
          <em className="block not-italic text-[var(--terra-light)] animate-fade-up"
            style={{ animationDelay: '.5s', fontStyle: 'italic' }}>
            {title[1]}
          </em>
          <span className="block animate-fade-up" style={{ animationDelay: '.65s' }}>
            {title[2]}
          </span>
        </h1>

        {/* Sub */}
        <p className="text-white/55 text-[15px] max-w-sm leading-relaxed mb-10 animate-fade-up"
          style={{ animationDelay: '.8s' }}>
          {tr('hero_sub') as string}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '.95s' }}>
          <Link href="/daireler" className="btn-primary">
            {tr('hero_btn1') as string}
          </Link>
          <Link href="/tur" className="btn-ghost">
            {tr('hero_btn2') as string}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3
        animate-fade-up" style={{ animationDelay: '1.3s' }}>
        <span className="text-white/30 text-[9px] tracking-[.3em] uppercase">
          {tr('scroll') as string}
        </span>
        <div className="relative flex flex-col items-center">
          <div className="w-px h-10 overflow-hidden">
            <div className="w-full bg-white/50"
              style={{
                height: '100%',
                animation: 'drawV 1.5s ease-in-out infinite',
              }} />
          </div>
        </div>
      </div>
    </section>
  )
}
