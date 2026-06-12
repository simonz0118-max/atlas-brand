import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { t, type Lang, type TranslationKey } from '../i18n/translations'

const langOptions: { key: Lang; labelKey: TranslationKey }[] = [
  { key: 'zh', labelKey: 'langZh' },
  { key: 'fr', labelKey: 'langFr' },
  { key: 'en', labelKey: 'langEn' },
]

export function Navbar() {
  const { lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t('navProducts', lang), href: '#specs' },
    { label: t('navStory', lang), href: '#about' },
    { label: t('navContact', lang), href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#17140f]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_16px_50px_rgba(0,0,0,0.22)]'
          : 'bg-[#17140f]/25 backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-[72px]">
          <button
            onClick={() => scrollTo('#')}
            className="text-lg font-bold uppercase text-white transition-colors hover:text-[#d7aa62]"
          >
            Atlas
          </button>

          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-semibold uppercase text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}

            <div className="ml-1 flex items-center gap-1 border-l border-white/10 pl-5">
              {langOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setLang(opt.key)}
                  className={`rounded-md px-2 py-1 text-xs transition-colors ${
                    lang === opt.key
                      ? 'bg-white/10 text-white'
                      : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {t(opt.labelKey, lang)}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#f6efe1] px-4 py-2.5 text-sm font-semibold text-[#17140f] transition-colors hover:bg-[#d7aa62]"
            >
              {t('navCta', lang)}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1 text-white/80 transition-colors hover:text-white lg:hidden"
            aria-label={t('menuLabel', lang)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-b border-white/10 bg-[#17140f]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="px-5 py-5">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="py-1 text-left text-sm font-semibold uppercase text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex gap-2 border-t border-white/10 pt-4">
                {langOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setLang(opt.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                      lang === opt.key
                        ? 'bg-white/10 text-white'
                        : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    {t(opt.labelKey, lang)}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollTo('#contact')}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#f6efe1] px-5 py-3 text-sm font-semibold text-[#17140f] transition-colors hover:bg-[#d7aa62]"
              >
                {t('navCta', lang)}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
