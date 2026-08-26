import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'

const features = [
  {
    icon: 'M3 21V8l9-5 9 5v13M9 21v-6h6v6',
    title: 'One Accountable Studio',
    body: 'Every discipline under one roof and one accountable team — from the first sketch to the final build. No handoffs, no excuses, no finger-pointing.'
  },
  {
    icon: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    title: 'Design With Purpose',
    body: 'Every project begins with understanding — people, context, culture, and environment. Good design solves real problems.'
  },
  {
    icon: 'M12 2v20M17 7l-5 5-5-5M17 17l-5-5-5 5',
    title: 'Craft & Execution',
    body: 'A vision only becomes architecture when ideas are translated into precise, well-built spaces — on time, on budget, without compromise.'
  }
]

export default function WhyRaw() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.why-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="why" ref={ref} className="section-y bg-ink">
      <div className="wrap">
        <p className="eyebrow">
          <span className="inline-block h-px w-10 bg-raw" />
          Why RAW
        </p>
        <SectionHeading className="mt-4 sm:mt-5" title={'Built for the way\nyou live and work'} />

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 lg:mt-16 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="why-card group border border-ink-line bg-ink-soft p-6 transition-all duration-500 hover:border-raw/40 hover:bg-ink-card sm:p-8 lg:p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-raw/30 text-raw transition-all duration-500 group-hover:border-raw group-hover:bg-raw group-hover:text-white sm:h-14 sm:w-14">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className="mt-6 font-display text-xl text-bone sm:mt-8 sm:text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist sm:mt-4">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
