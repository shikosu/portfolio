'use client'

import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { useTranslation } from '@/lib/i18n'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[rgba(0,255,159,0.1)] bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="font-mono text-xs text-muted">
            <span className="text-accent-green">&lt;</span>
            {t.hero.name}
            <span className="text-accent-green"> /&gt;</span>
            <span className="mx-2 text-muted/40">·</span>
            {t.footer.made_with}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent-green transition-colors cursor-pointer"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent-blue transition-colors cursor-pointer"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:teovidal01@gmail.com"
              aria-label="Email"
              className="text-muted hover:text-accent-green transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs text-muted/50">
            © {year} · {t.footer.rights}
          </p>
        </div>

        {/* PCB trace bottom decoration */}
        <div className="mt-6 flex items-center gap-2 justify-center opacity-20">
          <div className="h-px w-8 bg-accent-green" />
          <div className="w-1.5 h-1.5 bg-accent-green rounded-full" />
          <div className="h-px w-16 bg-accent-green" />
          <div className="w-1.5 h-1.5 border border-accent-green rounded-full" />
          <div className="h-px w-8 bg-accent-green" />
        </div>
      </div>
    </footer>
  )
}
