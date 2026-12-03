'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { type Photo, photoCategories, photos } from '@/data/photography'
import { cn } from '@/lib/utils'
import { Lightbox } from './Lightbox'
import { SectionHeading } from './SectionHeading'

const SHAPE_CLASS: Record<Photo['shape'], string> = {
  tall: 'row-span-2',
  wide: 'col-span-2',
  square: '',
  large: 'col-span-2 row-span-2',
}

type Category = (typeof photoCategories)[number]

export function Photography() {
  const [filter, setFilter] = useState<Category>('ALL')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === 'ALL' ? photos : photos.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section id="photos" aria-labelledby="photos-title" className="flex scroll-mt-28 flex-col gap-8">
      <SectionHeading
        id="photos-title"
        index="05"
        title="VISUAL ARCHIVE.JPG"
        description="Portraits, editorial and fashion frames, lifestyle moments and the work behind them. Select any frame to open the viewer."
      />

      <div data-reveal className="flex flex-col gap-3 border-y border-primary/40 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter photographs by category" className="flex flex-wrap gap-2">
          {photoCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={cn(
                'border px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] transition-colors',
                filter === category
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-primary/50 text-muted-foreground hover:border-accent hover:text-foreground',
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground" aria-live="polite">
          {`${String(visible.length).padStart(2, '0')} FILES // ${filter}`}
        </p>
      </div>

      <ul className="grid auto-rows-[150px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[220px]">
        <AnimatePresence mode="popLayout">
          {visible.map((photo, index) => (
            <motion.li
              key={photo.id}
              layout
              initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.06 }}
              className={cn(SHAPE_CLASS[photo.shape])}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group relative block size-full overflow-hidden border-(length:--frame-width) border-primary/80 bg-panel text-left transition-[border-color,box-shadow] duration-300 hover:glow-border-accent focus-visible:glow-border-accent"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span aria-hidden="true" className="absolute inset-0 scanlines opacity-40" />
                <span className="absolute left-2 top-2 bg-background/80 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-foreground">
                  {photo.id}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 flex size-7 items-center justify-center border border-accent/70 bg-background/80 text-accent opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="size-3.5" />
                </span>
                <span className="absolute inset-x-0 bottom-0 flex translate-y-1 items-end justify-between gap-2 bg-gradient-to-t from-background/95 via-background/60 to-transparent px-3 pb-2 pt-8 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-foreground sm:text-sm">
                    {photo.caption}
                  </span>
                  <span className="hidden font-mono text-[10px] tracking-[0.15em] text-accent sm:inline">
                    {photo.category}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <AnimatePresence>
        {openIndex !== null && visible[openIndex] ? (
          <Lightbox
            photos={visible}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
