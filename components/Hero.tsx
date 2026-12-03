'use client'

import { motion, type Variants } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '@/data/profile'
import { useBooted } from './BootProvider'
import { Terminal } from './Terminal'
import { WindowPanel } from './WindowPanel'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  const booted = useBooted()

  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-28">
      <motion.div
        initial={{ clipPath: 'inset(0% 50% 0% 50%)' }}
        animate={booted ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        <WindowPanel title="hello_world.exe" meta="PID 0x1A4 // RUNNING" bodyClassName="p-0">
          <div>
            <motion.div
              variants={container}
              initial="hidden"
              animate={booted ? 'show' : 'hidden'}
              className="flex min-w-0 flex-col gap-6 p-5 sm:p-8 lg:p-10"
            >
              <motion.p variants={item} className="font-mono text-xs tracking-[0.3em] text-electric">
                {'> ./introduce --verbose'}
              </motion.p>

              <motion.div variants={item} className="flex flex-col gap-3">
                <h1
                  id="hero-title"
                  data-text={profile.greeting}
                  className="glitch font-display text-4xl font-black leading-none tracking-wide text-accent text-glow sm:text-6xl 2xl:text-7xl"
                >
                  {profile.greeting}
                </h1>
                <p className="font-display text-xl tracking-wide text-foreground sm:text-2xl">
                  {"I'm "}
                  <span className="bg-primary/35 px-2 shadow-[0_0_18px_-4px_rgb(84_43_255/0.9)]">{profile.name}</span>
                  {'.'}
                </p>
              </motion.div>

              <motion.div variants={item} className="flex max-w-2xl flex-col gap-3 leading-relaxed text-muted-foreground">
                {profile.intro.map((paragraph) => (
                  <p key={paragraph} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </motion.div>

              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <motion.dl
                  variants={item}
                  className="grid grid-cols-1 border-l border-t border-primary/40 sm:grid-cols-2 lg:grid-cols-1"
                >
                  {profile.metadata.map((meta) => (
                    <div key={meta.label} className="flex flex-col gap-1 border-b border-r border-primary/40 px-3 py-2.5">
                      <dt className="font-mono text-[10px] tracking-[0.25em] text-electric">{meta.label}</dt>
                      <dd className="text-sm text-foreground">{meta.value}</dd>
                    </div>
                  ))}
                </motion.dl>

                <motion.div variants={item} className="min-w-0">
                  <Terminal start={booted} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </WindowPanel>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute -top-3 right-56 hidden lg:right-60 items-center gap-2 border border-accent/70 bg-background px-2.5 py-1 font-mono text-[10px] tracking-[0.25em] text-accent sm:flex"
      >
        <span className="size-1.5 animate-blink rounded-full bg-accent" />
        {'REC // LIVE PROFILE'}
      </div>

      <a
        href="#work"
        className="mt-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-muted-foreground transition-colors hover:text-accent"
      >
        <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
        {'SCROLL TO EXPLORE'}
      </a>
    </section>
  )
}
