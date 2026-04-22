import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import LocationClient from '@/components/konum/LocationClient'

export const metadata: Metadata = {
  title: 'Konum',
  description:
    "Vizyon Tepe, Çerkezköy İstasyon Mahallesi'nde yer almaktadır. E-80 otoyoluna 5 dk, Çerkezköy tren istasyonuna yürüme mesafesinde.",
  alternates: { canonical: 'https://vizyontepeevleri.com/konum' },
  openGraph: {
    title: 'Konum | Vizyon Tepe',
    description: "Çerkezköy İstasyon Mahallesi — E-80'e 5 dk, tren istasyonuna yürüme mesafesi.",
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
