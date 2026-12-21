import { useState, type CSSProperties } from 'react'
import { tonContribution as contribution } from '../data/tonContribution'
import { useLanguage } from '../i18n/LanguageContext'
import DetailsDialog from './DetailsDialog'
import TechTags from './TechTags'

export default function TonContribution() {
  const { t, lang } = useLanguage()
  const [request, setRequest] = useState(0)
  const copy = contribution.copy[lang]
  const assets = import.meta.env.BASE_URL

  return (
    <article className="surface-card project-card flex min-w-0 flex-col" style={{ '--project-transition-name': 'project-ton-wiki' } as CSSProperties}>
      <div className="flex flex-1 flex-col items-start p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <img src={assets + contribution.logo} alt="" width={360} height={140} loading="lazy" decoding="async" className="mt-0.5 h-8 w-14 shrink-0 rounded-md border border-line bg-white object-contain p-1" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-accent">{copy.category}</p>
            <h3 className="mt-1 text-base font-semibold tracking-tight">{contribution.title}</h3>
            <p className="mt-1 text-xs text-muted">{contribution.organization} · {copy.period}</p>
          </div>
        </div>
        <p className="mb-3 mt-2 text-sm leading-relaxed text-muted">{copy.summary}</p>
        <ul className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs" role="list">
          <li><strong className="mr-1 text-lg text-accent">{contribution.articles.length}</strong> {copy.publications}</li>
          <li className="font-medium"><span aria-hidden="true" className="mr-1">🏅</span> {contribution.hallOfFame}</li>
        </ul>
        <TechTags items={contribution.tags[lang]} />
        <div className="mt-auto">
          <button
            type="button"
            className="button mt-4"
            aria-haspopup="dialog"
            aria-label={`${t.actions.details} · ${contribution.title}`}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true })
              setRequest((previous) => previous + 1)
            }}
          >
            {t.actions.details}
          </button>
        </div>
      </div>

      {request > 0 && (
        <DetailsDialog title={contribution.title} organization={contribution.organization} period={copy.period} request={request}>
          <p className="text-sm leading-relaxed text-muted">{copy.details}</p>
          <section aria-labelledby="ton-articles-title">
            <h3 id="ton-articles-title" className="mb-3 font-semibold">{copy.articlesTitle}</h3>
            <ul className="grid gap-3 sm:grid-cols-3" role="list">
              {contribution.articles.map((article) => (
                <li key={article.name} className="surface-card flex items-start gap-3 bg-bg p-3 sm:flex-col">
                  <img src={assets + article.image} width={160} height={160} alt="" loading="lazy" decoding="async" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                  <div>
                    <h4 className="text-sm font-semibold">{article.name}</h4>
                    <p className="mt-0.5 text-xs font-medium text-accent">{article.category[lang]}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{article.description[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">{copy.articleNote}</p>
            <a href={contribution.hallOfFameUrl} target="_blank" rel="noopener noreferrer" className="button mt-3">
              {copy.hallOfFame}
            </a>
          </section>
        </DetailsDialog>
      )}
    </article>
  )
}
