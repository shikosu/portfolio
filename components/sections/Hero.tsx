'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { ArrowDown, Download, ChevronRight } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

const CircuitBackground = dynamic(() => import('@/components/ui/CircuitBackground'), { ssr: false })

// easeOutExpo — snappy entrance, smooth settle
const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
}

const letterVariant = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.5, ease: easeOut },
  },
}

function AnimatedName({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span
      variants={stagger}
      initial="hidden"
      animate="visible"
      className={className}
      aria-label={text}
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} variants={letterVariant} className="inline-block">
          {char === ' ' ? '\u00a0' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easeOut, delay },
})

export default function Hero() {
  const { t, lang } = useTranslation()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <CircuitBackground />

      {/* Ambient orb — GPU layer */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '15%', left: '50%', transform: 'translate(-50%, 0) translateZ(0)',
          width: '600px', height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(0,255,159,0.08) 0%, rgba(0,180,216,0.04) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Secondary smaller orb — depth */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%', left: '20%', transform: 'translateZ(0)',
          width: '300px', height: '300px',
          background: 'radial-gradient(ellipse at center, rgba(0,180,216,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status chip */}
        <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-green/10 border border-accent-green/25 rounded-full">
            <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-pulse" />
            <span className="font-mono text-xs text-accent-green tracking-wide">{t.hero.greeting}</span>
          </span>
        </motion.div>

        {/* Name — gradient text */}
        <h1 className="font-mono text-4xl sm:text-6xl md:text-7xl font-bold mb-4 leading-none">
          <AnimatedName
            text={t.hero.name}
            className="bg-gradient-to-r from-accent-green via-[#00e8b8] to-accent-blue bg-clip-text text-transparent"
          />
        </h1>

        {/* Role */}
        <motion.h2 {...fadeUp(0.85)} className="font-sans text-xl sm:text-2xl md:text-3xl font-light text-text/80 mb-2">
          {t.hero.role}
        </motion.h2>

        {/* Subtitle dots */}
        <motion.p {...fadeUp(1.0)} className="font-mono text-sm text-muted/70 tracking-widest mb-6">
          {t.hero.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p {...fadeUp(1.1)} className="font-sans text-base text-muted max-w-xl mx-auto mb-10 leading-[1.75]">
          {t.hero.description}
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(1.25)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3 bg-accent-green text-bg font-mono text-sm font-semibold rounded
              hover:shadow-neon-green hover:brightness-110
              transition-[box-shadow,filter] duration-200 cursor-pointer"
          >
            {t.hero.cta_projects}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href={`/cv-${lang}.pdf`}
            download
            className="group flex items-center gap-2 px-6 py-3 border border-accent-green/40 text-accent-green
              font-mono text-sm rounded hover:bg-accent-green/10 hover:border-accent-green
              transition-[background-color,border-color] duration-200 cursor-pointer"
          >
            <Download className="w-4 h-4" strokeWidth={1.5} />
            {t.hero.cta_cv}
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div {...fadeUp(1.45)} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] text-muted/40 tracking-widest uppercase">{t.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-accent-green/40" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
