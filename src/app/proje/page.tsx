import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import VisionSection from '@/components/proje/VisionSection'
import SpecsGrid from '@/components/proje/SpecsGrid'
import ArchitectQuote from '@/components/proje/ArchitectQuote'

export const metadata: Metadata = {
  title: 'Proje',
  description:
    "Vizyon Tepe'nin mimari vizyonu, A ve B blok yapısı, seramik zemin, yerden ısıtma sistemi ve sosyal donatıları hakkında detaylı bilgi.",
  alternates: { canonical: 'https://vizyontepeevleri.com/proje' },
  openGraph: {
    title: 'Proje | Vizyon Tepe',
    description: "Vizyon Tepe'nin mimari vizyonu ve proje özellikleri.",
    images: [{ url: '/uploads/FINALScene%2032.jpg', width: 1200, height: 630 }],
  },
}

export default function ProjePage() {
  return (
    <>
      <PageHero
        label="Proje Hakkında"
        titleLines={["İstasyon'un", 'Yeni Simgesi']}
        bgImage="/uploads/FINALScene%2032.jpg"
      />
      <VisionSection />
      <SpecsGrid />
      <ArchitectQuote />
    </>
  )
}
