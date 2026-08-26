import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home', section: 'home' },
  { to: '/portfolio', label: 'Work' },
  { to: '/', label: 'About', section: 'about' },
  { to: '/', label: 'Services', section: 'services' },
  { to: '/careers', label: 'Careers' }
]

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0" aria-hidden="true">
      <path d="M18 46 V18 h28" stroke="#E11D2A" strokeWidth="5" strokeLinecap="square" fill="none" />
      <circle cx="46" cy="46" r="4.5" fill="#F5F2EC" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.replace('#', '')
      setTimeout(() => scrollToSection(id), 600)
    }
  }, [location])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const main = document.getElementById('content')
    if (main) main.setAttribute('aria-hidden', open ? 'true' : 'false')
    return () => {
      document.body.style.overflow = ''
      if (main) main.removeAttribute('aria-hidden')
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const handleSection = (e, link) => {
    setOpen(false)
    if (!link.section) return
    e.preventDefault()
    if (window.location.pathname !== '/') {
      navigate(`/#${link.section}`)
      return
    }
    scrollToSection(link.section)
  }

  const handleContact = (e) => {
    e.preventDefault()
    setOpen(false)
    if (window.location.pathname !== '/') {
      navigate('/#contact')
      return
    }
    scrollToSection('contact')
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[100] transition-colors duration-300 ${
          scrolled || open ? 'border-b border-ink-line bg-ink' : 'bg-transparent'
        }`}
      >
        <div
          className={`wrap flex items-center justify-between py-4 sm:py-5 ${scrolled || open ? 'sm:py-3' : ''}`}
          style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
        >
          <Link to="/" className="relative z-[101] group flex min-h-11 items-center gap-2.5 sm:gap-3" onClick={() => setOpen(false)}>
            <LogoMark />
            <span className="font-display text-lg uppercase tracking-[0.28em] text-bone sm:text-xl sm:tracking-[0.3em]">
              RAW
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex xl:gap-9" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={(e) => handleSection(e, link)}
                className="group relative text-[13px] font-medium uppercase tracking-[0.18em] text-mist transition-colors duration-300 hover:text-bone"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-raw transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <a href="#contact" onClick={handleContact} className="btn-outline !min-h-11 !px-5">
              Start a Project
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="relative z-[101] flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }}
              className="block h-px w-6 bg-bone"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }}
              className="block h-px w-6 bg-bone"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[95] flex flex-col bg-ink lg:hidden"
            aria-label="Mobile"
          >
            <div
              className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-4 sm:px-6"
              style={{
                paddingTop: 'calc(max(1rem, env(safe-area-inset-top)) + 4.25rem)',
                paddingBottom: 'max(2rem, env(safe-area-inset-bottom))'
              }}
            >
              <div className="flex flex-col">
                {links.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => handleSection(e, link)}
                      className="flex min-h-14 items-center border-b border-ink-line font-display text-3xl text-bone sm:text-4xl"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <a href="#contact" onClick={handleContact} className="btn-primary mt-8 w-full shrink-0">
                <span className="btn-fill" />
                <span className="btn-label">Start a Project</span>
                <span className="btn-hover" aria-hidden="true">Start a Project</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
