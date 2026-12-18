import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react'
import { articles, proceedings, researchCopy, researchPaths } from '@/lib/research'
import { localePath, localeTags, type Locale, type LocalizedProps } from '@/lib/site-language'

const languages = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
} as const

const locales: Locale[] = ['pt', 'en', 'es']

export default function ResearchCollection({ locale }: LocalizedProps) {
  const copy = researchCopy[locale]
  const homePath = `${localePath(locale)}#conservacao`
  const collections = [
    { id: 'artigos', label: copy.article, studies: articles },
    { id: 'anais', label: copy.proceedings, studies: proceedings },
  ]

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <a href={homePath} className="rounded focus-visible:outline-orange-700" aria-label="Geoparque Caiuá">
            <img src="/images/logo.png" alt="" className="w-24 rounded sm:w-32" />
          </a>
          <nav aria-label={copy.language} className="flex items-center gap-1">
            {locales.map((language) => (
              <a
                key={language}
                href={researchPaths[language]}
                hrefLang={localeTags[language]}
                lang={localeTags[language]}
                aria-label={languages[language]}
                aria-current={language === locale ? 'page' : undefined}
                className="grid h-11 min-w-11 place-items-center rounded-md px-2 text-xs font-semibold uppercase text-emerald-900 hover:bg-emerald-50 focus-visible:outline-emerald-800 aria-[current=page]:bg-emerald-100"
              >
                {language}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <div className="bg-[#782c16] text-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
            <a href={homePath} className="inline-flex items-center gap-2 rounded text-sm font-medium text-orange-100 hover:underline focus-visible:outline-white">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </a>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{copy.title}</h1>
            <p className="mt-4 max-w-2xl text-orange-50">{copy.description}</p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
          {collections.map(({ id, label, studies }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-orange-950">{label}</h2>
              <ul className="overflow-hidden rounded-xl border border-stone-200 bg-white divide-y divide-stone-200">
                {studies.map((study) => (
                  <li key={study.file} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div>
                      <h3 lang={study.language} className="font-semibold text-stone-900">{study.title}</h3>
                      <p className="mt-1 text-sm text-stone-600">
                        {study.authors} · <time dateTime={String(study.year)}>{study.year}</time>
                        {study.source && <> · <span lang={study.language}>{study.source}</span></>}
                      </p>
                    </div>
                    <a
                      href={`/pesquisas/${encodeURIComponent(study.file)}`}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-lg bg-orange-50 px-3 text-sm font-semibold text-orange-900 hover:bg-orange-100 focus-visible:outline-orange-700"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      {copy.read}
                      <span className="sr-only"> — <span lang={study.language}>{study.title}</span> ({copy.newTab})</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
