export type Lang = 'tr' | 'en'

export interface Apartment {
  id: string
  type: '1+1' | '2+1' | '3+1'
  block: 'A' | 'B' | 'A+B'
  area: number
  areaMax?: number
  floor?: string
  images: string[]
  planImage: string
  features: string[]
  badge?: string
}

export interface GalleryImage {
  src: string
  captionTr: string
  captionEn: string
  category: 'dis' | 'ic' | 'sosyal'
}

export interface NavItem {
  href: string
  tr: string
  en: string
}
