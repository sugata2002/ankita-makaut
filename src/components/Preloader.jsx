import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { prefersReducedMotion } from '../hooks/gsap'

export default function Preloader() {
  const [done, setDone] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true)
      return
    }
    const t = setTimeout(() => setDone(true), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.svg
            width="72"
            height="72"
            viewBox="0 0 64 64"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <path d="M18 46 V18 h28" stroke="#E11D2A" strokeWidth="4" strokeLinecap="square" fill="none" />
            <motion.circle
              cx="46"
              cy="46"
              r="4.5"
              fill="#F5F2EC"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.4 }}
            />
          </motion.svg>
          <motion.p
            className="mt-6 font-display text-2xl uppercase tracking-[0.35em] text-bone"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1 }}
          >
            RAW
          </motion.p>
          <motion.div
            className="mt-4 h-px w-32 overflow-hidden bg-ink-line sm:w-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="h-full bg-raw"
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
