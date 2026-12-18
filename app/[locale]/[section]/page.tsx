import { notFound } from 'next/navigation'
import ResearchCollection from '../../ResearchCollection'
import { researchMetadata, researchPaths } from '@/lib/research'
import { isTranslatedLocale } from '@/lib/site-language'

type PageProps = { params: Promise<{ locale: string; section: string }> }

async function getResearchLocale(params: PageProps['params']) {
  const { locale, section } = await params
  if (!isTranslatedLocale(locale) || researchPaths[locale] !== `/${locale}/${section}`) notFound()
  return locale
}

export async function generateMetadata({ params }: PageProps) {
  return researchMetadata(await getResearchLocale(params))
}

export default async function TranslatedResearchPage({ params }: PageProps) {
  return <ResearchCollection locale={await getResearchLocale(params)} />
}
