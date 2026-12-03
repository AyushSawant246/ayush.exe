'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useBooted } from './BootProvider'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Central GSAP/ScrollTrigger layer. Sections opt in with data attributes:
 * data-reveal, data-reveal-group + data-reveal-item, data-reveal-image,
 * data-parallax="-20", data-journey + data-journey-line.
 */
export function ScrollAnimations() {
  const booted = useBooted()

  useGSAP(
    () => {
      if (!booted) return
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 40,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
          const items = group.querySelectorAll('[data-reveal-item]')
          if (!items.length) return
          gsap.from(items, {
            autoAlpha: 0,
            y: 36,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          })
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal-image]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.to(el, {
            yPercent: Number(el.dataset.parallax) || -20,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })

        const line = document.querySelector('[data-journey-line]')
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-journey]',
                start: 'top 65%',
                end: 'bottom 65%',
                scrub: 0.6,
              },
            },
          )
        }
      })

      ScrollTrigger.refresh()
      return () => mm.revert()
    },
    { dependencies: [booted] },
  )

  return null
}
