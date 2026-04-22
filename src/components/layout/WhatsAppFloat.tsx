'use client'

import { useLang } from '@/context/LangContext'

export default function WhatsAppFloat() {
  const { tr } = useLang()
  const phone = '905337785886'
  const msg = encodeURIComponent('Vizyon Tepe hakkında bilgi almak istiyorum.')
  const href = `https://wa.me/${phone}?text=${msg}`

  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      aria-label="WhatsApp">
      <span className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity
        bg-[var(--charcoal)] text-white text-[11px] tracking-wide px-3 py-2 whitespace-nowrap
        pointer-events-none">
        {tr('wa_sub') as string}
      </span>
      <div className="w-12 h-12 bg-[#25D366] flex items-center justify-center shadow-lg
        hover:bg-[#1ebe5b] transition-colors">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.529 5.852L.057 23.88a.5.5 0 0 0 .606.606l6.098-1.484A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.814 9.814 0 0 1-5.028-1.381l-.36-.214-3.732.908.935-3.639-.235-.373A9.818 9.818 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
        </svg>
      </div>
    </a>
  )
}
