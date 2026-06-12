import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cpu, Palette, Shield } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { t } from '../i18n/translations'

export function Features() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    { icon: Cpu, tone: 'bg-[#243d36] text-[#c8dfd5]' },
    { icon: Palette, tone: 'bg-[#6d4d2d] text-[#f1d4aa]' },
    { icon: Shield, tone: 'bg-[#2f3547] text-[#c8d4ee]' },
  ]
  const featTitles = [t('feat1Title', lang), t('feat2Title', lang), t('feat3Title', lang)]
  const featDescs = [t('feat1Desc', lang), t('feat2Desc', lang), t('feat3Desc', lang)]

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
  }

  return (
    <section id="features" ref={ref} className="relative bg-[#ebe3d5] py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-3xl sm:mb-14 lg:mb-16"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase text-[#9b6a2f]">
            {t('featuresEyebrow', lang)}
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.04]">
            {t('featuresTitle1', lang)}<br />
            <span className="italic text-[#6c5a41]">{t('featuresTitle2', lang)}</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
        >
          {features.map((feat, i) => (
            <motion.article
              key={featTitles[i]}
              variants={item}
              className="group min-h-[260px] rounded-lg border border-[#17140f]/10 bg-[#f8f3e9] p-6 transition-colors duration-300 hover:border-[#17140f]/25 sm:p-8"
            >
              <div className={`mb-7 flex h-11 w-11 items-center justify-center rounded-lg ${feat.tone}`}>
                <feat.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#17140f]">{featTitles[i]}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4a4033]/80">{featDescs[i]}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
