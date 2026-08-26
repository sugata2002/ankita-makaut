import { company } from '../../data'

const words = [
  'Residential',
  'Commercial',
  'Interior',
  'Exterior',
  'Renovation',
  'Consultation',
  'Luxury',
  'Minimal',
  'Sustainable',
  'Contemporary'
]

export default function Marquee() {
  const items = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-ink-line bg-raw py-3.5 sm:py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {items.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-4 font-display text-xl uppercase tracking-[0.15em] text-white sm:px-6 sm:text-2xl">
              {w}
            </span>
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-white/40 sm:h-2 sm:w-2" />
          </span>
        ))}
      </div>
      <p className="sr-only">
        {company.fullName} services: {words.join(', ')}
      </p>
    </div>
  )
}
