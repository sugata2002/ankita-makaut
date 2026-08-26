import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import ProtectInspect from './components/ProtectInspect'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Careers from './pages/Careers'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-ink text-bone">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <ProtectInspect />
      <Preloader />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main id="content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/careers" element={<Careers />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
