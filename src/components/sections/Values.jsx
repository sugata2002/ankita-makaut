import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'
import { values } from '../../data'

export default function Values() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.val-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 72%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="values" ref={ref} className="section-y bg-ink-soft">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeading eyebrow="Our Principles" title={'A practice built on\nprinciples that work'} />
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            Six principles guide every project, every decision, and every space we
            shape — from the first sketch to the final build.
          </p>
        </div>

        <div className="mt-10 divide-y divide-ink-line border-y border-ink-line sm:mt-14 lg:mt-16">
          {values.map((v) => (
            <div
              key={v.no}
              className="val-row group grid gap-2 py-6 transition-colors duration-500 hover:bg-ink-card sm:gap-3 sm:py-8 lg:grid-cols-[90px_1fr_1.4fr] lg:items-center lg:gap-10 lg:px-2 lg:py-9"
            >
              <span className="font-display text-2xl text-ink-line transition-colors duration-500 group-hover:text-raw sm:text-3xl">
                {v.no}
              </span>
              <h3 className="font-display text-xl text-bone transition-colors duration-300 group-hover:text-raw sm:text-2xl lg:text-3xl">
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed text-mist">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
