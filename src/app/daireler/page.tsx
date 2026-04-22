import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import ApartmentsClient from '@/components/daireler/ApartmentsClient'

export const metadata: Metadata = {
  title: 'Daireler',
  description:
    "Vizyon Tepe'de 1+1 (56–58 m²), 2+1 (94–106 m²) ve 3+1 (125 m²) daire seçenekleri. A ve B Blok. Kat planları ve özellikler.",
  alternates: { canonical: 'https://vizyontepeevleri.com/daireler' },
  openGraph: {
    title: 'Daireler | Vizyon Tepe',
    description: '1+1, 2+1, 3+1 daire tipleri. 56–125 m² net alan. A ve B Blok.',
    images: [{ url: '/uploads/SALONScene%201.jpg', width: 1200, height: 630 }],
  },
}

export default function DairelerPage() {
  return (
    <>
      <PageHero
        label="Daire Tipleri"
        titleLines={['Size Özel', 'Yaşam Alanları']}
        bgImage="/uploads/SALONScene%201.jpg"
      />
      <ApartmentsClient />
    </>
  )
}
