import { headers } from 'next/headers'
import { isTranslatedLocale, localeTags } from '@/lib/site-language'
import { siteMetadata } from './site-metadata'
import './globals.css'

export const metadata = siteMetadata('pt')

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = (await headers()).get('x-site-locale') ?? ''
  return (
    <html lang={isTranslatedLocale(locale) ? localeTags[locale] : localeTags.pt}>
      <body>{children}</body>
    </html>
  )
}
