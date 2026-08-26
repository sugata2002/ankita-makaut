import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, gsapContext, prefersReducedMotion } from '../../hooks/gsap'
import { company } from '../../data'

export default function Hero() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.to('.hero-img', {
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
      gsap.to('.hero-copy', {
        yPercent: 18,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
      gsap.fromTo(
        '.hero-fade',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 2.2
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const reduce = prefersReducedMotion()

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh]">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          srcSet="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=75 800w, https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80 1920w"
          sizes="100vw"
          alt="RAW architecture — a contemporary concrete and glass residence"
          className="hero-img h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/45 to-ink" />
      </div>

      <div className="hero-copy relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-4 pb-[20svh] pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:justify-center lg:px-10 lg:pb-16 lg:pt-24">
        <p className="hero-fade eyebrow mb-5 text-bone/80 sm:mb-7">
          <span className="inline-block h-px w-8 bg-raw sm:w-10" />
          {company.fullName} · Est. {company.founded}
        </p>

        <h1 className="display-xl max-w-5xl text-bone">
          <span className="hero-fade block">Creating &amp;</span>
          <span className="hero-fade block">Building</span>
          <span className="hero-fade block text-raw">the Change</span>
        </h1>

        <p className="hero-fade mt-5 max-w-xl text-sm leading-relaxed text-bone/75 sm:mt-8 sm:text-base lg:text-lg">
          Residential, commercial, interior, and exterior architecture — imagined,
          designed, and delivered by one accountable studio, across India.
        </p>

        <div className="hero-fade mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            <span className="btn-fill" />
            <span className="btn-label">Start a Project</span>
            <span className="btn-hover" aria-hidden="true">Start a Project</span>
          </a>
          <a href="#services" className="btn-outline w-full sm:w-auto">
            Our Services
          </a>
        </div>

        <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-bone/15 pt-5 text-[10px] uppercase tracking-[0.2em] text-bone/50 sm:mt-12 sm:gap-x-8 sm:pt-6 sm:text-[11px] sm:tracking-[0.25em]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-raw" />
            Serving {company.cities}
          </span>
          <span className="hidden h-3 w-px bg-bone/20 sm:block" />
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-raw" />
            Luxury · Minimal · Contemporary
          </span>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-bone/50 lg:flex">
        <span>Scroll</span>
        <motion.div
          className="h-8 w-px bg-raw"
          animate={reduce ? { scaleY: 1 } : { scaleY: [1, 0.3, 1], originY: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  )
}
