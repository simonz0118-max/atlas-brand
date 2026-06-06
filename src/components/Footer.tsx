import { ExternalLink, MessageSquare, Link2, Globe } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { t, translations, type Lang } from '../i18n/translations'

const legalInfo = {
  zh: 'NEOVORA SARL 253 rue Saint-Honoré, 75001 Paris — RCS Paris 992 495 937',
  fr: 'NEOVORA SARL 253 rue Saint-Honoré, 75001 Paris — RCS Paris 992 495 937',
  en: 'NEOVORA SARL 253 rue Saint-Honoré, 75001 Paris — RCS Paris 992 495 937',
}

function footerColLinks(lang: Lang) {
  return [
    translations.footerLinkProducts.map((item) => item[lang]),
    translations.footerLinkCompany.map((item) => item[lang]),
    translations.footerLinkLegal.map((item) => item[lang]),
  ]
}

export function Footer() {
  const { lang } = useLang()

  const socialLinks = [
    { icon: MessageSquare, href: '#', label: 'Message' },
    { icon: Globe, href: '#', label: 'Web' },
    { icon: Link2, href: '#', label: 'Links' },
    { icon: ExternalLink, href: '#', label: 'External' },
  ]

  const cols = [
    { heading: t('footerCol1', lang), links: footerColLinks(lang)[0] },
    { heading: t('footerCol2', lang), links: footerColLinks(lang)[1] },
    { heading: t('footerCol3', lang), links: footerColLinks(lang)[2] },
  ]

  return (
    <footer className="border-t border-white/[0.04] bg-[#050508]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 space-y-4 sm:space-y-5">
            <a href="#" className="text-lg font-bold tracking-[0.2em] uppercase text-white">
              Atlas
            </a>
            <p className="text-sm text-white/30 font-light leading-relaxed max-w-xs">
              {t('footerBrand', lang)}
            </p>
            <p className="text-[11px] sm:text-xs text-white/15 tracking-wide">
              Une marque de NEOVORA
            </p>
            <div className="flex gap-3 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-dark-800 flex items-center justify-center text-white/25 hover:text-white hover:bg-dark-700 transition-all duration-300"
                >
                  <social.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.heading} className="space-y-3 sm:space-y-4">
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-white/50">
                {col.heading}
              </p>
              <ul className="space-y-2.5 sm:space-y-3">
                {col.links.map((link: string) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/30 hover:text-white/70 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal / bottom bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/[0.04] space-y-3">
          <p className="text-[10px] sm:text-xs text-white/10 leading-relaxed max-w-3xl">
            {legalInfo[lang]}
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <p className="text-xs text-white/15">
              © {new Date().getFullYear()} ATLAS — Tous droits réservés.
            </p>
            <p className="text-xs text-white/15">{t('footerBottom', lang)}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
