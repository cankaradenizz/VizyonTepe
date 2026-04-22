import PageHero from '@/components/ui/PageHero'
import VisionSection from '@/components/proje/VisionSection'
import SpecsGrid from '@/components/proje/SpecsGrid'
import ArchitectQuote from '@/components/proje/ArchitectQuote'

export const metadata = {
  title: 'Proje — Vizyon Tepe',
  description: "Vizyon Tepe projesinin mimarisi, vizyonu ve özellikleri hakkında detaylı bilgi.",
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
