import PageTransition from '../components/PageTransition'
import Hero from '../components/sections/Hero'
import Marquee from '../components/sections/Marquee'
import Stats from '../components/sections/Stats'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import WhyRaw from '../components/sections/WhyRaw'
import Values from '../components/sections/Values'
import Process from '../components/sections/Process'
import Inspiration from '../components/sections/Inspiration'
import FeaturedWork from '../components/sections/FeaturedWork'
import CareersTeaser from '../components/sections/CareersTeaser'
import Faq from '../components/sections/Faq'
import CtaBand from '../components/sections/CtaBand'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Services />
      <WhyRaw />
      <Values />
      <Process />
      <Inspiration />
      <FeaturedWork />
      <CareersTeaser />
      <Faq />
      <CtaBand />
      <Contact />
    </PageTransition>
  )
}
