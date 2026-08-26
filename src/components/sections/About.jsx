import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../../hooks/gsap'
import { company } from '../../data'

export default function About() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.about-img',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
          scrollTrigger: { trigger: ref.current, start: 'top 75%' }
        }
      )
      gsap.fromTo(
        '.about-par',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 72%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="section-y bg-ink">
      <div className="wrap">
        <p className="about-par eyebrow">
          <span className="inline-block h-px w-10 bg-raw" />
          About the practice
        </p>

        <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12">
          <h2 className="display text-bone">
            <span className="about-par block">We design spaces.</span>
            <span className="about-par block">
              We own <span className="text-raw">the outcome.</span>
            </span>
          </h2>
          <div className="about-par flex items-start justify-between gap-6">
            <p className="max-w-md text-sm leading-relaxed text-mist">
              Residential, commercial, interior, and exterior — every discipline
              under one roof, one accountable team, from first sketch to final build.
            </p>
            <a href="#contact" className="group hidden shrink-0 items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.25em] text-bone lg:flex">
              Learn more
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:mt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="about-img relative aspect-[4/3] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
              srcSet="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=75 800w, https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80 1600w"
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="A courtyard house with warm stone and deep eaves"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 sm:gap-6">
            <p className="about-par text-base leading-relaxed text-bone/90 sm:text-lg">
              {company.fullName} represents architecture in its most honest form —
              a process of exploration, evolution, and transformation. Every idea
              begins as an unfinished thought, a possibility waiting to be shaped.
            </p>
            <p className="about-par text-base leading-relaxed text-mist sm:text-lg">
              Founded by <span className="text-bone">{company.founder}</span> in{' '}
              {company.founded}, RAW was built with the ambition to bridge imagination
              and execution — moving beyond architecture as a service, towards
              architecture as a tool for positive change.
            </p>
            <p className="about-par text-base leading-relaxed text-mist sm:text-lg">
              Through design, collaboration, and execution, ideas evolve into
              meaningful spaces that influence the way people live, work, and connect.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
