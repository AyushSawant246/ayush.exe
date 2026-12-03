'use client'

import { Pause, Play } from 'lucide-react'
import { music } from '@/data/music'
import { useMusic } from './MusicProvider'
import { WindowPanel } from './WindowPanel'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '--:--'
  const total = Math.floor(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export function NowPlaying({ className }: { className?: string }) {
  const { playing, blocked, elapsed, duration, toggle } = useMusic()
  const progress = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0

  return (
    <WindowPanel title={music.title} meta={music.meta} className={className} bodyClassName="flex flex-col gap-3 p-3">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold uppercase tracking-wider text-foreground">{music.track}</p>
          <p className="truncate font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{music.artist}</p>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause track' : 'Play track'}
          className="flex size-10 shrink-0 items-center justify-center border border-accent text-accent transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
        </button>
      </div>

      <div
        role="progressbar"
        aria-label="Track progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-valuetext={`${formatTime(elapsed)} of ${formatTime(duration)}`}
        className="h-1.5 w-full overflow-hidden bg-primary-deep/40"
      >
        <div className="h-full bg-accent transition-[width] duration-200 ease-linear" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex justify-between font-mono text-[10px] tabular-nums text-muted-foreground">
        <span>{formatTime(elapsed)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {blocked && !playing ? (
        <p role="status" className="font-mono text-[11px] text-accent">
          {'> browser blocked autoplay. tap anywhere to start'}
        </p>
      ) : null}
    </WindowPanel>
  )
}
