'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'

const BOOT_LINES = [
  'BIOS v2.6.0 ............ OK',
  'mounting /dev/identity .. OK',
  'decrypting portfolio.img  OK',
  'loading visual_archive .. OK',
  'secure channel .......... ESTABLISHED',
]

const BAR_LENGTH = 24
const DURATION = 1700

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setProgress(100)
      setVisible(false)
      const fallbackTimer = setTimeout(onComplete, 600)
      return () => clearTimeout(fallbackTimer)
    }

    const html = document.documentElement
    html.style.overflow = 'hidden'
    const start = performance.now()
    let frame = 0
    let hideTimer: ReturnType<typeof setTimeout> | undefined
    let watchdogTimer: ReturnType<typeof setTimeout> | undefined
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined

    const finish = () => {
      setProgress(100)
      setVisible(false)
    }

    watchdogTimer = setTimeout(finish, 2500)
    fallbackTimer = setTimeout(onComplete, 3200)

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION)
      setProgress(Math.round(p * 100))
      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        hideTimer = setTimeout(finish, 280)
      }
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      if (hideTimer) clearTimeout(hideTimer)
      if (watchdogTimer) clearTimeout(watchdogTimer)
      if (fallbackTimer) clearTimeout(fallbackTimer)
      html.style.overflow = ''
    }
  }, [onComplete])

  const filled = Math.round((progress / 100) * BAR_LENGTH)
  const linesShown = Math.ceil((progress / 100) * BOOT_LINES.length)

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
        onComplete()
      }}
    >
      {visible ? (
        <motion.div
          key="boot"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background bg-grid px-6"
          exit={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0.4 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex w-full max-w-md flex-col gap-6">
            <p
              data-text={profile.handle}
              className="glitch font-display text-3xl font-black tracking-widest text-accent text-glow sm:text-4xl"
            >
              {profile.handle}
            </p>

            <ul className="flex min-h-36 flex-col gap-1 font-mono text-xs text-muted-foreground sm:text-sm">
              {BOOT_LINES.slice(0, linesShown).map((line) => (
                <li key={line}>
                  <span className="text-electric">{'> '}</span>
                  {line}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-3 font-mono text-sm">
              <span aria-hidden="true" className="text-primary text-glow-primary">
                {'['}
                <span className="text-accent">{'█'.repeat(filled)}</span>
                <span className="text-primary-deep">{'░'.repeat(BAR_LENGTH - filled)}</span>
                {']'}
              </span>
              <span className="tabular-nums text-foreground">{`${progress.toString().padStart(3, '0')}%`}</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
