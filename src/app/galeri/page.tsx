import PageHero from '@/components/ui/PageHero'
import GalleryClient from '@/components/galeri/GalleryClient'

export const metadata = {
  title: 'Galeri — Vizyon Tepe',
  description: "Vizyon Tepe dış cephe, iç mekan ve sosyal alan fotoğrafları.",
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
