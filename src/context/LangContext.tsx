'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Lang } from '@/types'
import { t } from '@/lib/translations'

interface LangContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  tr: (key: keyof typeof t.tr) => string | string[]
}

const LangContext = createContext<LangContextValue>({
  lang: 'tr',
  setLang: () => {},
  tr: (key) => t.tr[key] as string,
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('tr')

  useEffect(() => {
    const stored = localStorage.getItem('vt_lang') as Lang | null
    if (stored === 'tr' || stored === 'en') setLangState(stored)
  }, [])

  function setLang(l: Lang) {
    setLangState(l)
    localStorage.setItem('vt_lang', l)
    document.documentElement.lang = l
  }

  function tr(key: keyof typeof t.tr): string | string[] {
    return t[lang][key] as string | string[]
  }

  return (
    <LangContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
