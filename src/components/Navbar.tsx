import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_ITEMS, type NavItem } from '../data/portfolioData'

export function Navbar() {
  const [activeId, setActiveId] = useState<NavItem['id']>('home')
  const [isLightSection, setIsLightSection] = useState(false)

  useEffect(() => {
    const sectionIds: NavItem['id'][] = ['home', 'about', 'portfolio', 'contact']

    const updateActiveSection = () => {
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

      // Deteksi kapan navbar berada di atas section terang (#portfolio atau #contact)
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
    const target = document.getElementById(item.id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6">
      <nav
        aria-label="Navigasi Utama"
        className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-300 ${
          isLightSection
            ? 'border-zinc-200/80 bg-white/92 shadow-pill-light'
            : 'border-white/10 bg-[#070B1A]/75 shadow-pill-dark'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-5 sm:text-sm ${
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
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                  }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#2C67ED] shadow-brand"
                />
              )}
              {item.label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
