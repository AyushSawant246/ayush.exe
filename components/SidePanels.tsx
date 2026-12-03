'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'
import { AsciiPortrait } from './AsciiPortrait'
import { useBooted } from './BootProvider'
import { NowPlaying } from './NowPlaying'
import { WindowPanel } from './WindowPanel'

const TONE_CLASS = {
  electric: 'bg-electric text-electric',
  primary: 'bg-primary text-primary',
  accent: 'bg-accent text-accent',
} as const

// Rails flow with the page so every panel renders at its full height.
const RAIL_CLASS = 'hidden flex-col gap-4 self-start xl:flex [&>*]:shrink-0'

function useNow() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

function MumbaiClock() {
  const now = useNow()
  const time = now
    ? new Intl.DateTimeFormat('en-GB', {
        timeZone: profile.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now)
    : '--:--:--'
  const date = now
    ? new Intl.DateTimeFormat('en-GB', {
        timeZone: profile.timezone,
        weekday: 'short',
        day: '2-digit',
        month: 'short',
      }).format(now)
    : '---'

  return (
    <div className="flex flex-col gap-1">
      <p className="font-display text-3xl font-bold tabular-nums tracking-wider text-foreground">{time}</p>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{`${date} // IST`}</p>
    </div>
  )
}

function SessionUptime() {
  const now = useNow()
  const startRef = useRef<number | null>(null)
  if (now && startRef.current === null) startRef.current = now.getTime()
  const seconds = now && startRef.current ? Math.floor((now.getTime() - startRef.current) / 1000) : 0
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  return <span className="tabular-nums text-foreground">{`${mm}:${ss}`}</span>
}

export function SectionGifPanel({
  title,
  gifs,
  side,
}: {
  title: string
  gifs: string[]
  side: 'left' | 'right'
}) {
  const gridRef = useRef<HTMLUListElement>(null)
  const [visibleCount, setVisibleCount] = useState(gifs.length)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const updateCapacity = () => {
      const style = getComputedStyle(grid)
      const columnGap = Number.parseFloat(style.columnGap) || 0
      const rowGap = Number.parseFloat(style.rowGap) || 0
      const tileSize = (grid.clientWidth - columnGap) / 2
      const rows = Math.floor((grid.clientHeight + rowGap) / (tileSize + rowGap))
      setVisibleCount(Math.min(gifs.length, rows * 2))
    }

    updateCapacity()
    const observer = new ResizeObserver(updateCapacity)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [gifs.length])

  return (
    <aside
      aria-label={`${title.replace(/_/g, ' ')} GIF panel`}
      className={cn(
        'absolute inset-y-0 z-10 hidden w-[230px] xl:block 2xl:w-[260px]',
        side === 'left' ? 'xl:-left-[254px] 2xl:-left-[284px]' : 'xl:-right-[254px] 2xl:-right-[284px]',
      )}
    >
      <WindowPanel title={title} meta={`${Math.min(visibleCount, gifs.length)} FILES`} className="flex h-full flex-col" bodyClassName="min-h-0 flex-1 overflow-hidden p-2">
        <ul
          ref={gridRef}
          className="grid h-full min-h-0 content-start grid-cols-2 gap-2 overflow-hidden"
        >
          {gifs.slice(0, visibleCount).map((gif) => (
            <li key={gif} className="group relative aspect-square min-h-0 overflow-hidden border border-primary/40 bg-background">
              <Image
                src={`/gifs/${encodeURIComponent(gif)}`}
                alt={gif.replace(/\.gif$/i, '').replace(/[-_]/g, ' ')}
                fill
                sizes="130px"
                unoptimized
                className="object-contain saturate-75 transition-[filter,transform] group-hover:saturate-125"
              />
              <span aria-hidden="true" className="scanlines absolute inset-0" />
            </li>
          ))}
        </ul>
      </WindowPanel>
    </aside>
  )
}

function StatusList({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-2.5 font-mono text-[11px] tracking-[0.15em]', className)}>
      {profile.systemStatus.map((s, i) => (
        <li key={s.label} className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">{s.label}</span>
          <span className="flex items-center gap-2 text-foreground">
            <span
              aria-hidden="true"
              className={cn('size-1.5 animate-pulse-dot rounded-full', TONE_CLASS[s.tone])}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
            {s.value}
          </span>
        </li>
      ))}
    </ul>
  )
}

function SubjectPanel({ cols, className }: { cols: number; className?: string }) {
  const booted = useBooted()
  return (
    <WindowPanel title="subject.img" meta="UNKNOWN" className={className} bodyClassName="p-0">
      <AsciiPortrait
        src={profile.heroFigure}
        alt="ASCII art of an anonymous hooded figure, face hidden in shadow"
        start={booted}
        cols={cols}
        crop={0.92}
      />
    </WindowPanel>
  )
}

export function LeftRail() {
  return (
    <aside
      aria-label="Profile side panel"
      className={RAIL_CLASS}
    >
      <SubjectPanel cols={56} />

      <WindowPanel title="local_time.sys">
        <MumbaiClock />
      </WindowPanel>

      <WindowPanel title="interests.dir" meta={`${profile.interests.length} ITEMS`} bodyClassName="p-3">
        <ul className="flex flex-col gap-1.5 font-mono text-xs text-muted-foreground">
          {profile.interests.map((interest, i) => (
            <li key={interest} className="flex items-center gap-2 transition-colors hover:text-accent">
              <span className="text-electric">{`0${i + 1}`}</span>
              <span className="truncate">{interest}</span>
            </li>
          ))}
        </ul>
      </WindowPanel>

    </aside>
  )
}

export function RightRail() {
  return (
    <aside
      aria-label="System side panel"
      className={RAIL_CLASS}
    >
      <WindowPanel title="mumbai_night.raw" meta="CAM 02" bodyClassName="p-0">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={profile.sideArtwork}
            alt="Mumbai skyline at night"
            fill
            sizes="250px"
            className="object-cover grayscale contrast-125"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-primary mix-blend-color" />
          <span aria-hidden="true" className="absolute inset-0 scanlines" />
          <span aria-hidden="true" className="absolute inset-x-4 top-1/2 h-px bg-accent/60" />
          <span aria-hidden="true" className="absolute inset-y-4 left-1/2 w-px bg-accent/60" />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 border border-accent"
          />
          <span className="absolute bottom-2 left-2 bg-background/80 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-accent">
            {'● LIVE // 19.07N'}
          </span>
        </div>
      </WindowPanel>

      <WindowPanel title="status.mon" meta="SIMULATED">
        <StatusList />
        <div className="mt-4 flex items-center justify-between border-t border-primary/30 pt-3 font-mono text-[11px] tracking-[0.15em] text-muted-foreground">
          <span>{'SESSION UPTIME'}</span>
          <SessionUptime />
        </div>
      </WindowPanel>

      <NowPlaying />
    </aside>
  )
}

/** Shown on tablet and mobile in place of the side rails. */
export function CompactStatus() {
  return (
    <div data-reveal className="grid gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:hidden">
      <SubjectPanel cols={64} className="sm:row-span-3" />
      <WindowPanel title="local_time.sys" meta="MUMBAI">
        <MumbaiClock />
      </WindowPanel>
      <WindowPanel title="status.mon" meta="SIMULATED">
        <StatusList />
      </WindowPanel>
      <NowPlaying />
    </div>
  )
}
