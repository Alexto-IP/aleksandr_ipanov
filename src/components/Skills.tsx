import AiWorkflow from './AiWorkflow'
import { useLanguage } from '../i18n/LanguageContext'
import SectionHeading from './SectionHeading'

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="bg-panel/60">
      <div className="section-shell">
        <SectionHeading section="skills" title={t.sections.skills.title} />

        <div className="mt-6 divide-y divide-line border-y border-line">
          {t.skillGroups.map((group) => (
            <div key={group.title} className="grid gap-2 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{group.items.join(', ')}</p>
            </div>
          ))}
        </div>
        <AiWorkflow />
      </div>
    </section>
  )
}
