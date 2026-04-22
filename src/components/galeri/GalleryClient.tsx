'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLang } from '@/context/LangContext'
import { galleryImages } from '@/lib/gallery'
import RevealWrapper from '@/components/ui/RevealWrapper'

type Category = 'all' | 'dis' | 'ic' | 'sosyal'

export default function GalleryClient() {
  const { lang, tr } = useLang()
  const [cat, setCat] = useState<Category>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = cat === 'all' ? galleryImages : galleryImages.filter(g => g.category === cat)

  const cats: { key: Category; labelKey: string }[] = [
    { key: 'all',    labelKey: 'cat_all' },
    { key: 'dis',    labelKey: 'cat_dis' },
    { key: 'ic',     labelKey: 'cat_ic' },
    { key: 'sosyal', labelKey: 'cat_sosyal' },
  ]

  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null)
  const next = () => setLightbox(i => i !== null ? (i + 1) % filtered.length : null)

  return (
    <>
      {/* Filter */}
      <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-10 flex flex-wrap gap-2
        border-b border-[var(--cream)]">
        {cats.map(c => (
          <button key={c.key} onClick={() => setCat(c.key)}
            className={`px-4 py-2 text-[11px] tracking-[.1em] uppercase transition-colors
              ${cat === c.key
                ? 'bg-[var(--terra)] text-white'
                : 'bg-[var(--cream)] text-[var(--muted)] hover:text-[var(--ink)]'}`}>
            {tr(c.labelKey as any) as string}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="max-w-[1392px] mx-auto px-8 md:px-14 py-16">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img, i) => (
            <RevealWrapper key={img.src} delay={i * 30}
              className="break-inside-avoid overflow-hidden group cursor-pointer relative">
              <div onClick={() => setLightbox(i)} className="relative overflow-hidden">
                <Image src={img.src}
                  alt={lang === 'tr' ? img.captionTr : img.captionEn}
                  width={600} height={400}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-4">
                  <span className="text-white text-[11px] tracking-[.12em] uppercase opacity-0
                    group-hover:opacity-100 transition-opacity">
                    {lang === 'tr' ? img.captionTr : img.captionEn}
                  </span>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}>
          <button onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 md:left-8 text-white/60 hover:text-white p-3 z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 md:right-8 text-white/60 hover:text-white p-3 z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <button onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/60 hover:text-white p-3 z-10">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center gap-4 px-16"
            onClick={(e) => e.stopPropagation()}>
            <div className="relative max-h-[80vh] w-full">
              <Image src={filtered[lightbox].src}
                alt={lang === 'tr' ? filtered[lightbox].captionTr : filtered[lightbox].captionEn}
                width={1200} height={800}
                className="max-h-[80vh] w-auto mx-auto object-contain"
                sizes="90vw" />
            </div>
            <p className="text-white/60 text-[12px] tracking-[.12em] uppercase">
              {lang === 'tr' ? filtered[lightbox].captionTr : filtered[lightbox].captionEn}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
