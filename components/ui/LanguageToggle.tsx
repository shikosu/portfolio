'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'

export default function LanguageToggle() {
  const { lang, toggle } = useTranslation()

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${lang === 'fr' ? 'English' : 'Français'}`}
      className="relative flex items-center gap-1 font-mono text-xs cursor-pointer
        bg-surface border border-[rgba(0,255,159,0.2)] rounded px-2 py-1
        hover:border-accent-green hover:text-accent-green transition-all duration-200 group"
    >
      <motion.span
        key={lang}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-accent-green"
      >
        {lang.toUpperCase()}
      </motion.span>
      <span className="text-muted group-hover:text-muted/60">/</span>
      <span className="text-muted group-hover:text-text/60">
        {lang === 'fr' ? 'EN' : 'FR'}
      </span>
    </button>
  )
}
