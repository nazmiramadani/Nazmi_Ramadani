import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const titleWrapRef = useRef<HTMLDivElement>(null)
  const linesRef = useRef<(HTMLSpanElement | null)[]>([])

  const headlineLines = ['WELCOME TO', 'MY PORTFOLIO']

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animasi masuk teks dengan GSAP stagger halus
      const validLines = linesRef.current.filter(Boolean)
      gsap.fromTo(
        validLines,
        { y: 70, opacity: 0, rotateX: -18 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
          clearProps: 'transform',
        },
      )

      // Animasi masuk foto utama yang lembut
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.05, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
          },
        )

        // Scroll-driven parallax depth pada foto utama
        gsap.to(photoRef.current, {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Scroll-driven parallax depth pada judul besar
      if (titleWrapRef.current) {
        gsap.to(titleWrapRef.current, {
          yPercent: -24,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="home" className="relative bg-[#050510]">
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* LAYER 1 (Foto Utama FULL-BLEED): Memotong sedikit bagian atas agar fokus pada Nazmi & bendera */}
        <div
          ref={photoRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -top-6 -bottom-10 z-0"
        >
          {SITE_CONFIG.heroBackground && (
            <img
              src={SITE_CONFIG.heroBackground}
              alt={SITE_CONFIG.fullName}
              className="h-full w-full object-cover object-[center_62%] brightness-[0.82] contrast-[1.06] saturate-[0.98]"
            />
          )}
        </div>

        {/* LAYER 2 (Overlay atmosferik sinematik): Menjaga kontras teks putih & transisi mulus ke About */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#050510]/65 via-[#050510]/22 to-[#030711]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_78%_68%_at_50%_46%,transparent_20%,rgba(3,7,17,0.68)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[34%] z-10 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2C67ED]/14 blur-[140px]"
        />

        {/* LAYER 4 (Judul Besar): WELCOME TO MY PORTFOLIO */}
        <div
          ref={titleWrapRef}
          className="relative z-20 mx-auto flex max-w-6xl flex-col items-center justify-center px-5 text-center sm:px-8"
          style={{ perspective: '900px' }}
        >
          <h1 className="font-display text-4xl font-bold leading-[0.94] tracking-[-0.03em] text-[#F0F0FF] uppercase drop-shadow-[0_14px_38px_rgba(3,7,17,0.85)] sm:text-6xl md:text-7xl lg:text-[6.25rem]">
            {headlineLines.map((line, i) => (
              <span
                key={line}
                ref={(el) => {
                  linesRef.current[i] = el
                }}
                className="block will-change-transform"
              >
                {line}
              </span>
            ))}
          </h1>
        </div>

        {/* Petunjuk scroll animasi halus */}
        <motion.button
          type="button"
          onClick={() => {
            document
              .getElementById('about')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="group absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-slate-200/85 uppercase transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="block h-8 w-px bg-gradient-to-b from-[#2C67ED] via-sky-300 to-transparent"
          />
        </motion.button>
      </section>
    </div>
  )
}
