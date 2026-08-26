import { Link } from 'react-router-dom'
import { company, services } from '../data'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'Pinterest', href: 'https://www.pinterest.com' },
  { label: 'Behance', href: 'https://www.behance.net' }
]

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="wrap py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M18 46 V18 h28" stroke="#E11D2A" strokeWidth="5" strokeLinecap="square" fill="none" />
                <circle cx="46" cy="46" r="4.5" fill="#F5F2EC" />
              </svg>
              <span className="font-display text-xl uppercase tracking-[0.3em] text-bone sm:text-2xl">RAW</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              {company.fullName} — creating and building the change. A progressive
              architectural practice shaping meaningful spaces across India.
            </p>
            <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-[12px]">
              Founded {company.founded} · {company.founder}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-raw sm:text-[12px]">Studio</h4>
            <ul className="mt-4 space-y-3 text-sm text-mist sm:mt-5">
              <li><Link to="/" className="transition-colors hover:text-bone">Home</Link></li>
              <li><Link to="/portfolio" className="transition-colors hover:text-bone">Work</Link></li>
              <li><Link to="/careers" className="transition-colors hover:text-bone">Careers</Link></li>
              <li><a href="#contact" className="transition-colors hover:text-bone">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-raw sm:text-[12px]">Services</h4>
            <ul className="mt-4 space-y-3 text-sm text-mist sm:mt-5">
              {services.map((s) => (
                <li key={s.no}>
                  <Link to="/portfolio" className="transition-colors hover:text-bone">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-raw sm:text-[12px]">Connect</h4>
            <ul className="mt-4 space-y-3 text-sm text-mist sm:mt-5">
              <li>
                <a href={`mailto:${company.email}`} className="break-all transition-colors hover:text-bone">
                  {company.email}
                </a>
              </li>
              <li>{company.cities}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-bone">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink-line pt-6 text-[10px] uppercase tracking-[0.16em] text-mist sm:mt-16 sm:flex-row sm:items-center sm:pt-8 sm:text-[12px] sm:tracking-[0.18em]">
          <p>© {new Date().getFullYear()} {company.fullName}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Creating &amp; Building
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-raw" />
            the Change
          </p>
        </div>
      </div>
    </footer>
  )
}
