import { ExternalLink, Globe, Link2, MessageSquare } from 'lucide-react'
import { useLang } from '../i18n/lang'
import { footerLinks, t, type Lang } from '../i18n/translations'

function linksFor(lang: Lang) {
  return [
    footerLinks.products.map((item) => item[lang]),
    footerLinks.studio.map((item) => item[lang]),
    footerLinks.info.map((item) => item[lang]),
  ]
}

export function Footer() {
  const { lang } = useLang()

  const socialLinks = [
    { icon: MessageSquare, href: '#contact', label: t('socialMessage', lang) },
    { icon: Globe, href: '#', label: t('socialWeb', lang) },
    { icon: Link2, href: '#about', label: t('socialStudio', lang) },
    { icon: ExternalLink, href: '#', label: t('socialPress', lang) },
  ]

  const cols = [
    { heading: t('footerCol1', lang), links: linksFor(lang)[0] },
    { heading: t('footerCol2', lang), links: linksFor(lang)[1] },
    { heading: t('footerCol3', lang), links: linksFor(lang)[2] },
  ]

  return (
    <footer className="border-t border-white/10 bg-[#17140f]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="col-span-2">
            <a href="#" className="text-lg font-bold uppercase text-white">
              Atlas
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/45">
              {t('footerBrand', lang)}
            </p>
            <p className="mt-4 text-xs text-[#d7aa62]/80">
              {t('footerParentBrand', lang)}
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/45 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-semibold uppercase text-white/55">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/40 transition-colors hover:text-white/80">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 sm:mt-16 sm:pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-white/30">
            {t('footerLegalLine', lang)}
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} ATLAS. {t('footerCopyright', lang)}
            </p>
            <p className="text-xs text-white/30">{t('footerBottom', lang)}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
