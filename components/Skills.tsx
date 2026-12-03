'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { skillDomains } from '@/data/skills'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { WindowPanel } from './WindowPanel'

export function Skills() {
  const [domainIndex, setDomainIndex] = useState(0)
  const [skillIndex, setSkillIndex] = useState(0)
  const domain = skillDomains[domainIndex]
  const skill = domain.skills[skillIndex] ?? domain.skills[0]

  const selectDomain = (i: number) => {
    setDomainIndex(i)
    setSkillIndex(0)
  }

  return (
    <section aria-labelledby="skills-title" className="flex flex-col gap-8">
      <SectionHeading
        id="skills-title"
        index="04"
        title="SKILL_MATRIX"
        description="Areas I actively study and practise. No progress bars or invented percentages — select a module to read what it covers."
      />

      <div data-reveal>
        <WindowPanel title="skill_matrix.sys" meta="NO PERCENTAGES // JUST PRACTICE" bodyClassName="p-0">
          <div className="grid lg:grid-cols-[220px_minmax(0,1fr)_260px]">
            <div
              role="tablist"
              aria-label="Skill domains"
              className="flex overflow-x-auto border-b border-primary/40 lg:flex-col lg:border-b-0 lg:border-r"
            >
              {skillDomains.map((d, i) => {
                const selected = i === domainIndex
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    id={`tab-${d.id}`}
                    aria-selected={selected}
                    aria-controls="skill-panel"
                    onClick={() => selectDomain(i)}
                    className={cn(
                      'flex min-w-40 flex-1 flex-col items-start gap-1 border-r border-primary/30 px-4 py-4 text-left transition-colors lg:flex-none lg:border-b lg:border-r-0',
                      selected ? 'bg-accent/10 text-foreground' : 'text-muted-foreground hover:bg-primary/10 hover:text-foreground',
                    )}
                  >
                    <span className={cn('font-mono text-[10px] tracking-[0.3em]', selected ? 'text-accent' : 'text-electric')}>
                      {`[${d.code}] ${String(d.skills.length).padStart(2, '0')} MODULES`}
                    </span>
                    <span className="font-display text-sm font-bold tracking-widest">{d.label}</span>
                  </button>
                )
              })}
            </div>

            <div
              id="skill-panel"
              role="tabpanel"
              aria-labelledby={`tab-${domain.id}`}
              className="flex flex-col gap-4 p-4 sm:p-5"
            >
              <p className="font-mono text-xs text-muted-foreground">
                <span className="text-accent">{'> '}</span>
                {domain.summary}
              </p>
              <AnimatePresence mode="wait">
                <motion.ul
                  key={domain.id}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
                >
                  {domain.skills.map((s, i) => {
                    const active = i === skillIndex
                    return (
                      <motion.li
                        key={s.name}
                        variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
                      >
                        <button
                          type="button"
                          onClick={() => setSkillIndex(i)}
                          onMouseEnter={() => setSkillIndex(i)}
                          onFocus={() => setSkillIndex(i)}
                          aria-pressed={active}
                          className={cn(
                            'group flex w-full items-center gap-3 border px-3 py-3 text-left transition-all',
                            active
                              ? 'border-accent bg-accent/10 shadow-[0_0_18px_-6px_rgb(255_36_184/0.8)]'
                              : 'border-primary/40 hover:border-primary',
                          )}
                        >
                          <span className="font-mono text-[10px] text-electric">{`0x${(i + 1).toString(16).toUpperCase().padStart(2, '0')}`}</span>
                          <span className={cn('flex-1 text-sm', active ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground')}>
                            {s.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn('size-1.5 rounded-full', active ? 'animate-pulse-dot bg-accent text-accent' : 'bg-primary/60')}
                          />
                        </button>
                      </motion.li>
                    )
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-4 border-t border-primary/40 bg-background/60 p-5 lg:border-l lg:border-t-0">
              <p className="font-mono text-[10px] tracking-[0.3em] text-electric">{'MODULE_INFO'}</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${domain.id}-${skill.name}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3"
                  aria-live="polite"
                >
                  <p className="font-display text-xl font-bold tracking-wider text-accent text-glow">{skill.name}</p>
                  <p className="text-sm leading-relaxed text-foreground">{skill.note}</p>
                </motion.div>
              </AnimatePresence>
              <dl className="mt-auto flex flex-col gap-1.5 border-t border-primary/30 pt-3 font-mono text-[11px] tracking-[0.15em]">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">DOMAIN</dt>
                  <dd className="text-foreground">{domain.label}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">MODE</dt>
                  <dd className="text-electric">LEARNING</dd>
                </div>
              </dl>
            </div>
          </div>
        </WindowPanel>
      </div>
    </section>
  )
}
