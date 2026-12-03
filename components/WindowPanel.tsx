import { cn } from '@/lib/utils'

type WindowPanelProps = {
  title: string
  meta?: string
  accent?: boolean
  className?: string
  bodyClassName?: string
  children: React.ReactNode
}

export function WindowPanel({
  title,
  meta,
  accent = false,
  className,
  bodyClassName,
  children,
}: WindowPanelProps) {
  return (
    <div
      className={cn(
        'relative bg-panel/85 backdrop-blur-sm',
        accent ? 'glow-border-accent' : 'glow-border',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b-(length:--frame-width) border-primary/70 bg-primary-deep/25 px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="flex shrink-0 gap-1">
            <span className="size-2 bg-accent" />
            <span className="size-2 bg-primary" />
            <span className="size-2 bg-electric" />
          </span>
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {title}
          </span>
        </div>
        {meta ? (
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/80 sm:inline">
            {meta}
          </span>
        ) : null}
      </div>
      <div className={cn('p-4', bodyClassName)}>{children}</div>
    </div>
  )
}
