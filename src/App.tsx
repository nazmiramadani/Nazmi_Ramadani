import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Portfolio } from './components/Portfolio'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#030711] text-[#F0F0FF]">
        <Navbar />
        <main>
          {/* 1. Home — Gelap pekat dengan efek langit malam & parallax */}
          <Hero />
          {/* 2. About — Gelap navy (#030711) dengan Education (Unmul), Organization & slot logo */}
          <About />
          {/* 3. Portfolio — Terang (#FFFFFF) dengan kontur topografi & carousel */}
          <Portfolio />
          {/* 4. Contact — Terang (#FFFFFF) dengan slot foto, form pesan & komentar */}
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
