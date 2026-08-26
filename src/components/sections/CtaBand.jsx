import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, gsapContext, prefersReducedMotion } from '../../hooks/gsap'
import { company } from '../../data'

export default function CtaBand() {
  const ref = useRef(null)
  const reduce = prefersReducedMotion()

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.cta-el',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-ink-line bg-ink-soft">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-soft via-ink-soft/70 to-ink-soft" />

      <div className="wrap relative z-10 py-16 text-center sm:py-24 lg:py-32">
        <p className="cta-el text-[11px] font-semibold uppercase tracking-[0.3em] text-raw sm:text-[12px] sm:tracking-[0.35em]">
          Work with us
        </p>
        <h2 className="cta-el display mt-5 text-bone sm:mt-6">
          Ready to build
          <span className="text-raw"> the change?</span>
        </h2>
        <p className="cta-el mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mist sm:mt-6 lg:text-base">
          Tell us about your project — a home, a villa, an office, or a vision still
          taking shape. We respond within 48 hours.
        </p>
        <div className="cta-el mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            <span className="btn-fill" />
            <span className="btn-label">Start a Project</span>
            <span className="btn-hover" aria-hidden="true">Start a Project</span>
          </a>
          <a href="#services" className="btn-outline w-full sm:w-auto">
            Explore Services
          </a>
        </div>
        <p className="cta-el mt-8 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-mist/70 sm:mt-10 sm:text-[11px] sm:tracking-[0.3em]">
          <motion.span
            className="inline-block h-1.5 w-1.5 rounded-full bg-raw"
            animate={reduce ? { opacity: 1 } : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          One studio · Every space · {company.cities}
        </p>
      </div>
    </section>
  )
}
