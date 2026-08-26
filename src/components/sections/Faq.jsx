import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'

const faqs = [
  {
    q: 'What does RAW do?',
    a: 'RAW is a full-service architectural practice delivering residential, commercial, interior, and exterior architecture, plus renovation and consultation — one accountable studio from concept to completion.'
  },
  {
    q: 'Where do you work?',
    a: 'Pan India. We design villas and apartments, offices and retail, hospitality and corporate spaces — wherever meaningful design can create change.'
  },
  {
    q: 'How do you approach a project?',
    a: 'Understand, question, create, build. Every project begins with deep listening and research, then evolves through design and precise execution — with the same team responsible throughout.'
  },
  {
    q: 'Do you handle both design and construction?',
    a: 'Yes. We move beyond architecture as a service — translating vision into precise, well-built spaces with craft and execution under one roof. One team, accountable from sketch to site.'
  },
  {
    q: 'Do you work with developers and builders?',
    a: 'Yes — we partner with developers, corporate clients, and hospitality brands on villas, apartments, offices, and commercial spaces, offering design strategy, feasibility, and end-to-end delivery.'
  },
  {
    q: 'What does a typical engagement look like?',
    a: 'Every project follows the same arc: Understand — people, context, and culture. Question — assumptions earn their place. Create — collaborative, responsible design. Build — precise, well-crafted execution.'
  },
  {
    q: 'How do we start a project?',
    a: 'Send us an enquiry through the contact form with a few details about your project. Our team responds within 48 hours to schedule a conversation.'
  }
]

export default function Faq() {
  const ref = useRef(null)
  const [open, setOpen] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.faq-row',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 78%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="faq" ref={ref} className="section-y bg-ink">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="FAQ" title={'Straightforward\nanswers'} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist sm:mt-6">
              Still have questions? Our team is happy to help.
            </p>
            <a href="#contact" className="btn-outline mt-6 w-full sm:mt-8 sm:w-auto">
              Email us
            </a>
          </div>

          <div className="border-y border-ink-line">
            {faqs.map((f, i) => (
              <div key={i} className="faq-row border-b border-ink-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left sm:items-center sm:gap-6 sm:py-6"
                >
                  <h3 className={`min-w-0 font-display text-lg leading-snug transition-colors duration-300 sm:text-xl lg:text-2xl ${open === i ? 'text-raw' : 'text-bone group-hover:text-raw'}`}>
                    {f.q}
                  </h3>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink-line text-lg text-mist transition-colors duration-300 group-hover:border-raw group-hover:text-raw"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-5 text-sm leading-relaxed text-mist sm:pb-6">{f.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
