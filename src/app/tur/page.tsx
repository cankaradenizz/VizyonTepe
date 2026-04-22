import PageHero from '@/components/ui/PageHero'
import TourEmbed from '@/components/tur/TourEmbed'

export const metadata = {
  title: '360° Sanal Tur — Vizyon Tepe',
  description: "Vizyon Tepe'yi 360° sanal turla keşfedin.",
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
