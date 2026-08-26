import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'
import { services } from '../../data'

export default function Services() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.svc-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: { each: 0.08, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="section-y bg-ink-soft">
      <div className="wrap">
        <SectionHeading eyebrow="Our Services" title={'Everything your space\nneeds. Under one studio.'} />

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-mist sm:mt-6 lg:text-base">
          From residential to commercial, interiors to renovation — every
          discipline under one roof and one accountable team. That means no
          handoffs between vendors, no decisions lost in translation. Just one
          studio, responsible from concept to completion.
        </p>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              to="/portfolio"
              key={s.no}
              className="svc-card group relative flex min-w-0 flex-col border border-ink-line bg-ink p-6 transition-all duration-500 hover:border-raw/40 hover:bg-ink-card sm:p-8 lg:p-10 lg:hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl text-ink-line transition-colors duration-500 group-hover:text-raw sm:text-5xl lg:text-6xl">
                  {s.no}
                </span>
                <span className="text-raw opacity-100 transition-transform duration-300 group-hover:translate-x-1 lg:translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100" aria-hidden="true">
                  →
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl text-bone transition-colors duration-300 group-hover:text-raw sm:mt-10 sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist sm:mt-4">{s.body}</p>
              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 border-t border-ink-line pt-5 sm:mt-8 sm:pt-6">
                {s.tags.map((t) => (
                  <span key={t} className="text-[11px] uppercase tracking-[0.15em] text-mist/70">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
