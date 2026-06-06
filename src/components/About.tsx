import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { t } from '../i18n/translations'

export function About() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [imgLoaded, setImgLoaded] = useState(false)

  const imgSrc = '/images/atelier.jpg'
  const showImage = true // always attempt to load; CSS geometry is fallback on error

  const stats = [
    { value: '12', label: t('aboutStat1Label', lang) },
    { value: '8', label: t('aboutStat2Label', lang) },
    { value: '50k+', label: t('aboutStat3Label', lang) },
  ]

  return (
    <section id="about" ref={ref} className="relative py-20 sm:py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Left: brand image — falls back to CSS geometry when image missing */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative aspect-[3/4] lg:aspect-[4/5] bg-dark-800 rounded-2xl overflow-hidden order-first"
          >
            {/* Real photo — loads from public/images/atelier.jpg */}
            <img
              src={imgSrc}
              alt="ATLAS atelier"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgLoaded(false)}
            />

            {/* CSS fallback geometry — visible when image not loaded */}
            {!imgLoaded && (
              <>
                <div className="absolute inset-0 gradient-overlay" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-white/[0.08]" />
                  <div className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[#3b82f61a]" />
                  <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-white/[0.04]" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark-800 to-transparent" />
                <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 right-5 sm:right-6">
                  <p className="text-white/20 text-[10px] sm:text-xs tracking-[0.3em] uppercase">
                    {t('aboutLocation', lang)}
                  </p>
                </div>
              </>
            )}

            {/* Gradient overlay on top of real image too — keeps brand consistency */}
            {imgLoaded && (
              <div className="absolute inset-0 gradient-overlay pointer-events-none" />
            )}
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
            className="space-y-5 sm:space-y-6"
          >
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-accent-light">
              {t('aboutEyebrow', lang)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.18] sm:leading-[1.15]">
              {t('aboutTitle1', lang)}<br />
              <span className="italic text-white/70">{t('aboutTitle2', lang)}</span>
            </h2>
            <div className="space-y-3 sm:space-y-4 text-white/50 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              <p>{t('aboutP1', lang)}</p>
              <p>{t('aboutP2', lang)}</p>
            </div>
            <div className="flex gap-4 sm:gap-6 lg:gap-8 pt-2 sm:pt-4 flex-wrap">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-[80px] sm:min-w-0">
                  <p className="font-display text-2xl lg:text-3xl text-white">{stat.value}</p>
                  <p className="text-[11px] sm:text-xs text-white/30 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
