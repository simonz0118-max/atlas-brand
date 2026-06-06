import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { t, specValues, translations } from '../i18n/translations'

export function Specs() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-20 sm:py-24 lg:py-36">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16 space-y-3"
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-accent-light">
            {t('specsEyebrow', lang)}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl text-white leading-[1.18] sm:leading-[1.15]">
            {t('specsTitle1', lang)}{' '}
            <span className="italic text-white/60">{t('specsTitle2', lang)}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl bg-dark-800/50 border border-white/[0.04] overflow-hidden"
        >
          {specValues.map((val, i) => {
            const label = translations.specLabels[i] ? translations.specLabels[i][lang] : val
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.2 + i * 0.04 }}
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between px-5 sm:px-6 lg:px-10 py-4 sm:py-5 ${
                  i < specValues.length - 1 ? 'border-b border-white/[0.04]' : ''
                }`}
              >
                <span className="text-[11px] sm:text-sm text-white/35 sm:text-white/40 mb-1 sm:mb-0 sm:mr-4 shrink-0">
                  {label}
                </span>
                <span className="text-sm sm:text-sm font-medium text-white/80 sm:text-right leading-snug">
                  {val}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
