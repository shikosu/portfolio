'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import fr from './content/fr.json'
import en from './content/en.json'

type Lang = 'fr' | 'en'
type Translations = typeof fr

interface LangContextType {
  lang: Lang
  t: Translations
  toggle: () => void
}

const LangContext = createContext<LangContextType | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  const toggle = () => setLang(prev => prev === 'fr' ? 'en' : 'fr')
  const t = lang === 'fr' ? fr : en

  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useTranslation must be used inside LangProvider')
  return ctx
}
