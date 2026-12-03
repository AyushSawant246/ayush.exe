'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { music } from '@/data/music'
import { useBooted } from './BootProvider'

const FADE_IN_MS = 2500
const UNLOCK_EVENTS = ['pointerdown', 'keydown'] as const

type MusicState = {
  playing: boolean
  blocked: boolean
  elapsed: number
  duration: number
  toggle: () => void
}

const MusicContext = createContext<MusicState | null>(null)

export function useMusic() {
  const state = useContext(MusicContext)
  if (!state) throw new Error('useMusic must be used inside MusicProvider')
  return state
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const booted = useBooted()
  const audioRef = useRef<HTMLAudioElement>(null)
  const fadeFrameRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)

  const fadeIn = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const startedAt = performance.now()
    const step = (now: number) => {
      // rAF timestamps can precede performance.now() captured at fade start, so clamp below zero too.
      const progress = Math.min(1, Math.max(0, (now - startedAt) / FADE_IN_MS))
      audio.volume = progress
      if (progress < 1) fadeFrameRef.current = requestAnimationFrame(step)
    }
    cancelAnimationFrame(fadeFrameRef.current)
    fadeFrameRef.current = requestAnimationFrame(step)
  }, [])

  const start = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !audio.paused) return
    audio.volume = 0
    try {
      await audio.play()
      setBlocked(false)
      fadeIn()
    } catch {
      setBlocked(true)
    }
  }, [fadeIn])

  const pause = useCallback(() => {
    cancelAnimationFrame(fadeFrameRef.current)
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) void start()
    else pause()
  }, [start, pause])

  useEffect(() => {
    if (booted) void start()
  }, [booted, start])

  useEffect(() => {
    if (!blocked) return
    const unlock = () => void start()
    UNLOCK_EVENTS.forEach((event) => window.addEventListener(event, unlock))
    return () => UNLOCK_EVENTS.forEach((event) => window.removeEventListener(event, unlock))
  }, [blocked, start])

  useEffect(() => {
    return () => cancelAnimationFrame(fadeFrameRef.current)
  }, [])

  const value = useMemo(
    () => ({ playing, blocked, elapsed, duration, toggle }),
    [playing, blocked, elapsed, duration, toggle],
  )

  return (
    <MusicContext.Provider value={value}>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
      />
      {children}
    </MusicContext.Provider>
  )
}
