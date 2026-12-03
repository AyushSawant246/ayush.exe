import { About } from '@/components/About'
import { BootProvider } from '@/components/BootProvider'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Journey } from '@/components/Journey'
import { MusicProvider } from '@/components/MusicProvider'
import { Navigation } from '@/components/Navigation'
import { Photography } from '@/components/Photography'
import { Projects } from '@/components/Projects'
import { ScrollAnimations } from '@/components/ScrollAnimations'
import { CompactStatus, LeftRail, RightRail } from '@/components/SidePanels'
import { Skills } from '@/components/Skills'
import { Statistics } from '@/components/Statistics'

export default function Page() {
  return (
    <BootProvider>
      <MusicProvider>
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-grid" />
        <div aria-hidden="true" className="noise-overlay" />
        <div aria-hidden="true" className="crt-overlay" />

        <Navigation />

        <div className="mx-auto grid w-full max-w-[1680px] gap-6 px-4 pb-24 pt-28 md:px-6 xl:grid-cols-[230px_minmax(0,1fr)_230px] 2xl:grid-cols-[260px_minmax(0,1fr)_260px]">
          <LeftRail />
          <main className="flex min-w-0 flex-col gap-24 md:gap-32">
            <Hero />
            <CompactStatus />
            <Projects />
            <Photography />
            <About />
            <Skills />
            <Journey />
            <Statistics />
            <Contact />
          </main>
          <RightRail />
        </div>

        <Footer />
        <ScrollAnimations />
      </MusicProvider>
    </BootProvider>
  )
}
