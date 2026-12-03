import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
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
import { CompactStatus, LeftRail, RightRail, SectionGifPanel } from '@/components/SidePanels'
import { Skills } from '@/components/Skills'
import { Statistics } from '@/components/Statistics'
import { getGifPanels } from '@/data/gif-panels'

export default async function Page() {
  const gifFiles = (await readdir(join(process.cwd(), 'gifs'), { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.gif'))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b))
  const sectionGifs = getGifPanels(gifFiles)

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
            <div className="relative min-w-0">
              <SectionGifPanel title="section_02_left.dir" gifs={sectionGifs[0].left} side="left" />
              <About />
              <SectionGifPanel title="section_02_right.dir" gifs={sectionGifs[0].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_03_left.dir" gifs={sectionGifs[1].left} side="left" />
              <Projects />
              <SectionGifPanel title="section_03_right.dir" gifs={sectionGifs[1].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_04_left.dir" gifs={sectionGifs[2].left} side="left" />
              <Skills />
              <SectionGifPanel title="section_04_right.dir" gifs={sectionGifs[2].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_05_left.dir" gifs={sectionGifs[3].left} side="left" />
              <Photography />
              <SectionGifPanel title="section_05_right.dir" gifs={sectionGifs[3].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_06_left.dir" gifs={sectionGifs[4].left} side="left" />
              <Journey />
              <SectionGifPanel title="section_06_right.dir" gifs={sectionGifs[4].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_07_left.dir" gifs={sectionGifs[5].left} side="left" />
              <Statistics />
              <SectionGifPanel title="section_07_right.dir" gifs={sectionGifs[5].right} side="right" />
            </div>
            <div className="relative min-w-0">
              <SectionGifPanel title="section_08_left.dir" gifs={sectionGifs[6].left} side="left" />
              <Contact />
              <SectionGifPanel title="section_08_right.dir" gifs={sectionGifs[6].right} side="right" />
            </div>
          </main>
          <RightRail />
        </div>

        <Footer />
        <ScrollAnimations />
      </MusicProvider>
    </BootProvider>
  )
}
