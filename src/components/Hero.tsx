import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { t } from '../i18n/translations'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

export function Hero() {
  const { lang } = useLang()

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const facts = [
    { label: t('heroMeta1Label', lang), value: t('heroMeta1Value', lang) },
    { label: t('heroMeta2Label', lang), value: t('heroMeta2Value', lang) },
    { label: t('heroMeta3Label', lang), value: t('heroMeta3Value', lang) },
  ]

  return (
    <section className="relative min-h-[88dvh] lg:min-h-[90dvh] flex items-center overflow-hidden bg-[#16130f]">
      <img
        src="/images/hero-bg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,12,0.96)_0%,rgba(18,16,12,0.74)_42%,rgba(18,16,12,0.16)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,#f3eee3_0%,rgba(243,238,227,0)_100%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-semibold uppercase text-[#d7aa62]"
          >
            {t('heroEyebrow', lang)}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-[3.2rem] sm:text-6xl lg:text-8xl leading-none text-white"
          >
            {t('heroTitle', lang)}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed"
          >
            {t('heroSub', lang)}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <button
              onClick={() => scrollTo('#specs')}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#f6efe1] px-6 py-3.5 text-sm font-semibold text-[#17140f] transition-colors hover:bg-[#d7aa62] hover:text-[#17140f] sm:w-auto"
            >
              {t('heroCta1', lang)}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => scrollTo('#about')}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white sm:w-auto"
            >
              {t('heroCta2', lang)}
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 max-w-2xl border-y border-white/15 py-4"
          >
            <p className="text-[11px] font-semibold uppercase text-white/40">
              {t('heroProofLabel', lang)}
            </p>
            <p className="mt-1 text-lg font-semibold text-white">{t('heroProofValue', lang)}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-[10px] font-semibold uppercase text-white/35">{fact.label}</p>
                  <p className="mt-1 text-sm text-white/80">{fact.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[#17140f]/50 transition-colors hover:text-[#17140f]"
        aria-label={t('scrollLabel', lang)}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.button>
    </section>
  )
}
