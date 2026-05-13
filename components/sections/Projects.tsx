'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'
import SectionTitle from '@/components/ui/SectionTitle'
import ProjectCard from '@/components/ui/ProjectCard'

type Filter = 'all' | 'Hardware' | 'Firmware' | 'Software'

export default function Projects() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<Filter>('all')

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t.projects.filter_all },
    { key: 'Hardware', label: t.projects.filter_hardware },
    { key: 'Firmware', label: t.projects.filter_firmware },
    { key: 'Software', label: t.projects.filter_software },
  ]

  const filtered = filter === 'all'
    ? t.projects.items
    : t.projects.items.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.projects.title} accent="sys.projects" />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`font-mono text-xs px-4 py-2 rounded border transition-[background-color,border-color,color,box-shadow] duration-200 cursor-pointer ${
                filter === f.key
                  ? 'bg-accent-green/10 border-accent-green text-accent-green shadow-neon-green'
                  : 'border-[rgba(0,255,159,0.15)] text-muted hover:border-[rgba(0,255,159,0.3)] hover:text-text'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
