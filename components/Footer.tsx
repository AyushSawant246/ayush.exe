import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'
import { Marquee } from './Marquee'

export function Footer() {
  return (
    <footer className="relative border-t border-primary/50 bg-surface/90">
      <Marquee
        items={[profile.footer.tagline, profile.handle, profile.location.toUpperCase()]}
        reverse
        className="border-b border-primary/40 py-2"
      />
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-10 px-4 py-12 md:px-6">
        <p
          data-text={`[${profile.handle}]`}
          className="glitch break-all font-display text-[11vw] font-black leading-none tracking-tight text-primary text-glow-primary md:text-[8vw] xl:text-[7rem]"
        >
          {`[${profile.handle}]`}
        </p>
        <div className="flex flex-col gap-4 border-t border-primary/40 pt-6 font-mono text-xs tracking-[0.25em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground">{profile.footer.tagline}</p>
          <p>{`© ${profile.footer.year} ALL RIGHTS RESERVED.`}</p>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-accent">
            {'BACK TO TOP'}
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
