import PageHero from '@/components/ui/PageHero'
import LocationClient from '@/components/konum/LocationClient'

export const metadata = {
  title: 'Konum — Vizyon Tepe',
  description: "Çerkezköy İstasyon Mahallesi'ndeki konumumuz ve ulaşım bilgileri.",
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
