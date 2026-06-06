import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { t } from '../i18n/translations'

export function Contact() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [error, setError] = useState('')

  const validate = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate(email)) {
      setError(t('contactError', lang))
      return
    }
    setError('')
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setEmail('')
  }

  return (
    <section id="contact" ref={ref} className="relative py-20 sm:py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-5 sm:space-y-6"
          >
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-accent-light">
              {t('contactEyebrow', lang)}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl text-white leading-[1.18] sm:leading-[1.15]">
              {t('contactTitle1', lang)}<br />
              <span className="italic text-white/60">{t('contactTitle2', lang)}</span>
            </h2>
            <p className="text-white/40 text-sm sm:text-base lg:text-lg font-light max-w-md mx-auto">
              {t('contactDesc', lang)}
            </p>

            <form onSubmit={handleSubmit} className="pt-2 sm:pt-4">
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder={t('contactPlaceholder', lang)}
                    disabled={status === 'loading' || status === 'success'}
                    className={`w-full px-5 py-3 sm:py-3.5 rounded-full bg-dark-800 border text-sm outline-none transition-all duration-300 text-white placeholder:text-white/25 ${
                      error
                        ? 'border-red-500/40'
                        : 'border-white/[0.06] focus:border-accent/40'
                    } disabled:opacity-50`}
                  />
                  {error && (
                    <p className="mt-1.5 text-xs text-red-400/80 text-left">{error}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group flex items-center justify-center gap-2 px-7 py-3 sm:py-3.5 rounded-full bg-white text-[#050508] text-sm font-semibold hover:bg-accent-light hover:text-white transition-all duration-300 disabled:opacity-60 shrink-0"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : status === 'success' ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <>
                      {t('contactButton', lang)}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-emerald-400/80"
                >
                  {t('contactSuccess', lang)}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
