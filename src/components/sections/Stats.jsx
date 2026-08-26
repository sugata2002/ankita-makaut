import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext, prefersReducedMotion } from '../../hooks/gsap'

const stats = [
  { num: 2026, label: 'Established' },
  { num: 6, label: 'Disciplines, one studio' },
  { num: 6, label: 'Core principles' },
  { text: 'Pan', label: 'India coverage' }
]

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      if (ref.current) ref.current.textContent = String(value) + suffix
      return
    }
    const ctx = gsapContext(ref, () => {
      const obj = { v: 0 }
      gsap.to(obj, {
        v: value,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%'
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = String(Math.round(obj.v)) + suffix
          }
        }
      })
    })
    return () => ctx.revert()
  }, [value, suffix])

  return <span ref={ref} className="stat-num font-display text-4xl text-bone sm:text-5xl lg:text-6xl">0</span>
}

export default function Stats() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.stat-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 85%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="border-y border-ink-line bg-ink-soft">
      <div className="wrap grid grid-cols-2 gap-y-8 py-12 sm:gap-y-10 sm:py-16 lg:grid-cols-4 lg:py-20">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`stat-row flex min-w-0 flex-col items-start gap-2 border-ink-line px-1 sm:gap-3 sm:px-4 lg:items-center lg:border-l lg:border-ink-line/60 lg:px-10 lg:text-center ${
              i % 2 === 1 ? 'border-l pl-4 sm:pl-4' : 'pr-4'
            } ${i > 1 ? 'border-t pt-8 lg:border-t-0 lg:pt-0' : ''} lg:first:border-l-0 lg:first:pl-0`}
          >
            {s.text ? (
              <span className="stat-num font-display text-4xl text-bone sm:text-5xl lg:text-6xl">{s.text}</span>
            ) : (
              <Counter value={s.num} suffix={s.suffix || ''} />
            )}
            <p className="text-[10px] uppercase tracking-[0.18em] text-mist sm:text-[11px] sm:tracking-[0.22em]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
