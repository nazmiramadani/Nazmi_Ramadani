import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SITE_CONFIG } from '../data/portfolioData'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(heroProgress, [0, 1], ['0%', '20%'])
  const titleY = useTransform(heroProgress, [0, 1], ['0%', '38%'])
  const titleOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.2])
  const titleScale = useTransform(heroProgress, [0, 1], [1, 0.94])
  const foregroundY = useTransform(heroProgress, [0, 1], ['0%', '-12%'])

  return (
    <div id="home" className="relative bg-[#050510]">
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* LAYER BELAKANG: Foto Home / Hero dengan efek parallax & overlay gelap elegan */}
        <motion.div
          style={{ y: bgY }}
          aria-hidden="true"
          className="absolute inset-0 -top-12 -bottom-12 bg-[#050510]"
        >
          {SITE_CONFIG.heroBackground && (
            <img
              src={SITE_CONFIG.heroBackground}
              alt=""
              className="h-full w-full object-cover object-[center_42%] brightness-[0.68] contrast-[1.06] saturate-[0.92]"
            />
          )}

          {/* Overlay gradien gelap agar teks putih tetap kontras & menyatu dengan tema */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050510]/80 via-[#050510]/45 to-[#030711]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,rgba(5,5,16,0.22)_0%,rgba(3,7,17,0.72)_100%)]" />

          {/* Aksen glow biru royal lembut */}
          <div className="absolute left-1/2 top-[34%] h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2C67ED]/16 blur-[140px]" />
          <div className="absolute inset-x-0 bottom-[18%] h-px bg-gradient-to-r from-transparent via-blue-400/25 to-transparent" />
        </motion.div>

        {/* LAYER TENGAH: Heading uppercase besar "WELCOME TO MY PORTFOLIO" (tanpa badge Raka.dev) */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[0.94] tracking-[-0.03em] text-[#F0F0FF] uppercase drop-shadow-[0_10px_40px_rgba(44,103,237,0.2)] sm:text-6xl md:text-7xl lg:text-[6.5rem]"
          >
            {SITE_CONFIG.heroHeadline}
          </motion.h1>
        </motion.div>

        {/* LAYER DEPAN: Placeholder kosong transparan untuk siluet/foto utama nanti */}
        {/*
          TODO (OPSIONAL): Jika nanti ingin menaruh foto siluet / cutout PNG transparan
          di depan teks besar Hero, letakkan elemen <img> di dalam motion.div ini:
          <img
            src="/images/hero-silhouette.png"
            alt=""
            className="mx-auto h-full w-auto object-contain object-bottom"
          />
        */}
        <motion.div
          style={{ y: foregroundY }}
          aria-hidden="true"
          data-placeholder="hero-foreground-layer"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[48vh] items-end justify-center"
        />

        {/* Gradasi halus bawah Hero menuju section About gelap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-36 bg-gradient-to-t from-[#030711] via-[#030711]/75 to-transparent"
        />

        {/* Petunjuk scroll ringan */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-slate-400 uppercase"
        >
          <span>Scroll</span>
          <span className="block h-7 w-px bg-gradient-to-b from-[#2C67ED] to-transparent" />
        </motion.div>
      </section>
    </div>
  )
}
