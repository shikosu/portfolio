'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'
import SectionTitle from '@/components/ui/SectionTitle'
import { Cpu, Clock, CircuitBoard, Coffee } from 'lucide-react'

const statIcons = [Cpu, Clock, CircuitBoard, Coffee]
const statKeys = ['projects', 'experience', 'chips', 'coffee'] as const

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.about.title} accent="sys.about" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <p className="text-text/80 leading-[1.75] text-sm">
              {t.about.bio_1}
            </p>
            <p className="text-muted leading-[1.75] text-sm">
              {t.about.bio_2}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {statKeys.map((key, i) => {
                const Icon = statIcons[i]
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 120, damping: 16, delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-surface border border-[rgba(0,255,159,0.1)] rounded
                      hover:border-[rgba(0,255,159,0.25)] transition-[border-color] duration-200"
                  >
                    <Icon className="w-4 h-4 text-accent-green shrink-0" strokeWidth={1.5} />
                    <div>
                      <div className="font-mono text-base font-bold text-accent-green">
                        {t.about.stats_values[key]}
                      </div>
                      <div className="font-mono text-[10px] text-muted uppercase tracking-wide">
                        {t.about.stats[key]}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Photo placeholder with PCB frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* PCB corner decorations */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320" aria-hidden="true">
                {/* Corners */}
                <path d="M20 0 L0 0 L0 20" stroke="#00FF9F" strokeWidth="2" fill="none" opacity="0.6" />
                <path d="M300 0 L320 0 L320 20" stroke="#00FF9F" strokeWidth="2" fill="none" opacity="0.6" />
                <path d="M0 300 L0 320 L20 320" stroke="#00FF9F" strokeWidth="2" fill="none" opacity="0.6" />
                <path d="M320 300 L320 320 L300 320" stroke="#00FF9F" strokeWidth="2" fill="none" opacity="0.6" />
                {/* Inner border */}
                <rect x="8" y="8" width="304" height="304" rx="2" fill="none" stroke="rgba(0,255,159,0.12)" strokeWidth="1" />
                {/* Side markers */}
                <circle cx="0" cy="80" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.4" />
                <circle cx="0" cy="240" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.4" />
                <circle cx="320" cy="80" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.4" />
                <circle cx="320" cy="240" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.4" />
              </svg>

              {/* Photo or placeholder */}
              <div className="absolute inset-3 bg-surface-2 rounded overflow-hidden flex items-center justify-center border border-[rgba(0,255,159,0.1)]">
                <div className="text-center">
                  <Cpu className="w-16 h-16 text-accent-green/20 mx-auto mb-2" strokeWidth={0.8} />
                  <span className="font-mono text-xs text-muted/40">[ photo ]</span>
                </div>
              </div>

              {/* Neon glow underneath */}
              <div
                className="absolute inset-3 rounded"
                style={{ boxShadow: '0 0 40px rgba(0,255,159,0.06)' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
