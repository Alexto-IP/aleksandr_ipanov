import { useLanguage } from '../i18n/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Certificates() {
  const { t } = useLanguage()

  return (
    <section id="certificates" className="border-y border-line/70 bg-panel/60">
      <div className="section-shell">
        <SectionHeading section="certificates" title={t.sections.certificates.title} />

        <ul className="mt-6 divide-y divide-line border-y border-line" role="list">
          {t.certificates.map((c) => (
            <li key={c.name} className="grid gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] sm:items-baseline sm:py-4">
              <h3 className="min-w-0 text-sm font-semibold text-ink">{c.name}</h3>
              <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
                <span>{c.issuer}</span>
                <span><span aria-hidden="true" className="mr-2">·</span>{c.date}</span>
              </p>
              <a href={c.href} target="_blank" rel="noreferrer" aria-label={`${t.certificatesLabels.view} · ${c.name}`} className="text-link w-fit text-sm font-medium text-accent">
                {t.certificatesLabels.view}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
