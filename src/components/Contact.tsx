import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Heart,
  Instagram,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react'
import {
  INITIAL_COMMENTS,
  SOCIAL_LINKS,
  type CommentItem,
  type SocialLinkItem,
} from '../data/portfolioData'
import { TopographyBackground } from './TopographyBackground'

const STORAGE_KEY = 'portofolio_public_comments_v2'

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const diffSec = Math.max(0, Math.floor(diffMs / 1000))
  if (diffSec < 60) return 'baru saja'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin} menit lalu`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour} jam lalu`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 30) return `${diffDay} hari lalu`
  const diffMonth = Math.floor(diffDay / 30)
  return `${diffMonth} bulan lalu`
}

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  if (id === 'instagram') {
    return <Instagram className="h-5 w-5" />
  }
  if (id === 'github') {
    return <Github className="h-5 w-5" />
  }
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V9.01a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3.16 15.26 6.33 6.33 0 0 0 9.49 21.6a6.33 6.33 0 0 0 6.33-6.34V8.81a8.28 8.28 0 0 0 4.84 1.56V6.93a4.82 4.82 0 0 1-1.07-.24Z" />
    </svg>
  )
}

export function Contact() {
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [commentName, setCommentName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as CommentItem[]
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // Abaikan error localStorage dan gunakan data awal
    }
    return INITIAL_COMMENTS
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }, [comments])

  const showToast = (text: string) => {
    setToastMessage(text)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === text ? null : prev))
    }, 3400)
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      showToast('Lorem ipsum: mohon lengkapi semua kolom.')
      return
    }
    setIsSending(true)
    window.setTimeout(() => {
      setIsSending(false)
      setContactName('')
      setContactEmail('')
      setContactMessage('')
      showToast('Lorem ipsum dolor sit amet — pesan terkirim!')
    }, 650)
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentName.trim() || !commentText.trim()) {
      showToast('Lorem ipsum: mohon isi nama dan komentar.')
      return
    }
    const newComment: CommentItem = {
      id: `cmt-${Date.now()}`,
      name: commentName.trim(),
      message: commentText.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      likedByMe: false,
    }
    setComments((prev) => [newComment, ...prev])
    setCommentName('')
    setCommentText('')
    showToast('Lorem ipsum — komentar ditambahkan.')
  }

  const handleToggleLike = (id: string) => {
    setComments((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextLiked = !item.likedByMe
        return {
          ...item,
          likedByMe: nextLiked,
          likes: nextLiked ? item.likes + 1 : Math.max(0, item.likes - 1),
        }
      }),
    )
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-zinc-200/70 bg-[#FFFFFF] py-24 text-[#09090B] sm:py-32"
    >
      <TopographyBackground variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-16"
        >
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.22em] text-[#2C67ED] uppercase">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl md:text-6xl">
            Hubungi Saya
          </h2>
        </motion.div>

        {/* Layout 2 kolom kartu putih bersih */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* ================= KOLOM KIRI: Pesan Langsung + FIND ME ================= */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-card-light backdrop-blur-md sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2C67ED]">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#09090B]">
                  Kirim Pesan
                </h3>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Nama
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 py-3 pl-10 pr-4 text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#2C67ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C67ED]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Email Anda"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 py-3 pl-10 pr-4 text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#2C67ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C67ED]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-zinc-700">
                    Pesan
                  </label>
                  <div className="relative">
                    <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Pesan Anda"
                      className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50/80 py-3 pl-10 pr-4 text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#2C67ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C67ED]/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2C67ED] px-5 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-200 hover:bg-[#1F56D6] hover:shadow-brand-lg disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  {isSending ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </form>
            </motion.div>

            {/* FIND ME */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-card-light backdrop-blur-md sm:p-7"
            >
              <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-zinc-500 uppercase">
                FIND ME
              </p>
              <div className="flex flex-col gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50/70 px-4 py-3.5 transition-all duration-200 hover:border-[#2C67ED]/40 hover:bg-blue-50/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors group-hover:border-[#2C67ED]/40 group-hover:text-[#2C67ED]">
                        <SocialIcon id={social.id} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#09090B]">
                          {social.platform}
                        </p>
                        <p className="text-xs text-[#52525B]">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2C67ED]" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ================= KOLOM KANAN: Komentar Publik ================= */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-card-light backdrop-blur-md sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2C67ED]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#09090B]">
                  Komentar Publik
                </h3>
              </div>
              <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
                {comments.length} komentar
              </span>
            </div>

            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div>
                <label htmlFor="comment-name" className="mb-1.5 block text-xs font-medium text-zinc-700">
                  Nama
                </label>
                <input
                  id="comment-name"
                  type="text"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="Nama Anda"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#2C67ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C67ED]/20"
                />
              </div>

              <div>
                <label htmlFor="comment-text" className="mb-1.5 block text-xs font-medium text-zinc-700">
                  Komentar
                </label>
                <textarea
                  id="comment-text"
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Tulis komentar Anda di sini..."
                  className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm text-[#09090B] placeholder:text-zinc-400 focus:border-[#2C67ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2C67ED]/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2C67ED] px-5 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-200 hover:bg-[#1F56D6] hover:shadow-brand-lg"
              >
                <Send className="h-4 w-4" />
                Kirim Komentar
              </button>
            </form>

            {/* Daftar Komentar Interaktif */}
            <div className="mt-7 flex-1 border-t border-zinc-200/80 pt-6">
              <div className="custom-scrollbar max-h-[370px] space-y-3.5 overflow-y-auto pr-1.5">
                {comments.map((comment) => (
                  <article
                    key={comment.id}
                    className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 transition-colors hover:border-zinc-300"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-[#2C67ED]"
                      >
                        <User className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="truncate text-sm font-semibold text-[#09090B]">
                            {comment.name}
                          </h4>
                          <span className="shrink-0 text-[11px] text-zinc-500">
                            {formatRelativeTime(comment.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                          {comment.message}
                        </p>

                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => handleToggleLike(comment.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                              comment.likedByMe
                                ? 'border-rose-300 bg-rose-50 text-rose-600'
                                : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:text-zinc-800'
                            }`}
                          >
                            <Heart
                              className="h-3.5 w-3.5"
                              fill={comment.likedByMe ? 'currentColor' : 'none'}
                            />
                            <span>{comment.likes}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-[#09090B] shadow-pill-light"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2C67ED]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
