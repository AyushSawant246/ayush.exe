import { ArrowUpRight, AtSign, Camera, Code, Network } from 'lucide-react'
import { profile } from '@/data/profile'
import { socials } from '@/data/social'
import { ContactForm } from './ContactForm'
import { WindowPanel } from './WindowPanel'

const ICONS = { EMAIL: AtSign, INSTAGRAM: Camera, LINKEDIN: Network, GITHUB: Code } as const

const BLIPS = [
  { top: '28%', left: '62%', delay: '0s' },
  { top: '64%', left: '30%', delay: '0.8s' },
  { top: '46%', left: '78%', delay: '1.6s' },
]

function Radar() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-full border border-primary/60 bg-background/70">
      {[15, 30, 45].map((inset) => (
        <span key={inset} className="absolute rounded-full border border-primary/35" style={{ inset: `${inset}%` }} />
      ))}
      <span className="absolute inset-x-0 top-1/2 h-px bg-primary/40" />
      <span className="absolute inset-y-0 left-1/2 w-px bg-primary/40" />
      <span className="absolute inset-0 animate-radar rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_290deg,rgb(255_36_184/0.45)_360deg)]" />
      {BLIPS.map((b) => (
        <span
          key={b.top}
          className="absolute size-2 animate-pulse-dot rounded-full bg-electric text-electric"
          style={{ top: b.top, left: b.left, animationDelay: b.delay }}
        />
      ))}
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.25em] text-accent">
        {'SCANNING'}
      </span>
    </div>
  )
}

export function Contact() {
  const { heading, body } = profile.contact

  return (
    <section id="contact" aria-labelledby="contact-title" className="flex scroll-mt-28 flex-col gap-10">
      <div data-reveal className="flex flex-col gap-5">
        <p className="font-mono text-xs tracking-[0.3em] text-electric">{'// SECTION 08 — OPEN CHANNEL'}</p>
        <h2
          id="contact-title"
          data-text={heading}
          className="glitch text-balance font-display text-4xl font-black leading-[1.05] tracking-wide text-accent text-glow sm:text-6xl xl:text-7xl"
        >
          {heading}
        </h2>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{body}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div data-reveal className="flex flex-col gap-6">
          <ul className="flex flex-col border-t border-primary/50">
            {socials.map((s) => {
              const Icon = ICONS[s.label]
              const external = !s.href.startsWith('mailto:')
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="group flex items-center gap-4 border-b border-primary/50 py-4 transition-colors hover:bg-accent/5"
                  >
                    <Icon className="size-5 text-electric transition-colors group-hover:text-accent" aria-hidden="true" />
                    <span className="flex-1 font-display text-base font-bold tracking-[0.2em] text-foreground group-hover:text-accent">
                      {s.label}
                    </span>
                    <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{s.handle}</span>
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
          <Radar />
        </div>

        <div data-reveal>
          <WindowPanel title="new_transmission.msg" meta="ENCRYPTED // TLS" accent>
            <ContactForm />
          </WindowPanel>
        </div>
      </div>
    </section>
  )
}
