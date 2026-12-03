'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AsciiFilm } from '@/components/AsciiFilm'
import { filmEndCard, filmTitle } from '@/data/ascii-film'
import { profile } from '@/data/profile'
import { socials } from '@/data/social'
import { cn } from '@/lib/utils'

type Line = { text: string; tone: 'out' | 'in' | 'ok' | 'warn' | 'film' }

const COMMANDS: Record<string, () => Line[]> = {
  help: () => [
    { text: 'available commands:', tone: 'out' },
    { text: '  whoami     interests   socials', tone: 'ok' },
    { text: '  location   philosophy  fun', tone: 'ok' },
    { text: '  clear', tone: 'ok' },
  ],
  whoami: () => [{ text: `${profile.name} // ${profile.location}`, tone: 'out' }],
  interests: () => [{ text: profile.interests.join(' / ').toLowerCase(), tone: 'out' }],
  socials: () => socials.map((s) => ({ text: `${s.label.toLowerCase().padEnd(10)} ${s.handle}`, tone: 'out' as const })),
  location: () => [{ text: `${profile.location} — ${profile.coordinates}`, tone: 'out' }],
  philosophy: () => [{ text: profile.about.philosophy, tone: 'ok' }],
  sudo: () => [{ text: 'nice try. permission denied.', tone: 'warn' }],
}

function toneFor(text: string): Line['tone'] {
  return /active|online|unlimited/.test(text) ? 'ok' : 'out'
}

export function Terminal({ start }: { start: boolean }) {
  const [lines, setLines] = useState<Line[]>([])
  const [typing, setTyping] = useState('')
  const [ready, setReady] = useState(false)
  const [input, setInput] = useState('')
  const [playing, setPlaying] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!start) return
    const script = profile.terminal
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLines(script.map((text) => ({ text, tone: toneFor(text) })))
      setReady(true)
      return
    }

    let lineIndex = 0
    let charIndex = 0
    let timer: ReturnType<typeof setTimeout>

    const step = () => {
      const target = script[lineIndex]
      if (charIndex <= target.length) {
        setTyping(target.slice(0, charIndex))
        charIndex++
        timer = setTimeout(step, 22 + Math.random() * 30)
        return
      }
      setLines((prev) => [...prev, { text: target, tone: toneFor(target) }])
      setTyping('')
      lineIndex++
      charIndex = 0
      if (lineIndex < script.length) timer = setTimeout(step, 240)
      else {
        setLines((prev) => [...prev, { text: "type 'help' to interact", tone: 'warn' }])
        setReady(true)
      }
    }
    timer = setTimeout(step, 500)
    return () => clearTimeout(timer)
  }, [start])

  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines, typing, playing])

  const endFilm = useCallback(() => {
    setPlaying(false)
    setLines((prev) => [
      ...prev,
      { text: filmEndCard, tone: 'film' },
      { text: "film ended. type 'fun' to replay", tone: 'warn' },
    ])
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
  }, [])

  const run = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const command = input.trim().toLowerCase()
    setInput('')
    if (!command) return
    if (command === 'clear') {
      setLines([])
      return
    }
    if (command === 'fun') {
      setLines((prev) => [
        ...prev,
        { text: `$ ${command}`, tone: 'in' },
        { text: `> now playing: ${filmTitle}`, tone: 'ok' },
      ])
      setPlaying(true)
      return
    }
    const key = command.split(' ')[0]
    const output = COMMANDS[key]?.() ?? [{ text: `command not found: ${key}`, tone: 'warn' as const }]
    setLines((prev) => [...prev, { text: `$ ${command}`, tone: 'in' }, ...output])
  }

  return (
    <div className="glow-border bg-background/90 font-mono text-[13px]">
      <div className="flex items-center justify-between border-b border-primary/40 px-3 py-1.5 text-[10px] tracking-[0.2em] text-muted-foreground">
        <span>{'TERMINAL — guest@yourname: ~'}</span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-electric text-electric" />
          {ready ? 'LIVE' : 'BOOTING'}
        </span>
      </div>
      <div
        ref={bodyRef}
        role="log"
        aria-live="polite"
        aria-label="Profile terminal output"
        onClick={() => inputRef.current?.focus()}
        className="h-52 overflow-y-auto px-3 py-3 leading-relaxed"
      >
        {lines.map((line, i) =>
          line.tone === 'film' ? (
            <pre key={i} className="my-1 overflow-x-auto text-[12px] leading-tight text-foreground">
              {line.text}
            </pre>
          ) : (
          <p
            key={i}
            className={cn(
              'whitespace-pre-wrap break-words',
              line.tone === 'ok' && 'text-electric',
              line.tone === 'in' && 'text-foreground',
              line.tone === 'warn' && 'text-accent',
              line.tone === 'out' && 'text-muted-foreground',
            )}
          >
            {line.text}
          </p>
          ),
        )}
        {playing ? <AsciiFilm onEnd={endFilm} /> : null}
        {typing ? (
          <p className="text-muted-foreground">
            {typing}
            <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-accent" />
          </p>
        ) : null}
        {ready && !playing ? (
          <form onSubmit={run} className="flex items-center gap-2">
            <label htmlFor="terminal-input" className="shrink-0 text-accent">
              {'$'}
              <span className="sr-only">Enter a terminal command</span>
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="help"
              className="w-full bg-transparent text-foreground caret-accent outline-none placeholder:text-muted-foreground/50"
            />
          </form>
        ) : null}
      </div>
    </div>
  )
}
