'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Cpu, Code2, Layers } from 'lucide-react'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { useTranslation } from '@/lib/i18n'

interface Project {
  id: number
  title: string
  category: string
  description: string
  stack: string[]
  github: string | null
  demo: string | null
  image: string | null
}

const categoryIcon = {
  Hardware: Cpu,
  Firmware: Layers,
  Software: Code2,
}

const categoryColor = {
  Hardware: 'text-accent-orange border-[rgba(255,107,0,0.4)]',
  Firmware: 'text-accent-green border-[rgba(0,255,159,0.4)]',
  Software: 'text-accent-blue border-[rgba(0,180,216,0.4)]',
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation()
  const Icon = categoryIcon[project.category as keyof typeof categoryIcon] ?? Cpu
  const colorClass = categoryColor[project.category as keyof typeof categoryColor] ?? 'text-muted border-border'

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 70, damping: 14, delay: index * 0.08 }}
      className="group relative bg-surface border border-[rgba(0,255,159,0.1)] rounded-lg overflow-hidden
        hover:border-[rgba(0,255,159,0.3)] hover:shadow-neon-green
        transition-[border-color,box-shadow] duration-300"
    >
      {/* Top trace decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-green/40 to-transparent
        scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      {/* Color band by category */}
      <div className={`absolute top-0 left-0 w-1 h-full ${
        project.category === 'Hardware' ? 'bg-accent-orange/60' :
        project.category === 'Firmware' ? 'bg-accent-green/60' :
        'bg-accent-blue/60'
      }`} />

      <div className="p-5 pl-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 ${colorClass.split(' ')[0]}`} strokeWidth={1.5} />
            <span className={`font-mono text-xs px-2 py-0.5 rounded border ${colorClass} bg-transparent`}>
              {project.category}
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {project.github && (
              <a
                href={project.github}
                aria-label="GitHub"
                className="text-muted hover:text-accent-green transition-colors cursor-pointer"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                aria-label="Demo"
                className="text-muted hover:text-accent-blue transition-colors cursor-pointer"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>

        {/* Project visual placeholder */}
        <div className="mb-4 h-28 rounded bg-surface-2 border border-[rgba(0,255,159,0.08)] flex items-center justify-center overflow-hidden">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 opacity-20">
              <Icon className="w-8 h-8 text-accent-green" strokeWidth={1} />
              <div className="font-mono text-xs text-muted">{project.category}</div>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="font-mono text-sm font-semibold text-text group-hover:text-accent-green transition-colors duration-200 mb-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-muted leading-relaxed mb-4">{project.description}</p>

        {/* Stack tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map(tech => (
            <span
              key={tech}
              className="font-mono text-[10px] px-1.5 py-0.5 bg-surface-2 text-muted rounded border border-[rgba(255,255,255,0.05)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom corner decoration */}
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-accent-green rounded-full" />
          <div className="w-1 h-1 bg-accent-green rounded-full opacity-60" />
          <div className="w-1 h-1 bg-accent-green rounded-full opacity-30" />
        </div>
      </div>
    </motion.div>
  )
}
