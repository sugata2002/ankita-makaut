import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, gsapContext } from '../../hooks/gsap'
import { careers } from '../../data'

export default function CareersTeaser() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.ct-el',
        { y: 24, opacity: 0 },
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
    <section id="careers" ref={ref} className="relative overflow-hidden bg-ink section-y">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />

      <div className="wrap relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="ct-el eyebrow">
              <span className="inline-block h-px w-8 bg-raw" />
              Build With Us
            </p>
            <h2 className="ct-el display mt-4 text-bone sm:mt-5">
              Come shape the
              <span className="text-stroke-red"> future</span> of built
              environments
            </h2>
            <p className="ct-el mt-5 max-w-md text-sm leading-relaxed text-mist sm:mt-6">
              RAW is built by professionals, for a future where design creates
              impact. We are always looking for curious, collaborative minds —
              architects, designers, and technical specialists.
            </p>
            <Link to="/careers" className="ct-el btn-outline mt-8 w-full sm:mt-10 sm:w-auto">
              View Open Roles
            </Link>
          </div>

          <div className="space-y-px">
            {careers.slice(0, 3).map((c) => (
              <Link
                to="/careers"
                key={c.id}
                className="ct-el group flex min-h-[4.5rem] items-center justify-between gap-4 border border-ink-line bg-ink-soft/70 p-5 backdrop-blur-sm transition-all duration-300 hover:border-raw/40 hover:bg-ink-card sm:p-6"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-lg text-bone group-hover:text-raw sm:text-xl">{c.role}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-mist">
                    {c.type} · {c.location}
                  </p>
                </div>
                <span className="shrink-0 text-raw transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
