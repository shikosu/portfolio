'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Download, Mail, CheckCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { useTranslation } from '@/lib/i18n'
import SectionTitle from '@/components/ui/SectionTitle'

export default function Contact() {
  const { t, lang } = useTranslation()
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSending(true)
    // Simulate send — replace with Formspree action
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.contact.title} accent="sys.contact" />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                <CheckCircle className="w-12 h-12 text-accent-green" strokeWidth={1} />
                <p className="font-mono text-sm text-accent-green">Message envoyé !</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="name" className="block font-mono text-xs text-muted mb-1.5 uppercase tracking-wide">
                    {t.contact.name_label}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.contact.name_placeholder}
                    className="w-full px-4 py-2.5 bg-surface border border-[rgba(0,255,159,0.15)] rounded
                      font-mono text-sm text-text placeholder:text-muted/40
                      focus:outline-none focus:border-accent-green focus:ring-1 focus:ring-accent-green/20
                      transition-colors duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-muted mb-1.5 uppercase tracking-wide">
                    {t.contact.email_label}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.contact.email_placeholder}
                    className="w-full px-4 py-2.5 bg-surface border border-[rgba(0,255,159,0.15)] rounded
                      font-mono text-sm text-text placeholder:text-muted/40
                      focus:outline-none focus:border-accent-green focus:ring-1 focus:ring-accent-green/20
                      transition-colors duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-xs text-muted mb-1.5 uppercase tracking-wide">
                    {t.contact.message_label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder={t.contact.message_placeholder}
                    className="w-full px-4 py-2.5 bg-surface border border-[rgba(0,255,159,0.15)] rounded
                      font-mono text-sm text-text placeholder:text-muted/40 resize-none
                      focus:outline-none focus:border-accent-green focus:ring-1 focus:ring-accent-green/20
                      transition-colors duration-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="group flex items-center gap-2 px-6 py-3 bg-accent-green text-bg font-mono text-sm font-semibold rounded
                    hover:shadow-neon-green hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed
                    transition-[box-shadow,filter,opacity] duration-200 cursor-pointer w-full justify-center"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg/40 border-t-bg rounded-full animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" strokeWidth={2} />
                      {t.contact.send}
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info & CV download */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted text-sm leading-relaxed">{t.contact.subtitle}</p>

            {/* CV Download */}
            <div className="space-y-3">
              <p className="font-mono text-xs text-muted uppercase tracking-wide">
                {t.contact.download_cv}
              </p>
              <div className="flex gap-3">
                <a
                  href="/cv-fr.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-2.5 border border-[rgba(0,255,159,0.25)] text-accent-green
                    font-mono text-xs rounded hover:bg-accent-green/10 hover:border-accent-green transition-[background-color,border-color] duration-200 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={2} />
                  {t.contact.cv_fr}
                </a>
                <a
                  href="/cv-en.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-2.5 border border-[rgba(0,180,216,0.25)] text-accent-blue
                    font-mono text-xs rounded hover:bg-accent-blue/10 hover:border-accent-blue transition-[background-color,border-color] duration-200 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={2} />
                  {t.contact.cv_en}
                </a>
              </div>
            </div>

            {/* Social links */}
            <div className="space-y-3 pt-4 border-t border-[rgba(0,255,159,0.08)]">
              {[
                { icon: GithubIcon, label: 'GitHub', href: 'https://github.com', color: 'hover:text-accent-green' },
                { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com', color: 'hover:text-accent-blue' },
                { icon: Mail, label: 'teovidal01@gmail.com', href: 'mailto:teovidal01@gmail.com', color: 'hover:text-accent-green' },
              ].map(({ icon: Icon, label, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 text-muted ${color} transition-colors duration-200 cursor-pointer group`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="font-mono text-xs">{label}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-transparent group-hover:from-current/20 transition-[background] duration-200" />
                </a>
              ))}
            </div>

            {/* PCB decoration */}
            <div className="pt-4 opacity-20">
              <svg viewBox="0 0 200 40" className="w-40" aria-hidden="true">
                <path d="M0 20 L40 20 L50 10 L100 10 L110 20 L160 20 L170 30 L200 30" stroke="#00FF9F" strokeWidth="1" fill="none" />
                <circle cx="50" cy="10" r="3" fill="none" stroke="#00FF9F" strokeWidth="1" />
                <circle cx="110" cy="20" r="3" fill="none" stroke="#00FF9F" strokeWidth="1" />
                <circle cx="170" cy="30" r="3" fill="none" stroke="#00FF9F" strokeWidth="1" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
