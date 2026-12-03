import { journey } from '@/data/journey'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

export function Journey() {
  return (
    <section aria-labelledby="journey-title" className="flex flex-col gap-10">
      <SectionHeading
        id="journey-title"
        index="06"
        title="MY_JOURNEY.LOG"
        description="A running log of where my attention has gone. Edit the entries in data/journey.ts."
      />

      <div data-journey className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px bg-primary/30 md:left-1/2" />
        <span
          aria-hidden="true"
          data-journey-line
          className="absolute bottom-0 left-4 top-0 w-px origin-top bg-accent shadow-[0_0_12px_rgb(255_36_184/0.8)] md:left-1/2"
        />

        <ol className="flex flex-col gap-10">
          {journey.map((entry, i) => {
            const right = i % 2 === 1
            return (
              <li
                key={entry.id}
                data-reveal
                className={cn('relative pl-12 md:w-1/2 md:pl-0', right ? 'md:ml-auto md:pl-12' : 'md:pr-12')}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-4 top-5 size-3 -translate-x-1/2 rotate-45 border border-accent bg-background',
                    right ? 'md:left-0' : 'md:left-auto md:right-0 md:translate-x-1/2',
                  )}
                />
                <article className="group flex flex-col gap-3 glow-border bg-panel/85 p-5 transition-[border-color,box-shadow] duration-300 hover:glow-border-accent">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.25em]">
                    <span className="text-electric">{`LOG_ENTRY_${entry.id}`}</span>
                    <span className="border border-primary/50 px-2 py-0.5 text-muted-foreground">{entry.tag}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-wider text-foreground group-hover:text-accent sm:text-xl">
                    <span className="text-accent">{`${entry.id} — `}</span>
                    {entry.title}
                  </h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{entry.body}</p>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
