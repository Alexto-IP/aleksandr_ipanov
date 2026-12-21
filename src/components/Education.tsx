import Certificates from './Certificates'
import { useLanguage } from '../i18n/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Education() {
  const { t } = useLanguage()

  return (
    <section id="education" className="section-shell">
      <SectionHeading section="education" title={t.sections.education.title} />

      <h3 className="mt-6 text-xl font-semibold">{t.sections.education.academic}</h3>
      <div className="mt-4 divide-y divide-line/70">
        {t.education.map((e) => (
          <div key={e.school + e.degree} className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              {e.logo && (
                <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-2">
                  <img src={`${import.meta.env.BASE_URL}${e.logo}`} alt={e.logoAlt ?? e.school} loading="lazy" className="max-h-full max-w-full object-contain" />
                </div>
              )}
              <div className="min-w-0">
                <h4 className="text-base font-semibold tracking-tight text-ink">{e.degree}</h4>
                <p className="mt-1 text-sm text-muted">{e.school}</p>
                <p className="text-sm text-muted">{e.faculty}</p>
                {e.href && e.hrefLabel && <a href={e.href} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-medium text-accent transition-opacity hover:opacity-70">{e.hrefLabel}</a>}
              </div>
            </div>
            <span className="whitespace-nowrap pl-0 text-sm text-muted sm:pl-4">{e.year}</span>
          </div>
        ))}
      </div>
      <Certificates />
    </section>
  )
}
