import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap, gsapContext } from '../hooks/gsap'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data'

const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Renovation']

export default function Portfolio() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.pf-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%' }
        }
      )
    })
    return () => ctx.revert()
  }, [filter])

  return (
    <PageTransition>
      <section className="pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <SectionHeading eyebrow="Portfolio" title={'The work that\nshapes the change'} />

          <div
            className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-12 sm:flex-wrap sm:overflow-visible sm:px-0"
            role="tablist"
            aria-label="Filter projects"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`chip ${
                  filter === c
                    ? 'border-raw bg-raw text-white'
                    : 'border-ink-line text-mist hover:border-bone hover:text-bone'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            ref={ref}
            className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:grid-cols-3"
          >
            {list.map((p, i) => (
              <article
                key={p.id}
                className={`pf-card group min-w-0 ${i % 3 === 1 ? 'lg:mt-12' : ''}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/55 opacity-0 transition-opacity duration-500 lg:group-hover:opacity-100" />
                  <div className="absolute inset-0 hidden translate-y-6 flex-col justify-end p-6 opacity-0 transition-all duration-500 lg:flex lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <p className="text-sm leading-relaxed text-bone/90">{p.description}</p>
                  </div>
                  <span className="absolute right-4 top-4 border border-bone/25 bg-ink/50 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-bone backdrop-blur-sm">
                    {p.category}
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3 border-b border-ink-line pb-4 sm:mt-5">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-bone sm:text-xl">{p.title}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-mist sm:text-[12px] sm:tracking-[0.2em]">
                      {p.location} · {p.year}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-mist lg:hidden">{p.description}</p>
                  </div>
                  <span className="shrink-0 font-display text-lg text-raw">0{i + 1}</span>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
