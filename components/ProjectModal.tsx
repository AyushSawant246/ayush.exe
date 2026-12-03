'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import Image from 'next/image'
import type { Project } from '@/data/projects'
import { useDialog } from '@/lib/use-dialog'

const STATUS_COPY: Record<Project['status'], string> = {
  sample: 'Illustrative sample entry. Replace with your own documented work in data/projects.ts.',
  'in-progress': 'Work in progress.',
  completed: 'Completed project.',
}

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useDialog(onClose)
  const titleId = `project-${project.id}-title`

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-background/85 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="glow-border-accent flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden bg-panel"
      >
        <div className="flex items-center justify-between border-b border-accent/40 bg-primary-deep/30 px-4 py-2">
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
            {`${project.title.toLowerCase().replaceAll(' ', '_')}.exe`}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex size-9 items-center justify-center border border-primary/50 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Close project</span>
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/8] border-b border-primary/40">
            <Image src={project.image} alt={project.imageAlt} fill sizes="768px" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 scanlines opacity-60" />
          </div>

          <div className="flex flex-col gap-5 p-5 sm:p-7">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[11px] tracking-[0.3em] text-electric">{`PRJ_${project.id} // ${project.category}`}</p>
              <h3 id={titleId} className="font-display text-2xl font-black tracking-wider text-accent text-glow sm:text-3xl">
                {project.title}
              </h3>
            </div>
            <p className="leading-relaxed text-foreground">{project.description}</p>

            <ul className="flex flex-col gap-2 border-l border-primary/60 pl-4 text-sm leading-relaxed text-muted-foreground">
              {project.details.map((detail) => (
                <li key={detail}>
                  <span className="text-accent">{'› '}</span>
                  {detail}
                </li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag} className="border border-primary/50 px-2 py-0.5 font-mono text-xs text-foreground">
                  {tag}
                </li>
              ))}
            </ul>

            <p className="border border-electric/40 bg-electric/5 px-3 py-2 font-mono text-xs text-muted-foreground">
              <span className="text-electric">{'STATUS: '}</span>
              {STATUS_COPY[project.status]}
            </p>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="self-start border border-accent px-4 py-2 font-mono text-xs tracking-[0.25em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {'OPEN EXTERNAL LINK'}
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
