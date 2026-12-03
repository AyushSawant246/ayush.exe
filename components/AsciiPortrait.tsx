'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const RAMP = ' .,:;-=+*#%@'
const SCRAMBLE = '!<>-_\\/[]{}=+*^?#01'
const CHAR_ASPECT = 0.6

type AsciiPortraitProps = {
  src: string
  alt: string
  start: boolean
  cols?: number
  /** Fraction of the source image height to keep (crops empty space below the shoulders). */
  crop?: number
}

function randomChar() {
  return SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)]
}

function scrambleLine(line: string) {
  let out = ''
  for (const ch of line) out += ch === ' ' ? ' ' : randomChar()
  return out
}

export function AsciiPortrait({ src, alt, start, cols = 76, crop = 0.8 }: AsciiPortraitProps) {
  const [ascii, setAscii] = useState<string[] | null>(null)
  const [display, setDisplay] = useState<string[] | null>(null)
  const [mode, setMode] = useState<'ascii' | 'raw'>('ascii')
  const [aspect, setAspect] = useState(0.72)
  const settled = useRef(false)

  useEffect(() => {
    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.src = src
    img.onload = () => {
      const sourceH = img.height * crop
      const rows = Math.round(cols * CHAR_ASPECT * (sourceH / img.width))
      const canvas = document.createElement('canvas')
      canvas.width = cols
      canvas.height = rows
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(img, 0, 0, img.width, sourceH, 0, 0, cols, rows)
      const { data } = ctx.getImageData(0, 0, cols, rows)
      const lines: string[] = []
      for (let y = 0; y < rows; y++) {
        let line = ''
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
          const boosted = Math.min(1, Math.max(0, Math.pow(Math.max(0, lum - 0.04), 0.7) * 1.6))
          line += RAMP[Math.min(RAMP.length - 1, Math.floor(boosted * RAMP.length))]
        }
        lines.push(line)
      }
      setAspect(img.width / sourceH)
      setAscii(lines)
      setDisplay(lines.map(scrambleLine))
    }
  }, [src, cols, crop])

  useEffect(() => {
    if (!ascii || !start) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(ascii)
      settled.current = true
      return
    }

    const begin = performance.now()
    const duration = 1400
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - begin) / duration)
      const revealed = Math.floor(p * ascii.length)
      setDisplay(ascii.map((line, i) => (i < revealed ? line : scrambleLine(line))))
      if (p < 1) frame = requestAnimationFrame(tick)
      else settled.current = true
    }
    frame = requestAnimationFrame(tick)

    const glitch = setInterval(() => {
      if (!settled.current) return
      const row = Math.floor(Math.random() * ascii.length)
      const span = 1 + Math.floor(Math.random() * 3)
      setDisplay(ascii.map((line, i) => (i >= row && i < row + span ? scrambleLine(line) : line)))
      setTimeout(() => setDisplay(ascii), 140)
    }, 2600)

    return () => {
      cancelAnimationFrame(frame)
      clearInterval(glitch)
    }
  }, [ascii, start])

  return (
    <figure className="relative flex h-full flex-col">
      <div className="absolute left-3 top-3 z-10 flex border border-primary/60 bg-background/80 font-mono text-[10px] tracking-[0.2em]">
        {(['ascii', 'raw'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={cn(
              'px-2.5 py-1.5 uppercase transition-colors',
              mode === m ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="relative w-full overflow-hidden" style={{ aspectRatio: aspect }}>
        <div className="@container absolute inset-0">
          {mode === 'ascii' ? (
            display ? (
              <pre
                aria-hidden="true"
                className="select-none whitespace-pre font-sans font-bold leading-none text-foreground/85"
                style={{ fontSize: `calc(100cqw / ${cols * CHAR_ASPECT})` }}
              >
                {display.join('\n')}
              </pre>
            ) : (
              <p className="p-6 font-mono text-xs text-muted-foreground">{'rendering portrait...'}</p>
            )
          ) : (
            <>
              <Image
                src={src}
                alt=""
                fill
                priority
                sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top grayscale contrast-125"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-primary mix-blend-color" />
            </>
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/4 animate-scan-band bg-accent/10 mix-blend-screen"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 scanlines" />
        </div>
      </div>

      <figcaption className="sr-only">{alt}</figcaption>
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-2 whitespace-nowrap border-t border-primary/40 px-3 py-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground"
      >
        <span className="truncate">{`ID: UNKNOWN // ${mode.toUpperCase()}`}</span>
        <span className="text-electric">{`${cols}x${ascii?.length ?? 0}`}</span>
      </div>
    </figure>
  )
}
