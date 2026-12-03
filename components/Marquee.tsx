import { Fragment } from 'react'
import { cn } from '@/lib/utils'

type MarqueeProps = {
  items: readonly string[]
  className?: string
  reverse?: boolean
}

export function Marquee({ items, className, reverse = false }: MarqueeProps) {
  const sequence = [...items, ...items]

  return (
    <div className={cn('group relative overflow-hidden', className)}>
      <p className="sr-only">{items.join(', ')}</p>
      <div
        aria-hidden="true"
        className={cn(
          'flex w-max animate-marquee group-hover:[animation-play-state:paused]',
          reverse && '[animation-direction:reverse]',
        )}
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="flex shrink-0 items-center whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            {sequence.map((item, i) => (
              <Fragment key={`${copy}-${i}`}>
                <span className="text-foreground">{item}</span>
                <span className="px-4 text-accent">{'//'}</span>
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
