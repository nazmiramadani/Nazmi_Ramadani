import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Portfolio } from './components/Portfolio'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  useEffect(() => {
    // Inisialisasi Lenis untuk smooth scroll yang super halus & sinkron dengan GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#030711] text-[#F0F0FF]">
        <ScrollProgress />
        <Navbar />
        <main>
          {/* 1. Home — Foto full dengan GSAP parallax & entrance */}
          <Hero />
          {/* 2. About — Gelap navy (#030711) dengan SpotlightCard, foto tengah, Education & Organization */}
          <About />
          {/* 3. Portfolio — Terang (#FFFFFF) dengan kontur topografi & carousel */}
          <Portfolio />
          {/* 4. Contact — Terang (#FFFFFF) dengan form pesan & komentar */}
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
