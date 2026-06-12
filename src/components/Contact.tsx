import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useLang } from '../i18n/lang'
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
    await new Promise((r) => setTimeout(r, 800))
    setStatus('success')
    setEmail('')
  }

  return (
    <section id="contact" ref={ref} className="relative bg-[#f3eee3] py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid gap-8 border-t border-[#17140f]/10 pt-10 lg:grid-cols-[0.9fr_1fr] lg:gap-16 lg:pt-14"
        >
          <div>
            <p className="text-[11px] sm:text-xs font-semibold uppercase text-[#9b6a2f]">
              {t('contactEyebrow', lang)}
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl text-[#17140f] leading-[1.04]">
              {t('contactTitle1', lang)}<br />
              <span className="italic text-[#6c5a41]">{t('contactTitle2', lang)}</span>
            </h2>
          </div>

          <div className="lg:pt-8">
            <p className="max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#3b352b]/80">
              {t('contactDesc', lang)}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 max-w-xl">
              <div className="flex flex-col gap-3 sm:flex-row">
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
                    className={`w-full rounded-lg border bg-white/70 px-4 py-3.5 text-sm text-[#17140f] outline-none transition-colors placeholder:text-[#5d5142]/40 ${
                      error
                        ? 'border-red-600/50'
                        : 'border-[#17140f]/15 focus:border-[#9b6a2f]/70'
                    } disabled:opacity-55`}
                  />
                  {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#17140f] px-6 py-3.5 text-sm font-semibold text-[#f6efe1] transition-colors hover:bg-[#9b6a2f] disabled:opacity-60 sm:w-auto"
                >
                  {status === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : status === 'success' ? (
                    <Check className="h-4 w-4 text-[#bde7c0]" />
                  ) : (
                    <>
                      {t('contactButton', lang)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-[#2e6a42]"
                >
                  {t('contactSuccess', lang)}
                </motion.p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
