import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { t, type Lang } from '../i18n/translations'

const langOptions: { key: Lang; labelKey: keyof typeof import('../i18n/translations').translations }[] = [
  { key: 'zh', labelKey: 'langZh' },
  { key: 'fr', labelKey: 'langFr' },
  { key: 'en', labelKey: 'langEn' },
]

export function Navbar() {
  const { lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navLinks = [
    { label: t('navProducts', lang), href: '#features' },
    { label: t('navStory', lang), href: '#about' },
    { label: t('navContact', lang), href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050508e6] backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a href="#" className="text-lg font-bold tracking-[0.2em] uppercase text-white hover:text-accent-light transition-colors duration-300">
            Atlas
          </a>

          {/* Desktop: links + lang switcher + CTA */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 tracking-wide uppercase whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}

            {/* Language switcher */}
            <div className="flex items-center gap-1.5 border-l border-white/[0.08] pl-5 ml-1">
              {langOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setLang(opt.key)}
                  className={`text-xs px-2 py-1 rounded transition-colors ${
                    lang === opt.key
                      ? 'text-white bg-white/[0.08]'
                      : 'text-white/35 hover:text-white/70'
                  }`}
                >
                  {t(opt.labelKey, lang)}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollTo('#contact')}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050508] text-sm font-semibold hover:bg-accent-light hover:text-white transition-all duration-300 whitespace-nowrap"
            >
              {t('navCta', lang)}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white/80 hover:text-white transition-colors p-1 -mr-1"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:hidden bg-[#0a0a0de6] backdrop-blur-xl border-b border-white/[0.06] overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-sm font-medium text-white/60 hover:text-white transition-colors py-1 uppercase tracking-wide"
                >
                  {link.label}
                </button>
              ))}

              {/* Lang switcher in mobile drawer */}
              <div className="flex gap-2 pt-2 border-t border-white/[0.06]">
                {langOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setLang(opt.key)}
                    className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                      lang === opt.key
                        ? 'text-white bg-white/[0.1]'
                        : 'text-white/40 hover:text-white/70'
                    }`}
                  >
                    {t(opt.labelKey, lang)}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollTo('#contact')}
                className="mt-1 flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-white text-[#050508] text-sm font-semibold hover:bg-accent-light hover:text-white transition-all duration-300"
              >
                {t('navCta', lang)}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
