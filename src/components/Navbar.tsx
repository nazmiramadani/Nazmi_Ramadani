import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Home, Mail, User } from 'lucide-react'
import { NAV_ITEMS, type NavItem } from '../data/portfolioData'

const NAV_ICONS: Record<NavItem['id'], typeof Home> = {
  home: Home,
  about: User,
  portfolio: Briefcase,
  contact: Mail,
}

export function Navbar() {
  const [activeId, setActiveId] = useState<NavItem['id']>('home')
  const [isLightSection, setIsLightSection] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sectionIds: NavItem['id'][] = ['home', 'about', 'portfolio', 'contact']

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 40)
      const scrollMarker = window.scrollY + window.innerHeight * 0.34
      let current: NavItem['id'] = 'home'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.offsetTop
        const bottom = top + el.offsetHeight
        if (scrollMarker >= top && scrollMarker < bottom) {
          current = id
          break
        }
      }

      setActiveId(current)

      const lightIds = ['portfolio', 'contact']
      const navProbeY = 56
      const onLight = lightIds.some((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= navProbeY && rect.bottom >= navProbeY
      })
      setIsLightSection(onLight)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    e.preventDefault()
    setActiveId(item.id)
    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-5">
      <motion.nav
        initial={{ y: -24, opacity: 0, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navigasi Utama"
        className={`pointer-events-auto relative flex items-center gap-0.5 rounded-full border p-1.5 backdrop-blur-2xl transition-all duration-300 sm:gap-1 ${
          isLightSection
            ? 'border-zinc-200/90 bg-white/92 shadow-pill-light ring-1 ring-black/[0.03]'
            : scrolled
              ? 'border-white/15 bg-[#070B1A]/85 shadow-pill-dark ring-1 ring-[#2C67ED]/20'
              : 'border-white/12 bg-[#070B1A]/68 shadow-pill-dark ring-1 ring-white/[0.05]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.id]
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                isActive
                  ? 'text-white'
                  : isLightSection
                    ? 'text-[#52525B] hover:text-[#09090B]'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-nav-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#2C67ED] shadow-brand"
                />
              )}
              <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              <span>{item.label}</span>
            </a>
          )
        })}
      </motion.nav>
    </header>
  )
}
