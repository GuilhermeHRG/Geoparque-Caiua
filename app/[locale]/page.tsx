import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import GeoparqueLandingPage from '../GeoparqueLandingPage'
import { isTranslatedLocale, type Locale } from '@/lib/site-language'
import { siteMetadata } from '../site-metadata'

type PageProps = { params: Promise<{ locale: string }> }

async function getLocale(params: PageProps['params']): Promise<Exclude<Locale, 'pt'>> {
  const { locale } = await params
  if (!isTranslatedLocale(locale)) notFound()
  return locale
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return siteMetadata(await getLocale(params))
}

export default async function LocalizedPage({ params }: PageProps) {
  return <GeoparqueLandingPage locale={await getLocale(params)} />
}
