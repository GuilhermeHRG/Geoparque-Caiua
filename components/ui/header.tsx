import { MobileMenu } from '../mobile-menu'
import { localePath, localeTags, siteNavigation, translator, type Locale, type LocalizedProps } from '@/lib/site-language'

const languages = [
  { locale: 'pt', name: 'Português', code: 'PT' },
  { locale: 'en', name: 'English', code: 'EN', flag: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAMAAABevo0zAAAAM1BMVEX///+6w9fzytGrtc3WTWM3UInxxMvIEC4BIWnAyNqqtc22wNT0ztTs7vT109n88fPO1OI8OV3ZAAABE0lEQVRIx+3XtxaDMAwF0AfBlFD//2tDDbasYnIYMvAGBpd7WJAEihJbWlezeQHVHuDNn3EZumI5MWvrQyNt0Oe2wyppgSEHlIVB6qBrkYdCRhcoqYEcV7smWnRpoItepnE1lg2VlECWq1dQJ3lQ4A5QIzlQ5E5QJmNQ4XxQIimociHIkyFocBTkyN4He4ObwYZm6jEO5Zxh3C95IMKdfoquIyUeeE8ugdXNecAH/AX8/y+FKw5b9hLBgN/iwRWHuHzB79c5LV9kNy5fKtdxBVYnYXBsC9BIGJzQpGQSBie2UYmEwSmNnidhcOoowpEwOGNYiklE3MVxjpCtxSUMnIQ0uKSR2CctLnFoP0mLS/6tOMgPj+pDAxFVOjwAAAAASUVORK5CYII=' },
  { locale: 'es', name: 'Español', code: 'ES', flag: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAAA1CAMAAADh9px2AAAA3lBMVEX6vQCtFRnnkwabMRKZPA30tQH4uwGXKhDuswC+OxmrqKnjqQOuAyOcSQZ6bh+2TQ6bXAjFlwrvrQTSpyHnnQWzpXigIBCqoY5EZHlqbkeKVBK6ZCKHLxKoggWrWl/Sr0qUFBe8jKamiSDTnhKfUzLjsh/OWwo8MHOrcA6sKxiRdAmyXUfSZauEf1KvjHjccwvLhg+1rZixCiCjFB9BWGODIA7Zggeynaf5vwtvf2zJfwarbly2GxyyiwSuREt5G02qMkCjgCmvl4dxRwB7XgClO0cQP5Wpdl68fpO9fp8nzyHlAAABfklEQVRYw+3Wx26DQBAG4MVb6RhMM8Vg494r7o5byvu/UC5RTrktUpSI/7aXTzPSzGqAUHBACZZgCf4PsFJwwF9OtVBtyyxNbm+L4nDLauFIlq2WXFC300BfXBUxmFZJIWBPWTiC03ccRS+maxktIUWUOmjPj5m6iIFsDAbGQDNmANT2JifY6+HKxkAhzXpXyyKzqMUHsijCupKslaEkTdwbO0W8A2nbRFfu92T4no5SlzXsNp9H5jbRk8djPcxHo9xlDYkT3JxfxL6iackwl0apKwh9EXMtyTF+24jrgZZ0L+lH6naCuN/hqlC8HTr6Mgy7q1Us5W5NlPgqBDhWpnVKw+7q1TFUVFs8+caGiOcJqUMIl90LRQiyRnyscYmduU3qEEIEVUNTEWtIAeYemy9QrSNkco+N3Gwyg0KIMlWAKsKnJuemjH2/aYYUoskTITizfM3nA33PGwM5yMa73SGrgKrnedyfLAEAYGYy/P36zRR+OZTnXAmWYAn+lE9C+ywNWkwjFAAAAABJRU5ErkJggg==' },
] satisfies Array<{ locale: Locale; name: string; code: string; flag?: string }>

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
          <nav aria-label={t('Idioma do site')} className="flex items-center gap-0.5 sm:gap-1">
            {languages.map((language) => (
              <a
                key={language.locale}
                href={localePath(language.locale)}
                hrefLang={localeTags[language.locale]}
                lang={localeTags[language.locale]}
                title={language.name}
                aria-label={language.name}
                aria-current={locale === language.locale ? 'page' : undefined}
                className="grid h-11 min-w-9 place-items-center rounded-md text-xs font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700 aria-[current=page]:bg-emerald-100 sm:min-w-11"
              >
                {language.flag ? (
                  <img src={language.flag} alt="" width={24} height={16} className="h-4 w-6 rounded-sm object-fill ring-1 ring-black/10" />
                ) : language.code}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
