import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react'
import { articles, proceedings, researchCopy, researchPaths } from '@/lib/research'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { localePath, type LocalizedProps } from '@/lib/site-language'
import GeoconservationBackdrop, { geoconservationFontFamily } from './GeoconservationBackdrop'

export default function ResearchCollection({ locale }: LocalizedProps) {
  const copy = researchCopy[locale]
  const homePath = `${localePath(locale)}#conservacao`
  const collections = [
    { id: 'artigos', label: copy.article, studies: articles },
    { id: 'anais', label: copy.proceedings, studies: proceedings },
  ]

  return (
    <div className="min-h-screen bg-background text-stone-900">
      <header className="border-b border-[#792b14]/[.15] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          <a href={homePath} className="flex min-w-0 items-center gap-2 rounded focus-visible:outline-orange-700">
            <img src="/images/logo.png" alt="" className="w-20 shrink-0 rounded sm:w-32" />
            <span className="text-sm font-bold leading-tight text-orange-800 sm:text-xl">Geoparque Caiuá</span>
          </a>
          <div className="shrink-0">
            <LanguageSwitcher locale={locale} label={copy.language} paths={researchPaths} />
          </div>
        </div>
      </header>
      <main style={{ fontFamily: geoconservationFontFamily }}>
        <div className="relative isolate overflow-hidden border-b border-[#aa401d] bg-[#792b14] text-[#fff9f2]">
          <GeoconservationBackdrop />
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
            <a href={homePath} className="inline-flex items-center gap-2 rounded text-sm font-semibold text-orange-100 hover:underline focus-visible:outline-white">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.back}
            </a>
            <h1 className="mt-4 text-[clamp(1.8rem,3vw,2.9rem)] font-extrabold leading-[1.04] tracking-[-0.025em]">{copy.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-[1.45] sm:text-base">{copy.description}</p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6">
          {collections.map(({ id, label, studies }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className="mb-4 text-2xl font-bold tracking-tight text-orange-950">{label}</h2>
              <ul className="overflow-hidden rounded-xl border border-[#792b14]/20 bg-white divide-y divide-[#792b14]/[.15]">
                {studies.map((study) => (
                  <li key={study.file} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div>
                      <h3 lang={study.language} className="font-semibold text-[#512717]">{study.title}</h3>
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
