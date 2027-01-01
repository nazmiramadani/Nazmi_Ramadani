import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  GraduationCap,
  Image as ImageIcon,
  MessageSquare,
} from 'lucide-react'
import {
  EDUCATION_LIST,
  ORGANIZATION_LIST,
  SITE_CONFIG,
} from '../data/portfolioData'
import { TopographyBackground } from './TopographyBackground'
import { SpotlightCard } from './SpotlightCard'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export function About() {
  const transitionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress: transitionProgress } = useScroll({
    target: transitionRef,
    offset: ['start end', 'end start'],
  })

  const labelScale = useTransform(transitionProgress, [0, 0.5, 1], [0.88, 1.06, 1.15])
  const labelRotate = useTransform(transitionProgress, [0, 0.5, 1], [-4, -1.5, 2])
  const labelX = useTransform(transitionProgress, [0, 1], ['-2%', '2%'])
  const labelOpacity = useTransform(transitionProgress, [0, 0.25, 0.85, 1], [0.35, 1, 1, 0.7])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#030711] pt-24 text-[#F0F0FF] sm:pt-32"
    >
      <TopographyBackground variant="dark" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Judul terpusat */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-14 text-center sm:mb-20"
        >
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F0F0FF] sm:text-5xl md:text-6xl">
            About Me
          </h2>
        </motion.div>

        {/* Layout 3 kolom seimbang dengan foto di tengah */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-7 lg:grid-cols-[1fr_250px_1fr] lg:gap-8">
          {/* Kolom kiri: sapaan besar, sub-judul, tombol Hubungi Saya */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-[#0B1226]/55 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-[#2C67ED]/40 sm:p-8">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-[#F0F0FF] sm:text-4xl">
                    {SITE_CONFIG.greeting}
                  </h3>
                  <p className="mt-4 text-sm font-medium text-slate-300 sm:text-base">
                    {SITE_CONFIG.roleSubtitle}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#2C67ED] px-6 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1F56D6] hover:shadow-brand-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C67ED]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Hubungi Saya
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Kolom tengah: Foto profil di tengah */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: { opacity: 0, scale: 0.94 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="mx-auto flex w-full max-w-[260px] items-center justify-center lg:max-w-none"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-[#2C67ED]/40 bg-[#0B1226]/70 p-2 shadow-brand-lg backdrop-blur-xl">
              <div className="h-full w-full overflow-hidden rounded-[20px]">
                <img
                  src={SITE_CONFIG.profilePhoto}
                  alt={SITE_CONFIG.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Kolom kanan: 2 paragraf bio dan tombol Lihat Projek */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-[#0B1226]/55 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-[#2C67ED]/40 sm:p-8">
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {SITE_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('portfolio')}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#F0F0FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C67ED]/60 hover:bg-[#2C67ED]/15"
                  >
                    Lihat Projek
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Sub-section Education: grid 2 kolom kartu glassmorphic gelap dengan slot LOGO Univ & Sekolah */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto mt-20 max-w-5xl sm:mt-24"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2C67ED]/30 bg-[#2C67ED]/15 text-[#2C67ED]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F0F0FF] sm:text-3xl">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_LIST.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group"
              >
                <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-[#0B1226]/55 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#2C67ED]/45 hover:bg-[#0B1226]/75 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    {/* Slot Logo Universitas / Sekolah */}
                    {/* TODO: Masukkan path logo di src/data/portfolioData.ts pada properti logo */}
                    <div
                      data-placeholder={`education-logo-${edu.id}`}
                      className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border transition-colors ${
                        edu.logo
                          ? 'border-white/25 bg-white p-1 shadow-md'
                          : 'border-dashed border-white/20 bg-white/[0.04] text-slate-400 group-hover:border-[#2C67ED]/50'
                      }`}
                    >
                      {edu.logo ? (
                        <img
                          src={edu.logo}
                          alt={edu.institution}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <>
                          <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                          <span className="mt-1 text-center text-[9px] leading-tight font-medium tracking-wide uppercase">
                            {edu.logoLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <span className="inline-flex rounded-full border border-[#2C67ED]/30 bg-[#2C67ED]/12 px-3 py-1 text-xs font-medium text-blue-300">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-xl font-bold text-[#F0F0FF]">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-blue-300/90">
                    {edu.degree}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {edu.description}
                  </p>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Sub-section Organization: grid 2 kolom kartu glassmorphic gelap dengan slot LOGO Organisasi */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2C67ED]/30 bg-[#2C67ED]/15 text-[#2C67ED]">
              <Building2 className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F0F0FF] sm:text-3xl">
              Organization
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ORGANIZATION_LIST.map((org, index) => (
              <motion.article
                key={org.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group"
              >
                <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-[#0B1226]/55 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#2C67ED]/45 hover:bg-[#0B1226]/75 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    {/* Slot Logo Organisasi */}
                    {/* TODO: Masukkan path logo organisasi di src/data/portfolioData.ts pada properti logo */}
                    <div
                      data-placeholder={`organization-logo-${org.id}`}
                      className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border transition-colors ${
                        org.logo
                          ? 'border-white/25 bg-white p-1 shadow-md'
                          : 'border-dashed border-white/20 bg-white/[0.04] text-slate-400 group-hover:border-[#2C67ED]/50'
                      }`}
                    >
                      {org.logo ? (
                        <img
                          src={org.logo}
                          alt={org.name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <>
                          <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                          <span className="mt-1 text-center text-[9px] leading-tight font-medium tracking-wide uppercase">
                            {org.logoLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <span className="inline-flex rounded-full border border-[#2C67ED]/30 bg-[#2C67ED]/12 px-3 py-1 text-xs font-medium text-blue-300">
                      {org.period}
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-xl font-bold text-[#F0F0FF]">
                    {org.name}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-blue-300/90">
                    {org.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {org.description}
                  </p>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Transisi tipografi besar "PORTFOLIO ↘" dari About (gelap) menuju Portfolio (terang) */}
      <div
        ref={transitionRef}
        className="relative mt-20 flex min-h-[34vh] items-center justify-center overflow-hidden py-16 sm:mt-28 sm:min-h-[40vh] sm:py-24"
      >
        <motion.a
          href="#portfolio"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('portfolio')
          }}
          style={{
            scale: labelScale,
            rotate: labelRotate,
            x: labelX,
            opacity: labelOpacity,
          }}
          className="group relative z-10 inline-flex items-center gap-3 px-6 font-display text-5xl font-bold tracking-[-0.04em] text-[#F0F0FF] uppercase transition-colors hover:text-blue-200 sm:gap-5 sm:text-7xl md:text-8xl lg:text-[8rem]"
        >
          <span>{SITE_CONFIG.heroTransitionLabel}</span>
          <ArrowDownRight
            className="h-12 w-12 text-[#2C67ED] transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24"
            strokeWidth={2.2}
          />
        </motion.a>
      </div>
    </section>
  )
}
