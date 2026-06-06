import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cpu, Palette, Shield } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { t } from '../i18n/translations'

export function Features() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    { icon: Cpu, color: 'text-accent-light' },
    { icon: Palette, color: 'text-warm' },
    { icon: Shield, color: 'text-emerald-400' },
  ]
  const featTitles = [t('feat1Title', lang), t('feat2Title', lang), t('feat3Title', lang)]
  const featDescs = [t('feat1Desc', lang), t('feat2Desc', lang), t('feat3Desc', lang)]

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  }

  return (
    <section id="features" ref={ref} className="relative py-20 sm:py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 lg:mb-24 space-y-3"
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-accent-light">
            {t('featuresEyebrow', lang)}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl text-white leading-[1.18] sm:leading-[1.15]">
            {t('featuresTitle1', lang)}<br />
            <span className="italic text-white/60">{t('featuresTitle2', lang)}</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
        >
          {features.map((feat, i) => (
            <motion.div
              key={featTitles[i]}
              variants={item}
              className="group relative p-6 sm:p-8 lg:p-10 rounded-2xl bg-dark-800/50 border border-white/[0.04] hover:border-white/[0.08] transition-all duration-500 hover:bg-dark-800"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-dark-700 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-500">
                <feat.icon className={`w-5 h-5 ${feat.color}`} />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2 sm:mb-3">{featTitles[i]}</h3>
              <p className="text-sm text-white/40 leading-relaxed font-light">{featDescs[i]}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
