import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  index: string
  title: string
  description?: string
  className?: string
}

export function SectionHeading({ id, index, title, description, className }: SectionHeadingProps) {
  return (
    <header data-reveal className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-electric">
        <span>{`// SECTION ${index}`}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-primary/40" />
        <span aria-hidden="true" className="text-muted-foreground">
          {'[ OK ]'}
        </span>
      </div>
      <h2
        id={id}
        data-text={title}
        className="glitch break-words font-display text-3xl font-black uppercase tracking-wider text-accent text-glow sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </header>
  )
}
