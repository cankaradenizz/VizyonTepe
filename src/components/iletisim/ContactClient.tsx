'use client'

import { useState, FormEvent } from 'react'
import { useLang } from '@/context/LangContext'
import RevealWrapper from '@/components/ui/RevealWrapper'
import SectionLabel from '@/components/ui/SectionLabel'

const FORMSPREE = 'https://formspree.io/f/mnjlgyyq'

export default function ContactClient() {
  const { lang, tr } = useLang()
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const titleLines = tr('contact_title') as string[]

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setSent(true)
        form.reset()
      }
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="py-24 md:py-32 bg-[var(--bg)]">
      <div className="max-w-[1392px] mx-auto px-8 md:px-14">
        <div className="grid md:grid-cols-2 gap-16">

          {/* Info */}
          <RevealWrapper>
            <SectionLabel>{tr('reach_label') as string}</SectionLabel>
            <h2 className="section-title">
              {titleLines[0]}<br />
              <em className="not-italic text-[var(--terra)]">{titleLines[1]}</em>
            </h2>

            <div className="space-y-8 mb-10">
              <div>
                <p className="text-[10px] tracking-[.2em] uppercase text-[var(--terra)] mb-2">
                  {tr('hours_title') as string}
                </p>
                <p className="text-[var(--muted)] text-[14px]">Pzt–Cmt: 09:00–18:00</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[.2em] uppercase text-[var(--terra)] mb-2">
                  Telefon
                </p>
                <a href="tel:+905337785886" className="text-[var(--ink)] hover:text-[var(--terra)] transition-colors text-[15px]">
                  +90 533 778 58 86
                </a>
              </div>
              <div>
                <p className="text-[10px] tracking-[.2em] uppercase text-[var(--terra)] mb-2">
                  E-posta
                </p>
                <a href="mailto:satis@vizyontepeevleri.com" className="text-[var(--ink)] hover:text-[var(--terra)] transition-colors text-[15px]">
                  satis@vizyontepeevleri.com
                </a>
              </div>
              <div>
                <p className="text-[10px] tracking-[.2em] uppercase text-[var(--terra)] mb-2">
                  Adres
                </p>
                <p className="text-[var(--muted)] text-[14px] leading-relaxed">
                  İstasyon Mah., Çerkezköy, Tekirdağ
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <a href="https://wa.me/905337785886" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[var(--charcoal)] text-white
                hover:bg-[var(--charcoal)]/90 transition-colors">
              <div className="w-10 h-10 bg-[#25D366] flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.529 5.852L.057 23.88a.5.5 0 0 0 .606.606l6.098-1.484A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.028-1.381l-.36-.214-3.732.908.935-3.639-.235-.373A9.818 9.818 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-medium">{tr('wa_title') as string}</p>
                <p className="text-white/50 text-[11px]">{tr('wa_sub') as string}</p>
              </div>
            </a>
          </RevealWrapper>

          {/* Form */}
          <RevealWrapper delay={200}>
            <p className="text-[18px] font-light text-[var(--ink)] mb-2">
              {tr('form_title') as string}
            </p>
            <p className="text-[var(--muted)] text-[13px] mb-8">
              {tr('form_sub') as string}
            </p>

            {sent ? (
              <div className="bg-[var(--terra)]/10 border border-[var(--terra)]/20 p-8 text-center">
                <p className="text-[var(--terra)] font-medium mb-2">
                  {tr('f_success_title') as string}
                </p>
                <p className="text-[var(--muted)] text-[13px]">
                  {tr('f_success_sub') as string}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                      {tr('f_name') as string}
                    </label>
                    <input name="ad" type="text" required
                      className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                        focus:outline-none focus:border-[var(--terra)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                      {tr('f_surname') as string}
                    </label>
                    <input name="soyad" type="text" required
                      className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                        focus:outline-none focus:border-[var(--terra)] transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                      {tr('f_tel') as string}
                    </label>
                    <input name="telefon" type="tel" required
                      className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                        focus:outline-none focus:border-[var(--terra)] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                      {tr('f_email') as string}
                    </label>
                    <input name="email" type="email"
                      className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                        focus:outline-none focus:border-[var(--terra)] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                    {tr('f_type') as string}
                  </label>
                  <select name="daire_tipi"
                    className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                      focus:outline-none focus:border-[var(--terra)] transition-colors appearance-none">
                    <option value="">—</option>
                    <option value="1+1">1+1</option>
                    <option value="2+1">2+1</option>
                    <option value="3+1">3+1</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] tracking-[.1em] uppercase text-[var(--muted)] mb-2">
                    {tr('f_msg') as string}
                  </label>
                  <textarea name="mesaj" rows={4}
                    className="w-full border border-[var(--cream)] bg-white px-4 py-3 text-[14px]
                      focus:outline-none focus:border-[var(--terra)] transition-colors resize-none" />
                </div>
                <div className="flex items-start gap-3">
                  <input type="checkbox" id="consent" name="consent" required
                    className="mt-0.5 accent-[var(--terra)]" />
                  <label htmlFor="consent" className="text-[12px] text-[var(--muted)] leading-relaxed">
                    {lang === 'tr'
                      ? <><a href="#" className="underline">Aydınlatma Metni</a>'ni okudum, kişisel verilerimin işlenmesine onay veriyorum.</>
                      : <>I agree to the <a href="#" className="underline">Privacy Policy</a> and consent to being contacted.</>
                    }
                  </label>
                </div>
                <button type="submit" disabled={sending}
                  className="btn-primary w-full justify-center disabled:opacity-60">
                  {sending ? '...' : tr('f_submit') as string}
                </button>
              </form>
            )}
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
