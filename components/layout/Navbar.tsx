'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import LanguageToggle from '@/components/ui/LanguageToggle'

export default function Navbar() {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', latest => {
    setScrolled(latest > 40)
  })

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-6xl"
    >
      <nav
        className={`flex items-center justify-between px-5 py-3 rounded-lg border transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'bg-bg/95 backdrop-blur-md border-[rgba(0,255,159,0.25)] shadow-neon-green'
            : 'bg-bg/70 backdrop-blur-sm border-[rgba(0,255,159,0.08)]'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative w-7 h-7">
            <Zap
              className="w-7 h-7 text-accent-green group-hover:drop-shadow-[0_0_8px_rgba(0,255,159,0.8)] transition-all duration-200"
              strokeWidth={1.5}
            />
            {/* Ping dot */}
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-accent-green rounded-full animate-ping opacity-60" />
          </div>
          <span className="font-mono text-sm font-semibold text-text group-hover:text-accent-green transition-colors duration-200">
            {t.hero.name.split(' ')[0]}
            <span className="text-accent-green">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs text-muted hover:text-accent-green transition-colors duration-200
                  relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-accent-green
                  hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LanguageToggle />

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="md:hidden text-muted hover:text-accent-green transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-2 bg-surface/95 backdrop-blur-md border border-[rgba(0,255,159,0.15)] rounded-lg p-4"
        >
          <ul className="flex flex-col gap-3">
            {links.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-sm text-muted hover:text-accent-green transition-colors duration-200 block cursor-pointer"
                >
                  <span className="text-accent-green mr-2">›</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  )
}
