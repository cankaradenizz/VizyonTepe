import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import GalleryClient from '@/components/galeri/GalleryClient'

export const metadata: Metadata = {
  title: 'Galeri',
  description:
    "Vizyon Tepe konut projesinin dış cephe, iç mekan, yüzme havuzu ve sosyal alan fotoğrafları. A ve B Blok mimari görünümler.",
  alternates: { canonical: 'https://vizyontepeevleri.com/galeri' },
  openGraph: {
    title: 'Galeri | Vizyon Tepe',
    description: 'Vizyon Tepe projesi fotoğraf galerisi — dış cephe, iç mekan ve sosyal alanlar.',
    images: [{ url: '/uploads/FINALScene%2045.jpg', width: 1200, height: 630 }],
  },
}

export default function GaleriPage() {
  return (
    <>
      <PageHero
        label="Galeri"
        titleLines={["Vizyon Tepe'yi", 'Yakından Tanıyın']}
        bgImage="/uploads/FINALScene%2045.jpg"
      />
      <GalleryClient />
    </>
  )
}
