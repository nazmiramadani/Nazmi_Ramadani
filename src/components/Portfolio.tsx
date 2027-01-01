import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  Github,
  Image as ImageIcon,
  X,
} from 'lucide-react'
import {
  AWARDS_LIST,
  CERTIFICATES_LIST,
  PROJECTS_LIST,
  type ProjectItem,
} from '../data/portfolioData'
import { TopographyBackground } from './TopographyBackground'

type PortfolioTab = 'projects' | 'certificates' | 'awards'

const TABS: { id: PortfolioTab; label: string; icon: typeof FolderKanban }[] = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'certificates', label: 'Certificates', icon: BadgeCheck },
  { id: 'awards', label: 'Awards', icon: Award },
]

export function Portfolio() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('projects')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const updateScrollButtons = () => {
    const el = scrollContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    el.scrollTo({ left: 0, behavior: 'auto' })
    const timer = window.setTimeout(updateScrollButtons, 80)
    return () => window.clearTimeout(timer)
  }, [activeTab])

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    updateScrollButtons()
    el.addEventListener('scroll', updateScrollButtons, { passive: true })
    window.addEventListener('resize', updateScrollButtons)
    return () => {
      el.removeEventListener('scroll', updateScrollButtons)
      window.removeEventListener('resize', updateScrollButtons)
    }
  }, [activeTab])

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    if (!selectedProject) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current
    if (!el) return
    const scrollAmount = Math.max(el.clientWidth * 0.48, 300)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#FFFFFF] py-24 text-[#09090B] sm:py-32"
    >
      <TopographyBackground variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Judul Terpusat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl md:text-6xl">
            Portofolio
          </h2>
        </motion.div>

        {/* Segmented Tab Bar */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <div
            role="tablist"
            aria-label="Kategori Portofolio"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-pill-light"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-[12px] px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:px-6 sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[12px] bg-[#2C67ED] shadow-brand"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tombol Navigasi Carousel Kiri / Kanan */}
        <div className="mt-8 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            aria-label="Geser ke kiri"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2C67ED] text-white shadow-brand transition-all duration-200 hover:bg-[#1F56D6] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 disabled:shadow-none"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            aria-label="Geser ke kanan"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2C67ED] text-white shadow-brand transition-all duration-200 hover:bg-[#1F56D6] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 disabled:shadow-none"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Carousel Horizontal (~2 kartu penuh di desktop + kartu ke-3 mengintip / peek) */}
        <div className="relative mt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <div
                ref={scrollContainerRef}
                className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2"
              >
                {activeTab === 'projects' &&
                  PROJECTS_LIST.map((project) => (
                    <article
                      key={project.id}
                      className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-card-light transition-transform duration-300 hover:-translate-y-1 sm:w-[62%] lg:w-[44%]"
                    >
                      {/* Placeholder gambar rasio 16:9 kosong */}
                      {/* TODO: Ganti slot ini dengan <img src={project.image} alt={project.title} className="h-full w-full object-cover" /> */}
                      <div
                        data-placeholder={`project-image-${project.id}`}
                        className="relative flex aspect-video w-full items-center justify-center border-b border-zinc-200/70 bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200/80"
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-zinc-400">
                            <ImageIcon className="h-8 w-8" strokeWidth={1.5} />
                            <span className="text-[11px] font-medium tracking-wide uppercase">
                              Placeholder 16:9
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-xl font-bold text-[#09090B]">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52525B]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-6 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group inline-flex items-center gap-2 rounded-xl bg-[#2C67ED] px-5 py-2.5 text-sm font-semibold text-white shadow-brand transition-all duration-200 hover:bg-[#1F56D6] hover:shadow-brand-lg"
                          >
                            Details
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}

                {activeTab === 'certificates' &&
                  CERTIFICATES_LIST.map((cert) => (
                    <div
                      key={cert.id}
                      title={cert.label}
                      /* TODO: Masukkan gambar sertifikat melalui src/data/portfolioData.ts */
                      data-placeholder={`certificate-image-${cert.id}`}
                      className="w-[86%] shrink-0 snap-start overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-3 shadow-card-light transition-transform duration-300 hover:-translate-y-1 sm:w-[62%] lg:w-[44%]"
                    >
                      <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200/80">
                        {cert.image ? (
                          <img
                            src={cert.image}
                            alt={cert.label}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-zinc-400">
                            <BadgeCheck className="h-9 w-9" strokeWidth={1.4} />
                            <span className="text-[11px] font-medium tracking-wide uppercase">
                              Certificate Slot
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                {activeTab === 'awards' &&
                  AWARDS_LIST.map((award) => (
                    <div
                      key={award.id}
                      title={award.label}
                      /* TODO: Masukkan gambar penghargaan melalui src/data/portfolioData.ts */
                      data-placeholder={`award-image-${award.id}`}
                      className="w-[86%] shrink-0 snap-start overflow-hidden rounded-3xl border border-zinc-200/80 bg-white p-3 shadow-card-light transition-transform duration-300 hover:-translate-y-1 sm:w-[62%] lg:w-[44%]"
                    >
                      <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200/80">
                        {award.image ? (
                          <img
                            src={award.image}
                            alt={award.label}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-zinc-400">
                            <Award className="h-9 w-9" strokeWidth={1.4} />
                            <span className="text-[11px] font-medium tracking-wide uppercase">
                              Award Slot
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Detail Project */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup modal"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-md transition-colors hover:bg-zinc-100 hover:text-[#09090B]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Placeholder gambar 16:9 dalam modal */}
              <div className="flex aspect-video w-full items-center justify-center border-b border-zinc-200 bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200">
                {selectedProject.image ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-zinc-400">
                    <ImageIcon className="h-10 w-10" strokeWidth={1.4} />
                    <span className="text-xs font-medium tracking-wide uppercase">
                      Placeholder Preview 16:9
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B]">
                  <span className="rounded-full bg-zinc-100 px-3 py-1">
                    {selectedProject.year}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[#2C67ED]">
                    {selectedProject.role}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-2xl font-bold text-[#09090B] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {selectedProject.fullDescription}
                </p>

                <div className="mt-6">
                  <p className="mb-2.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Teknologi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2C67ED] px-5 py-2.5 text-sm font-semibold text-white shadow-brand transition-colors hover:bg-[#1F56D6]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-50"
                  >
                    <Github className="h-4 w-4" />
                    Repository
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
