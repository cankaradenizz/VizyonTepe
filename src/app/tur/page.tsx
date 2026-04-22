import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import TourEmbed from '@/components/tur/TourEmbed'

export const metadata: Metadata = {
  title: '360° Sanal Tur',
  description:
    "Vizyon Tepe dairelerini 360° sanal turla keşfedin. Oturma odası, yatak odası, mutfak ve banyoyu evinizden gezin.",
  alternates: { canonical: 'https://vizyontepeevleri.com/tur' },
  openGraph: {
    title: '360° Sanal Tur | Vizyon Tepe',
    description: "Vizyon Tepe'yi evinizden 360° sanal turla keşfedin.",
    images: [{ url: '/uploads/FINALScene%2024.jpg', width: 1200, height: 630 }],
  },
}

export default function TurPage() {
  return (
    <>
      <PageHero
        label="360° Sanal Tur"
        titleLines={['Her Odayı', 'Deneyimleyin']}
        bgImage="/uploads/FINALScene%2024.jpg"
      />
      <TourEmbed />
    </>
  )
}
