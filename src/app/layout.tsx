import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { LangProvider } from '@/context/LangContext'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

const BASE_URL = 'https://vizyontepeevleri.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Vizyon Tepe — Çerkezköy İstasyon Mahallesi Prestijli Konut Projesi',
    template: '%s | Vizyon Tepe',
  },
  description:
    "Çerkezköy İstasyon Mahallesi'nde A ve B blok, 90 daire. 1+1, 2+1, 3+1 seçenekleriyle 56–125 m² modern daireler. Yüzme havuzu, basketbol sahası, kapalı otopark.",
  keywords: [
    'Vizyon Tepe',
    'Çerkezköy konut',
    'İstasyon Mahallesi daire',
    'Çerkezköy satılık daire',
    'Tekirdağ konut projesi',
    'yeni daire Çerkezköy',
    '1+1 2+1 3+1 daire',
    'prestijli konut',
  ],
  authors: [{ name: 'Vizyon Tepe' }],
  creator: 'Vizyon Tepe',
  publisher: 'Vizyon Tepe',
  alternates: {
    canonical: BASE_URL,
    languages: {
      'tr-TR': BASE_URL,
      'en-US': `${BASE_URL}/en`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    alternateLocale: 'en_US',
    url: BASE_URL,
    siteName: 'Vizyon Tepe',
    title: 'Vizyon Tepe — Çerkezköy İstasyon Mahallesi',
    description:
      "Çerkezköy İstasyon Mahallesi'nde 90 daire. 1+1, 2+1, 3+1 seçenekleri, yüzme havuzu, basketbol sahası ve premium iç mekan.",
    images: [
      {
        url: '/uploads/FINALScene%2040.jpg',
        width: 1200,
        height: 630,
        alt: 'Vizyon Tepe — Çerkezköy Konut Projesi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vizyon Tepe — Çerkezköy İstasyon Mahallesi',
    description:
      "Çerkezköy'ün prestijli konut projesi. 1+1, 2+1, 3+1 daire seçenekleri.",
    images: ['/uploads/FINALScene%2040.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <LangProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LangProvider>
      </body>
    </html>
  )
}
