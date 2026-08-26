import { useLayoutEffect, useRef } from 'react'
import { gsap, gsapContext } from '../hooks/gsap'

export default function SectionHeading({ eyebrow, title, className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsapContext(ref, () => {
      gsap.fromTo(
        '.sh-eyebrow',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 85%' }
        }
      )
      gsap.utils.toArray('.sh-line').forEach((line) => {
        gsap.fromTo(
          line,
          { y: '110%' },
          {
            y: '0%',
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
            scrollTrigger: { trigger: ref.current, start: 'top 85%' }
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={className}>
      {eyebrow && (
        <p className="sh-eyebrow eyebrow">
          <span className="inline-block h-px w-8 bg-raw" />
          {eyebrow}
        </p>
      )}
      <h2 className="display mt-4 text-bone sm:mt-5">
        {title.split('\n').map((line, i) => (
          <span key={i} className="reveal-mask">
            <span className="sh-line">{line || '\u00A0'}</span>
          </span>
        ))}
      </h2>
    </div>
  )
}
