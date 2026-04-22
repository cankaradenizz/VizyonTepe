import PageHero from '@/components/ui/PageHero'
import ApartmentsClient from '@/components/daireler/ApartmentsClient'

export const metadata = {
  title: 'Daireler — Vizyon Tepe',
  description: '1+1, 2+1 ve 3+1 daire seçenekleri. 56–125 m² net alan.',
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
