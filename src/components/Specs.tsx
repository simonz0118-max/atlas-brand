import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from '../i18n/lang'
import { specRows, t } from '../i18n/translations'

export function Specs() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="specs" ref={ref} className="relative bg-[#17140f] py-20 sm:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-3xl sm:mb-12 lg:mb-14"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase text-[#d7aa62]">
            {t('specsEyebrow', lang)}
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.04]">
            {t('specsTitle1', lang)}{' '}
            <span className="italic text-white/60">{t('specsTitle2', lang)}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="overflow-hidden rounded-lg border border-white/10 bg-[#211d17]"
        >
          {specRows.map((row, i) => (
            <motion.div
              key={row.label.en}
              initial={{ opacity: 0, y: 8 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: 0.16 + i * 0.035 }}
              className={`grid gap-1 px-5 py-4 sm:grid-cols-[minmax(160px,0.46fr)_1fr] sm:gap-6 sm:px-7 lg:px-9 ${
                i < specRows.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <span className="text-xs font-semibold uppercase text-white/40">
                {row.label[lang]}
              </span>
              <span className="text-sm font-medium leading-snug text-white/80 sm:text-right">
                {row.value[lang]}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
