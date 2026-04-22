import PageHero from '@/components/ui/PageHero'
import ContactClient from '@/components/iletisim/ContactClient'

export const metadata = {
  title: 'İletişim — Vizyon Tepe',
  description: 'Vizyon Tepe satış ekibiyle iletişime geçin. Bilgi talep edin.',
}

export default function IletisimPage() {
  return (
    <>
      <PageHero
        label="İletişim"
        titleLines={['Sizin İçin', 'Buradayız']}
        bgImage="/uploads/FINALScene%2012.jpg"
      />
      <ContactClient />
    </>
  )
}
