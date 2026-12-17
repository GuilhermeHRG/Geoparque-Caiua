import type { Metadata } from 'next'
import { localePath, translator, type Locale } from '@/lib/site-language'

export function siteMetadata(locale: Locale): Metadata {
  const t = translator(locale)
  return {
    metadataBase: new URL('https://www.geoparquecaiua.org'),
    title: locale === 'en' ? 'Caiuá Geopark' : 'Geoparque Caiuá',
    description: t('Turismo e conservação no Geoparque Caiuá – Cruzeiro do Oeste, Tuneiras do Oeste, Formosa do Oeste, Alto Piquiri e Mariluz'),
    alternates: {
      canonical: localePath(locale),
      languages: { 'pt-BR': '/', 'en-GB': '/en', es: '/es', 'x-default': '/' },
    },
  }
}
