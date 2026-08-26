import { useState, useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, gsapContext } from '../../hooks/gsap'
import SectionHeading from '../SectionHeading'
import { company } from '../../data'

function Field({ id, label, children }) {
  return (
    <div className="ct-field min-w-0">
      <label htmlFor={id} className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', projectType: '', message: '' })

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.ct-field',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="section-y bg-ink-soft">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Start a Project" title={'Let\'s create\nthe change'} />
            <div className="ct-field mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-mist">Email</p>
                <a href={`mailto:${company.email}`} className="mt-1 block break-all font-display text-lg text-bone transition-colors hover:text-raw sm:text-xl">
                  {company.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-mist">Phone</p>
                <p className="mt-1 font-display text-lg text-bone sm:text-xl">{company.phone}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-mist">Serving</p>
                <p className="mt-1 font-display text-lg text-bone sm:text-xl">{company.cities}</p>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mist">
                Tell us about your project — a home, a villa, an office, or a
                vision still taking shape. We will get back to you within 48 hours.
              </p>
            </div>
          </div>

          <div className="relative min-w-0">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[320px] flex-col items-center justify-center border border-ink-line bg-ink p-8 text-center sm:min-h-[420px] sm:p-10"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-raw/10" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E11D2A" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-6 font-display text-2xl text-bone sm:text-3xl">Thank you</h3>
                <p className="mt-3 max-w-sm text-sm text-mist">
                  Your project enquiry has been received. The RAW team will be in
                  touch with you shortly.
                </p>
                <button type="button" onClick={() => setSent(false)} className="btn-outline mt-8">
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <Field id="name" label="Full name *">
                  <input id="name" required autoComplete="name" placeholder="Your name" value={form.name} onChange={update('name')} className="input" />
                </Field>
                <Field id="email" label="Email address *">
                  <input id="email" required type="email" autoComplete="email" placeholder="you@studio.com" value={form.email} onChange={update('email')} className="input" />
                </Field>
                <Field id="phone" label="Phone">
                  <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" value={form.phone} onChange={update('phone')} className="input" />
                </Field>
                <Field id="city" label="City">
                  <input id="city" autoComplete="address-level2" placeholder="City" value={form.city} onChange={update('city')} className="input" />
                </Field>
                <div className="ct-field min-w-0 sm:col-span-2">
                  <label htmlFor="projectType" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">
                    Project type
                  </label>
                  <select id="projectType" value={form.projectType} onChange={update('projectType')} className={`input appearance-none ${form.projectType ? 'text-bone' : 'text-mist/60'}`}>
                    <option value="" disabled>Select a type</option>
                    <option>Residential Architecture</option>
                    <option>Commercial Architecture</option>
                    <option>Interior Design</option>
                    <option>Exterior Design</option>
                    <option>Renovation</option>
                    <option>Consultation</option>
                  </select>
                </div>
                <div className="ct-field min-w-0 sm:col-span-2">
                  <label htmlFor="message" className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-mist">
                    Project notes
                  </label>
                  <textarea id="message" rows={4} placeholder="Tell us about your project..." value={form.message} onChange={update('message')} className="input resize-none" />
                </div>
                <div className="ct-field flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-mist">
                    Response within 48 hours
                  </p>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <span className="btn-fill" />
                    <span className="btn-label">Send Enquiry</span>
                    <span className="btn-hover" aria-hidden="true">Send Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
