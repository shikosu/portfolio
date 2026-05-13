'use client'

import { motion } from 'framer-motion'

interface SkillBadgeProps {
  label: string
  index?: number
}

export default function SkillBadge({ label, index = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18, delay: index * 0.035 }}
      className="group relative px-3 py-1.5 bg-surface border border-[rgba(0,255,159,0.15)] rounded cursor-default
        hover:bg-surface-2 hover:border-[rgba(0,255,159,0.4)] hover:shadow-neon-green
        transition-[background-color,border-color,box-shadow] duration-200"
    >
      <span className="absolute top-0.5 left-0.5 w-1 h-1 border-t border-l border-accent-green opacity-0 group-hover:opacity-60 transition-opacity duration-150" />
      <span className="absolute bottom-0.5 right-0.5 w-1 h-1 border-b border-r border-accent-green opacity-0 group-hover:opacity-60 transition-opacity duration-150" />
      <span className="font-mono text-xs text-muted group-hover:text-accent-green transition-colors duration-150">
        {label}
      </span>
    </motion.div>
  )
}
