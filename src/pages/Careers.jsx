import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'
import { careers, company } from '../data'

export default function Careers() {
  const [open, setOpen] = useState(null)
  const [applied, setApplied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: careers[0].role, message: '' })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setApplied(true)
  }

  return (
    <PageTransition>
      <section className="pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading eyebrow="Careers" title={'Build the\nfuture with RAW'} />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-mist sm:mt-8">
                RAW is built by professionals, for a future where design creates
                impact. We value curiosity, craft, and collaboration over
                competition. If you love the full arc of architecture — from the
                first sketch to the final build — we would love to hear from you.
              </p>
              <div className="mt-8 border-l-2 border-raw pl-5 sm:mt-10 sm:pl-6">
                <p className="font-display text-lg italic text-bone sm:text-xl">
                  &ldquo;A vision only becomes architecture when ideas are translated
                  into precise, well-built spaces.&rdquo;
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-[12px]">
                  The RAW Principle
                </p>
              </div>
            </div>

            <div className="space-y-px">
              {careers.map((c) => (
                <div key={c.id} className="border border-ink-line bg-ink-soft">
                  <button
                    type="button"
                    onClick={() => setOpen(open === c.id ? null : c.id)}
                    aria-expanded={open === c.id}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-300 hover:bg-ink-card sm:p-6"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-lg text-bone sm:text-xl">{c.role}</h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-mist">
                        {c.type} · {c.location}
                      </p>
                    </div>
                    <motion.span
                      animate={{ rotate: open === c.id ? 45 : 0 }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl font-light text-raw"
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: open === c.id ? 'auto' : 0, opacity: open === c.id ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-ink-line p-5 sm:p-6">
                      <p className="text-sm leading-relaxed text-mist">{c.body}</p>
                      <a
                        href={`mailto:${company.email}?subject=Application — ${c.role}`}
                        className="btn-outline mt-5"
                      >
                        Apply for this role
                      </a>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 border border-ink-line bg-ink-soft sm:mt-20 lg:mt-24">
            <div className="grid lg:grid-cols-[1fr_1.3fr]">
              <div className="border-b border-ink-line p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-12">
                <h3 className="font-display text-2xl text-bone sm:text-3xl">Open Application</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
                  Do not see your role? Tell us what you bring — we are always
                  open to exceptional people.
                </p>
                {applied && (
                  <p className="mt-6 flex items-start gap-2 text-sm text-raw" role="status">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Application received — we will be in touch.
                  </p>
                )}
              </div>
              <form onSubmit={submit} className="grid gap-5 p-6 sm:grid-cols-2 sm:gap-6 sm:p-8 lg:p-12">
                <div className="min-w-0">
                  <label htmlFor="c-name" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">Full name *</label>
                  <input id="c-name" required autoComplete="name" placeholder="Your name" value={form.name} onChange={update('name')} className="input" />
                </div>
                <div className="min-w-0">
                  <label htmlFor="c-email" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">Email address *</label>
                  <input id="c-email" required type="email" autoComplete="email" placeholder="you@studio.com" value={form.email} onChange={update('email')} className="input" />
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <label htmlFor="c-role" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">Role</label>
                  <select id="c-role" value={form.role} onChange={update('role')} className="input appearance-none text-bone">
                    {careers.map((c) => (
                      <option key={c.id} className="bg-ink">{c.role}</option>
                    ))}
                    <option className="bg-ink">Other / Open application</option>
                  </select>
                </div>
                <div className="min-w-0 sm:col-span-2">
                  <label htmlFor="c-message" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">Why RAW?</label>
                  <textarea id="c-message" rows={4} placeholder="Why RAW? What do you bring?" value={form.message} onChange={update('message')} className="input resize-none" />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <span className="btn-fill" />
                    <span className="btn-label">Submit Application</span>
                    <span className="btn-hover" aria-hidden="true">Submit Application</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
