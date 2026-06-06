import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { t } from '../i18n/translations'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

export function Hero() {
  const { lang } = useLang()
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const title = t('heroTitle', lang)

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Optional hero background image — place at public/images/hero-bg.jpg */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 hero-grid" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 sm:top-1/3 -left-32 sm:-left-48 w-64 sm:w-96 h-64 sm:h-96 bg-[#3b82f61a] rounded-full blur-[80px] sm:blur-[128px]" />
      <div className="absolute bottom-1/3 sm:bottom-1/4 -right-24 sm:-right-48 w-48 sm:w-80 h-48 sm:h-80 bg-[#f59e0b14] rounded-full blur-[64px] sm:blur-[96px]" />

      {/* Rotating geometric ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] opacity-[0.06] pointer-events-none"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="96" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="4 12" />
          <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="0.3" strokeDasharray="2 16" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeWidth="0.4" className="text-accent-light" strokeDasharray="3 10" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40 text-center w-full">
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-5 sm:space-y-7">
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs lg:text-sm font-medium tracking-[0.3em] uppercase text-accent-light"
          >
            {t('heroEyebrow', lang)}
          </motion.p>

          <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-7xl xl:text-8xl leading-[1.12] sm:leading-[1.08] lg:leading-[1.06] tracking-tight text-white max-w-full break-words">
            <motion.span variants={fadeUp}>
              {title}
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="max-w-md sm:max-w-lg lg:max-w-xl mx-auto text-sm sm:text-base lg:text-lg text-white/50 font-light leading-relaxed"
          >
            {t('heroSub', lang)}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-3">
            <button
              onClick={() => scrollTo('#features')}
              className="group flex items-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-white text-[#050508] text-sm font-semibold hover:bg-accent-light hover:text-white transition-all duration-300 shadow-lg shadow-white/10 w-full sm:w-auto justify-center"
            >
              {t('heroCta1', lang)}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#about')}
              className="px-7 py-3 sm:px-8 sm:py-3.5 rounded-full border border-white/15 text-white/70 text-sm font-medium hover:border-white/30 hover:text-white transition-all duration-300 w-full sm:w-auto justify-center"
            >
              {t('heroCta2', lang)}
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-white/20 hover:text-white/50 transition-colors"
        aria-label="Scroll"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.button>
    </section>
  )
}
