'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import type { Photo } from '@/data/photography'
import { useDialog } from '@/lib/use-dialog'

type LightboxProps = {
  photos: Photo[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({ photos, index, onIndexChange, onClose }: LightboxProps) {
  const total = photos.length
  const photo = photos[index]
  const go = (delta: number) => onIndexChange((index + delta + total) % total)

  const closeRef = useDialog(onClose, (event) => {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  })

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.caption}`}
      className="fixed inset-0 z-[70] flex flex-col bg-background/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-primary/50 px-4 py-2">
        <p className="truncate font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
          {`VISUAL_ARCHIVE // ${photo.id}.JPG`}
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-electric">
            {`${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex size-10 items-center justify-center border border-primary/50 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Close viewer</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1" onClick={onClose}>
        <AnimatePresence mode="wait">
          <motion.div
            key={photo.id}
            className="absolute inset-4 sm:inset-10"
            initial={{ opacity: 0, scale: 0.97, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center border border-primary/60 bg-background/80 text-foreground transition-colors hover:border-accent hover:text-accent sm:left-4"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center border border-primary/60 bg-background/80 text-foreground transition-colors hover:border-accent hover:text-accent sm:right-4"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
              <span className="sr-only">Next photo</span>
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-primary/50 px-4 py-3">
        <p className="font-display text-sm font-bold tracking-[0.2em] text-foreground">{photo.caption}</p>
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent">{photo.category}</p>
      </div>
    </motion.div>
  )
}
