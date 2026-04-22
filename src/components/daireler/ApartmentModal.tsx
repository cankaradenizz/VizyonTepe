'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Apartment } from '@/types'
import { useLang } from '@/context/LangContext'

interface Props {
  apt: Apartment | null
  onClose: () => void
}

export default function ApartmentModal({ apt, onClose }: Props) {
  const { tr } = useLang()
  const [tab, setTab] = useState<'photos' | 'plan'>('photos')
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    setTab('photos')
    setImgIdx(0)
    if (apt) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [apt])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!apt) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative z-10 bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--cream)]">
          <div>
            <h2 className="text-2xl font-light text-[var(--ink)]">{apt.type}</h2>
            <p className="text-[13px] text-[var(--muted)] mt-1">
              {tr('modal_block') as string} {apt.block} · {tr('modal_area') as string}: {apt.area}{apt.areaMax ? `–${apt.areaMax}` : ''} m²
            </p>
          </div>
          <button onClick={onClose}
            className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors p-2"
            aria-label={tr('modal_close') as string}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--cream)]">
          {(['photos', 'plan'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-3 text-[11px] tracking-[.12em] uppercase transition-colors
                ${tab === t ? 'border-b-2 border-[var(--terra)] text-[var(--terra)]' : 'text-[var(--muted)]'}`}>
              {t === 'photos' ? tr('modal_features') as string : tr('modal_plan') as string}
            </button>
          ))}
        </div>

        <div className="p-6">
          {tab === 'photos' ? (
            <div>
              {/* Main image */}
              <div className="relative aspect-[16/9] mb-3 overflow-hidden">
                <Image src={apt.images[imgIdx]} alt={apt.type} fill
                  className="object-cover" sizes="(max-width:1024px) 100vw, 896px" />
              </div>
              {/* Thumbnails */}
              {apt.images.length > 1 && (
                <div className="flex gap-2 mb-6">
                  {apt.images.map((src, i) => (
                    <button key={src} onClick={() => setImgIdx(i)}
                      className={`relative w-16 h-12 overflow-hidden transition-opacity
                        ${i === imgIdx ? 'opacity-100 ring-2 ring-[var(--terra)]' : 'opacity-50 hover:opacity-80'}`}>
                      <Image src={src} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {apt.features.map((f) => (
                  <span key={f} className="text-[12px] text-[var(--ink)] bg-[var(--cream)] px-3 py-1.5">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative aspect-[4/3]">
              <Image src={apt.planImage} alt="Kat Planı" fill
                className="object-contain" sizes="(max-width:1024px) 100vw, 896px" />
            </div>
          )}
        </div>

        <div className="p-6 pt-0">
          <Link href="/iletisim" className="btn-primary w-full justify-center"
            onClick={onClose}>
            {tr('modal_contact') as string}
          </Link>
        </div>
      </div>
    </div>
  )
}
