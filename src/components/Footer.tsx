import { ArrowUp, Github, Instagram } from 'lucide-react'
import {
  NAV_ITEMS,
  SITE_CONFIG,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from '../data/portfolioData'

function FooterSocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  if (id === 'instagram') return <Instagram className="h-4 w-4" />
  if (id === 'github') return <Github className="h-4 w-4" />
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3.16 15.26 6.33 6.33 0 0 0 9.49 21.6a6.33 6.33 0 0 0 6.33-6.34V8.81a8.28 8.28 0 0 0 4.84 1.56V6.93a4.82 4.82 0 0 1-1.07-.24Z" />
    </svg>
  )
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#030711] text-[#F0F0FF]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F0F0FF]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
              {SITE_CONFIG.roleSubtitle}
            </p>
          </div>

          {/* Tautan Navigasi */}
          <nav aria-label="Navigasi Footer" className="flex flex-wrap gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Sosial Media + Kembali ke Atas */}
          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.platform}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-[#2C67ED]/50 hover:bg-[#2C67ED]/15 hover:text-white"
              >
                <FooterSocialIcon id={social.id} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-[#F0F0FF] transition-all hover:border-[#2C67ED]/50 hover:bg-[#2C67ED]/15"
            >
              Kembali ke Atas
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{SITE_CONFIG.copyrightText}</p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
