import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'
import { process } from '../../data'

export default function Process() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.proc-step',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 72%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={ref} className="section-y bg-ink">
      <div className="wrap">
        <SectionHeading eyebrow="How We Work" title={'From thought\nto built form'} />

        <div className="mt-12 grid gap-0 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {process.map((p, i) => (
            <div
              key={p.no}
              className={`proc-step group relative border-ink-line py-8 pl-6 sm:border-t sm:px-6 sm:pl-6 lg:border-t-0 lg:px-8 lg:py-0 ${
                i < process.length - 1 ? 'border-b sm:border-b-0 lg:border-r' : 'border-b-0'
              } ${i % 2 === 0 ? 'sm:border-r' : ''} ${i < 2 ? 'sm:border-b lg:border-b-0' : ''}`}
            >
              <span className="absolute left-0 top-10 h-2.5 w-2.5 rotate-45 border border-raw bg-ink transition-colors duration-300 group-hover:bg-raw sm:left-6 lg:left-8 lg:top-2" />
              <p className="font-display text-4xl text-stroke sm:text-5xl">{p.no}</p>
              <h3 className="mt-4 font-display text-xl text-bone sm:mt-6 sm:text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist sm:mt-3">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
