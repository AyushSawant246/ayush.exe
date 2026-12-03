'use client'

import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, TriangleAlert } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { type Project, projects } from '@/data/projects'
import { cn } from '@/lib/utils'
import { ProjectModal } from './ProjectModal'
import { SectionHeading } from './SectionHeading'

export const STATUS_LABEL: Record<Project['status'], string> = {
  sample: 'SAMPLE // ILLUSTRATIVE',
  'in-progress': 'IN PROGRESS',
  completed: 'COMPLETED',
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      data-reveal-item
      onPointerMove={handlePointerMove}
      className="group relative flex flex-col overflow-hidden glow-border bg-panel/85 transition-[border-color,box-shadow] duration-300 hover:glow-border-accent md:even:translate-y-16"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgb(255 36 184 / 0.12), transparent 70%)',
        }}
      />

      <div data-reveal-image className="relative aspect-[16/10] overflow-hidden border-b border-primary/40">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span aria-hidden="true" className="absolute inset-0 scanlines opacity-60" />
        <span className="absolute left-3 top-3 bg-background/85 px-2 py-1 font-mono text-[10px] tracking-[0.25em] text-foreground">
          {`PRJ_${project.id}`}
        </span>
        <span
          className={cn(
            'absolute right-3 top-3 border px-2 py-1 font-mono text-[10px] tracking-[0.2em]',
            project.status === 'sample'
              ? 'border-electric/70 bg-background/85 text-electric'
              : 'border-accent/70 bg-background/85 text-accent',
          )}
        >
          {STATUS_LABEL[project.status]}
        </span>
      </div>

      <div className="relative z-20 flex flex-1 flex-col gap-4 p-5">
        <p className="font-mono text-[11px] tracking-[0.3em] text-electric">{project.category}</p>
        <h3 className="font-display text-xl font-bold tracking-wider text-foreground transition-colors group-hover:text-accent sm:text-2xl">
          {project.title}
        </h3>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} className="border border-primary/50 px-2 py-0.5 font-mono text-[11px] text-foreground">
              {tag}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onOpen}
          className="mt-auto flex items-center justify-between border-t border-primary/40 pt-4 font-mono text-xs tracking-[0.25em] text-foreground transition-colors hover:text-accent"
        >
          <span>
            {'VIEW PROJECT'}
            <span className="sr-only">{`: ${project.title}`}</span>
          </span>
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  )
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null)
  const active = projects.find((p) => p.id === openId) ?? null
  const hasSamples = projects.some((p) => p.status === 'sample')

  return (
    <section id="work" aria-labelledby="projects-title" className="flex scroll-mt-28 flex-col gap-10">
      <SectionHeading
        id="projects-title"
        index="03"
        title="PROJECTS.EXE"
        description="Things I've explored, built, experimented with and learned from."
      />

      {hasSamples ? (
        <p
          data-reveal
          className="flex items-start gap-3 border border-electric/50 bg-electric/5 px-4 py-3 font-mono text-xs leading-relaxed text-muted-foreground"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
          <span>
            <span className="text-electric">{'NOTICE: '}</span>
            {'Entries tagged SAMPLE are illustrative placeholders that describe areas of exploration — not completed professional work or verified achievements.'}
          </span>
        </p>
      ) : null}

      <div data-reveal-group className="grid gap-6 pb-16 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setOpenId(project.id)} />
        ))}
      </div>

      <AnimatePresence>
        {active ? <ProjectModal key={active.id} project={active} onClose={() => setOpenId(null)} /> : null}
      </AnimatePresence>
    </section>
  )
}
