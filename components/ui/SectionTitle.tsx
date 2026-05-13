'use client'

import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  accent?: string
}

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function SectionTitle({ title, accent }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center gap-1">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
            className="w-2 h-2 bg-accent-green rounded-full"
          />
          <div className="w-8 h-px bg-accent-green" />
        </div>
        {accent && (
          <span className="font-mono text-xs text-accent-green/60 tracking-widest uppercase">
            {accent}
          </span>
        )}
      </div>

      <div className="relative">
        <h2 className="font-mono text-3xl md:text-4xl font-bold text-text">
          {title}
          <span className="text-accent-green">.</span>
        </h2>

        {/* Animated underline trace — scaleX from left */}
        <div className="mt-3 flex items-center gap-2">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.2 }}
            style={{ originX: 0 }}
            className="h-px w-16 bg-accent-green opacity-60"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.4 }}
            style={{ originX: 0 }}
            className="h-px w-4 bg-accent-blue opacity-40"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: easeOut, delay: 0.55 }}
            style={{ originX: 0 }}
            className="h-px w-2 bg-accent-green opacity-20"
          />
        </div>
      </div>
    </motion.div>
  )
}
