import { useId, useState } from 'react'
import type { ExperienceEntry } from '../data/experience'
import { useLanguage } from '../i18n/LanguageContext'

export default function CaseStudy({ study }: { study: NonNullable<ExperienceEntry['caseStudy']> }) {
  const { t } = useLanguage()
  const id = useId()
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <h3 className="pb-2">
        <button
          type="button"
          className="block rounded-sm text-left text-[13px] font-semibold text-accent underline underline-offset-4 sm:text-sm"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((open) => !open)}
        >
          {t.actions.caseStudy}
        </button>
      </h3>
      <div id={id} hidden={!expanded} className="space-y-1.5 pb-3 text-sm leading-tight text-muted sm:space-y-3 sm:leading-5">
        <p className="text-xs">{study.title} · {study.subtitle}</p>
        {study.sections.map(({ title, body }) => (
          <div key={title}>
            <h4 className="inline font-semibold text-ink">{title}</h4>{' '}
            {typeof body === 'string' ? (
              <p className="inline">{body}</p>
            ) : (
              <ul role="list" className="diamond-list">
                {body.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
