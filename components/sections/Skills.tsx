'use client'

import { motion } from 'framer-motion'
import { Cpu, Layers, Code2 } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import SectionTitle from '@/components/ui/SectionTitle'
import SkillBadge from '@/components/ui/SkillBadge'

const groupIcons = {
  hardware: Cpu,
  firmware: Layers,
  software: Code2,
}

const groupColors = {
  hardware: 'text-accent-orange border-[rgba(255,107,0,0.3)]',
  firmware: 'text-accent-green border-[rgba(0,255,159,0.3)]',
  software: 'text-accent-blue border-[rgba(0,180,216,0.3)]',
}

type GroupKey = 'hardware' | 'firmware' | 'software'

export default function Skills() {
  const { t } = useTranslation()
  const groups = t.skills.groups

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.skills.title} accent="sys.skills" />

        <div className="grid md:grid-cols-3 gap-6">
          {(Object.keys(groups) as GroupKey[]).map((key, gi) => {
            const group = groups[key]
            const Icon = groupIcons[key]
            const colorClass = groupColors[key]

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: gi * 0.15 }}
                className="bg-surface border border-[rgba(0,255,159,0.08)] rounded-lg p-5
                  hover:border-[rgba(0,255,159,0.2)] transition-colors duration-300"
              >
                {/* Group header */}
                <div className={`flex items-center gap-2 mb-5 pb-3 border-b ${colorClass}`}>
                  <Icon className={`w-4 h-4 ${colorClass.split(' ')[0]}`} strokeWidth={1.5} />
                  <h3 className={`font-mono text-sm font-semibold ${colorClass.split(' ')[0]}`}>
                    {group.label}
                  </h3>
                  {/* LED indicator */}
                  <div className="ml-auto">
                    <div className={`w-2 h-2 rounded-full animate-pulse-slow ${
                      key === 'hardware' ? 'bg-accent-orange' :
                      key === 'firmware' ? 'bg-accent-green' :
                      'bg-accent-blue'
                    }`} />
                  </div>
                </div>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, idx) => (
                    <SkillBadge key={skill} label={skill} index={idx + gi * 8} />
                  ))}
                </div>

                {/* Bottom trace */}
                <div className={`mt-5 h-px w-full bg-gradient-to-r from-transparent ${
                  key === 'hardware' ? 'via-accent-orange/20' :
                  key === 'firmware' ? 'via-accent-green/20' :
                  'via-accent-blue/20'
                } to-transparent`} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
