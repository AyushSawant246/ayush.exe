import { Briefcase, Cpu, Aperture } from 'lucide-react'
import { profile } from '@/data/profile'
import { SectionHeading } from './SectionHeading'
import { WindowPanel } from './WindowPanel'

const PANEL_ICONS = [Cpu, Aperture, Briefcase]

export function About() {
  const { intro, panels, philosophy } = profile.about

  return (
    <section id="about" aria-labelledby="about-title" className="flex scroll-mt-28 flex-col gap-8">
      <SectionHeading id="about-title" index="04" title="ABOUT.TXT" />

      <div data-reveal>
        <WindowPanel title="about.txt — notepad.exe" meta="UTF-8 // READ ONLY" bodyClassName="p-0">
          <div
            aria-hidden="true"
            className="flex gap-5 border-b border-primary/30 px-4 py-1.5 font-mono text-[11px] text-muted-foreground"
          >
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Help</span>
          </div>
          <div className="flex">
            <div
              aria-hidden="true"
              className="hidden select-none flex-col border-r border-primary/30 px-3 py-5 text-right font-mono text-xs leading-loose text-primary sm:flex"
            >
              {Array.from({ length: intro.length * 2 + 1 }, (_, i) => (
                <span key={i}>{String(i + 1).padStart(2, '0')}</span>
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-4 px-5 py-5 font-plex text-base leading-loose text-foreground sm:px-6">
              {intro.map((line, i) => (
                <p key={line} className="text-pretty">
                  {i === 0 ? <span className="text-accent">{'"'}</span> : null}
                  {line}
                  {i === intro.length - 1 ? (
                    <>
                      <span className="text-accent">{'"'}</span>
                      <span aria-hidden="true" className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
                    </>
                  ) : null}
                </p>
              ))}
            </div>
          </div>
        </WindowPanel>
      </div>

      <div data-reveal-group className="grid gap-4 md:grid-cols-3">
        {panels.map((panel, i) => {
          const Icon = PANEL_ICONS[i % PANEL_ICONS.length]
          return (
            <div
              key={panel.id}
              data-reveal-item
              className="group flex flex-col gap-4 glow-border bg-panel/85 p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:glow-border-accent md:even:mt-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.3em] text-electric">{`PANEL_${panel.id}`}</span>
                <Icon className="size-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-widest text-foreground group-hover:text-accent">
                {panel.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{panel.body}</p>
            </div>
          )
        })}
      </div>

      <figure
        data-reveal
        className="relative flex flex-col gap-3 overflow-hidden border-y border-accent/50 bg-accent/5 px-5 py-8 sm:px-10"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-electric">{'>> PHILOSOPHY.SYS'}</span>
        <blockquote className="text-balance font-display text-2xl font-bold leading-snug tracking-wide text-foreground sm:text-3xl">
          {philosophy}
        </blockquote>
      </figure>
    </section>
  )
}
