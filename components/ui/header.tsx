import { MobileMenu } from '../mobile-menu'
import { LanguageSwitcher } from './language-switcher'
import { siteNavigation, translator, type LocalizedProps } from '@/lib/site-language'

export default function Header({ locale }: LocalizedProps) {
  const t = translator(locale)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-1 px-3 sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2 whitespace-nowrap">
          <img src="/images/logo.png" alt={t('Logotipo Geoparque Caiuá')} className="w-24 shrink-0 rounded sm:w-32" />
          <span className="hidden text-xl font-bold text-orange-800 sm:inline xl:hidden 2xl:inline">Geoparque Caiuá</span>
        </div>
        <nav aria-label={t('Menu principal')} className="hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-6">
          {siteNavigation.map(([href, label]) => (
            <a key={href} href={href} className="text-sm font-medium text-gray-700 transition-colors hover:text-emerald-600">
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <MobileMenu locale={locale} />
          <LanguageSwitcher locale={locale} label={t('Idioma do site')} />
        </div>
      </div>
    </header>
  )
}
