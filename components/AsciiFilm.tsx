'use client'

import { useEffect, useRef, useState } from 'react'
import { film } from '@/data/ascii-film'

export function AsciiFilm({ onEnd }: { onEnd: () => void }) {
  const [index, setIndex] = useState(0)
  const onEndRef = useRef(onEnd)
  const doneRef = useRef(false)

  useEffect(() => {
    onEndRef.current = onEnd
  })

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      onEndRef.current()
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }

    const isLast = index >= film.length - 1
    const timer = setTimeout(isLast ? finish : () => setIndex((i) => i + 1), film[index].ms)
    return () => clearTimeout(timer)
  }, [index])

  useEffect(() => {
    const skip = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || doneRef.current) return
      doneRef.current = true
      onEndRef.current()
    }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [])

  const [caption, ...scene] = film[index].lines

  return (
    <div className="my-1">
      <p className="sr-only">Playing a short ASCII film called The Cookie Heist. Press Escape to skip.</p>
      <pre aria-hidden="true" className="overflow-x-auto text-[12px] leading-tight">
        <span className="text-accent">{caption}</span>
        {'\n'}
        <span className="text-foreground">{scene.join('\n')}</span>
      </pre>
      <p aria-hidden="true" className="mt-1 text-[10px] tracking-[0.2em] text-muted-foreground">
        {`REC ${String(index + 1).padStart(2, '0')}/${film.length} // ESC TO SKIP`}
      </p>
    </div>
  )
}
