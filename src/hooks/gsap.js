import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const ease = [0.22, 1, 0.36, 1]

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function gsapContext(scope, factory) {
  if (prefersReducedMotion()) {
    return { revert() {} }
  }
  return gsap.context(factory, scope)
}

export function scrollReveal(selector, opts = {}) {
  if (prefersReducedMotion()) return
  return gsap.utils.toArray(selector).forEach((el) => {
    gsap.fromTo(
      el,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
          ...opts
        }
      }
    )
  })
}
