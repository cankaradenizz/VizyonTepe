import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import LocationClient from '@/components/konum/LocationClient'

export const metadata: Metadata = {
  title: 'Konum',
  description:
    "Vizyon Tepe, Çerkezköy Cumhuriyet Mahallesi'nde yer almaktadır. Çerkezköy tren istasyonuna yürüme mesafesinde, şehir merkezine yakın.",
  alternates: { canonical: 'https://vizyontepeevleri.com/konum' },
  openGraph: {
    title: 'Konum | Vizyon Tepe',
    description: 'Çerkezköy Cumhuriyet Mahallesi — tren istasyonuna yürüme mesafesi, şehir merkezine yakın.',
    images: [{ url: '/uploads/FINALScene%2054.jpg', width: 1200, height: 630 }],
  },
}

export default function KonumPage() {
  return (
    <>
      <PageHero
        label="Konum"
        titleLines={["İstasyon'un", 'Kalbinde']}
        bgImage="/uploads/FINALScene%2054.jpg"
      />
      <LocationClient />
    </>
  )
}
