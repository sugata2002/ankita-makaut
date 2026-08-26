import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../../hooks/gsap'

const firms = [
  'Bjarke Ingels Group',
  'Studio Lotus',
  'Sameep Padora',
  'Hiren Patel',
  'MAD Studio',
  'Studio Mana',
  'Renessan',
  'Unbox Studio',
  'Studio Dot',
  'Karan Darda'
]

export default function Inspiration() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.insp-el',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="border-y border-ink-line bg-ink-soft py-12 sm:py-16 lg:py-20">
      <div className="wrap">
        <p className="insp-el flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-mist sm:text-[12px] sm:tracking-[0.3em]">
          <span className="inline-block h-px w-8 bg-raw/60" />
          Firms that inspire us
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-6">
          {firms.map((f) => (
            <div
              key={f}
              className="insp-el group flex min-h-[4.5rem] min-w-0 items-center justify-center border border-ink-line px-3 py-4 text-center transition-all duration-300 hover:border-raw/40 hover:bg-ink sm:min-h-0 sm:px-5 sm:py-6"
            >
              <span className="font-display text-sm leading-snug text-mist/70 transition-colors duration-300 group-hover:text-bone sm:text-base lg:text-lg">
                {f}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
