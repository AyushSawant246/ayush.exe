'use client'

import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { profile } from '@/data/profile'
import { SectionHeading } from './SectionHeading'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="tabular-nums">
      {String(display).padStart(2, '0')}
      {suffix}
    </span>
  )
}

export function Statistics() {
  return (
    <section aria-labelledby="stats-title" className="flex flex-col gap-8">
      <SectionHeading id="stats-title" index="07" title="SYS_METRICS" />

      <p
        data-reveal
        className="self-start border border-electric/50 px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-electric"
      >
        {'SAMPLE DATA // PLACEHOLDER VALUES — EDIT data/profile.ts'}
      </p>

      <dl data-reveal-group className="grid grid-cols-2 border-l border-t border-primary/50 lg:grid-cols-4">
        {profile.stats.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal-item
            className="group relative flex flex-col-reverse gap-3 border-b border-r border-primary/50 bg-panel/70 p-4 transition-colors hover:bg-accent/5 sm:p-6"
          >
            <dt className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground sm:text-[11px]">{stat.label}</dt>
            <dd className="font-display text-4xl font-black text-accent text-glow sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
            <span aria-hidden="true" className="absolute right-3 top-3 font-mono text-[10px] text-electric">
              {`M_0${i + 1}`}
            </span>
          </div>
        ))}
      </dl>
    </section>
  )
}
