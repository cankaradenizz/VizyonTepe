import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import IntroSection from '@/components/home/IntroSection'
import HighlightsSection from '@/components/home/HighlightsSection'
import TypesTeaser from '@/components/home/TypesTeaser'
import CtaBand from '@/components/home/CtaBand'

export const metadata: Metadata = {
  title: 'Vizyon Tepe — Çerkezköy İstasyon Mahallesi Prestijli Konut Projesi',
  description:
    "Çerkezköy İstasyon Mahallesi'nde A ve B blok, 90 daire. 1+1, 2+1, 3+1 seçenekleriyle 56–125 m² modern daireler. Yüzme havuzu, basketbol sahası ve premium iç mekan.",
  alternates: { canonical: 'https://vizyontepeevleri.com' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateListing',
  name: 'Vizyon Tepe',
  description:
    "Çerkezköy İstasyon Mahallesi'nde A ve B blok, 90 daire. 1+1, 2+1, 3+1 seçenekleri.",
  url: 'https://vizyontepeevleri.com',
  image: 'https://vizyontepeevleri.com/uploads/FINALScene%2040.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'İstasyon Mahallesi',
    addressLocality: 'Çerkezköy',
    addressRegion: 'Tekirdağ',
    addressCountry: 'TR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 41.26992,
    longitude: 28.012077,
  },
  telephone: '+905337785886',
  email: 'satis@vizyontepeevleri.com',
  numberOfRooms: 90,
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <StatsBar />
      <IntroSection />
      <HighlightsSection />
      <TypesTeaser />
      <CtaBand />
    </>
  )
}
