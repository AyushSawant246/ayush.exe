'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Fragment, useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { navLinks } from '@/data/social'
import { cn } from '@/lib/utils'
import { Marquee } from './Marquee'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const link of navLinks) {
      const el = document.getElementById(link.href.slice(1))
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/50 bg-background/85 shadow-[0_0_24px_-8px_rgb(84_43_255/0.6)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-12 w-full max-w-[1680px] items-center justify-between gap-4 px-4 md:px-6"
      >
        <a
          href="#home"
          className="group flex items-center font-mono text-sm font-bold tracking-[0.15em] text-foreground"
        >
          <span className="text-accent">{'['}</span>
          <span className="transition-colors group-hover:text-accent">{profile.handle}</span>
          <span className="text-accent">{']'}</span>
          <span aria-hidden="true" className="ml-1 h-4 w-2 animate-blink bg-accent" />
        </a>

        <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground lg:flex">
          <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-electric text-electric" />
          <span>{'NODE: MUMBAI-01 // ONLINE'}</span>
        </div>

        <ul className="hidden items-center font-mono text-xs tracking-[0.2em] md:flex">
          {navLinks.map((link, i) => {
            const isActive = active === link.href.slice(1)
            return (
              <Fragment key={link.href}>
                {i > 0 ? (
                  <li aria-hidden="true" className="px-2 text-primary">
                    {'/'}
                  </li>
                ) : null}
                <li>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative px-1 py-1 transition-colors hover:text-accent',
                      isActive ? 'text-accent text-glow' : 'text-muted-foreground',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              </Fragment>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex size-10 items-center justify-center border border-primary/60 text-foreground md:hidden"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-primary/40 bg-surface md:hidden"
          >
            <ul className="flex flex-col px-4 py-3">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-primary/20 py-3 font-display text-lg tracking-widest text-foreground transition-colors hover:text-accent"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-electric">{`0${i + 1}`}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Marquee items={profile.marquee} className="border-t border-primary/40 bg-surface/90 py-1.5" />
    </header>
  )
}
