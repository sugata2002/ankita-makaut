import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'
import { projects } from '../../data'

export default function FeaturedWork() {
  const ref = useRef(null)
  const featured = projects.slice(0, 3)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.utils.toArray('.fw-img').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.3,
            ease: [0.22, 1, 0.36, 1],
            scrollTrigger: { trigger: img, start: 'top 82%' }
          }
        )
      })
      gsap.fromTo(
        '.fw-meta',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={ref} className="section-y bg-ink">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Selected Work" title={'Projects in\nthe making'} />
          <Link
            to="/portfolio"
            className="fw-meta group flex min-h-11 items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.25em] text-mist transition-colors hover:text-bone"
          >
            All projects
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Link
              to="/portfolio"
              key={p.id}
              className={`group block min-w-0 ${i === 1 ? 'lg:mt-16' : ''}`}
            >
              <div className="fw-img relative aspect-[4/5] overflow-hidden sm:aspect-[4/5]">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" />
                <span className="absolute right-4 top-4 border border-bone/25 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-bone backdrop-blur-sm">
                  {p.category}
                </span>
              </div>
              <div className="fw-meta mt-5 flex items-start justify-between gap-3 border-b border-ink-line pb-4 sm:mt-6">
                <div className="min-w-0">
                  <h3 className="font-display text-xl text-bone transition-colors duration-300 group-hover:text-raw sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-mist sm:text-[12px] sm:tracking-[0.2em]">
                    {p.location} · {p.year}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist lg:hidden">{p.description}</p>
                </div>
                <span className="mt-1 shrink-0 text-raw lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-100" aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
