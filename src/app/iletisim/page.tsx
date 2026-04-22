import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import ContactClient from '@/components/iletisim/ContactClient'

export const metadata: Metadata = {
  title: 'İletişim',
  description:
    'Vizyon Tepe satış ekibiyle iletişime geçin. +90 533 778 5886 veya satis@vizyontepeevleri.com — bilgi ve randevu talepleriniz için.',
  alternates: { canonical: 'https://vizyontepeevleri.com/iletisim' },
  openGraph: {
    title: 'İletişim | Vizyon Tepe',
    description: 'Vizyon Tepe hakkında bilgi almak veya randevu oluşturmak için bizimle iletişime geçin.',
    images: [{ url: '/uploads/FINALScene%2012.jpg', width: 1200, height: 630 }],
  },
}

export default function IletisimPage() {
  return (
    <>
      <PageHero
        label="İletişim"
        titleLines={['Sizin İçin', 'Buradayız']}
        bgImage="/uploads/FINALScene%2012.jpg"
      />
      <ContactClient />
    </>
  )
}
