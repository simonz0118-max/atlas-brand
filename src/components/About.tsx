import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLang } from '../i18n/lang'
import { t } from '../i18n/translations'

export function About() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [imgLoaded, setImgLoaded] = useState(false)

  const stats = [
    { value: '48h', label: t('aboutStat1Label', lang) },
    { value: '14', label: t('aboutStat2Label', lang) },
    { value: lang === 'zh' ? '5年' : lang === 'fr' ? '5 ans' : '5 yr', label: t('aboutStat3Label', lang) },
  ]

  return (
    <section id="about" ref={ref} className="relative bg-[#f3eee3] py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1fr] lg:gap-16 xl:gap-24 items-center">
          <motion.figure
            initial={{ opacity: 0, x: -28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative m-0 overflow-hidden rounded-lg border border-[#17140f]/10 bg-[#d7d0c2] shadow-[0_28px_80px_rgba(35,30,20,0.18)]"
          >
            <div className="relative aspect-[4/3] lg:aspect-[5/6]">
              <img
                src="/images/atelier.jpg"
                alt="ATLAS electronics workbench"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  imgLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgLoaded(false)}
              />
              {!imgLoaded && (
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#d7d0c2_0,#d7d0c2_10px,#c9c0b0_10px,#c9c0b0_11px)]" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(23,20,15,0.86)_0%,rgba(23,20,15,0)_100%)] p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase text-white/80">
                  {t('aboutLocation', lang)}
                </p>
              </div>
            </div>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1], delay: 0.12 }}
          >
            <p className="text-[11px] sm:text-xs font-semibold uppercase text-[#9b6a2f]">
              {t('aboutEyebrow', lang)}
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.04]">
              {t('aboutTitle1', lang)}<br />
              <span className="italic text-[#6c5a41]">{t('aboutTitle2', lang)}</span>
            </h2>
            <div className="mt-7 space-y-4 text-sm sm:text-base lg:text-lg text-[#3b352b]/80 leading-relaxed">
              <p>{t('aboutP1', lang)}</p>
              <p>{t('aboutP2', lang)}</p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3 border-y border-[#17140f]/10 py-5 sm:gap-5">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="font-display text-2xl sm:text-3xl text-[#17140f]">{stat.value}</p>
                  <p className="mt-1 text-[11px] sm:text-xs text-[#5d5142] leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
