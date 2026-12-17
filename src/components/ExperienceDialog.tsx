import { useId, useState } from 'react'
import type { ExperienceEntry } from '../data/experience'
import { useLanguage } from '../i18n/LanguageContext'
import DetailsDialog from './DetailsDialog'
import ScanDemo from './ScanDemo'
import TechTags from './TechTags'

type DetailGroup = ExperienceEntry['details'][number]
type Request = { id: string }

const frameworks = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue.js' },
] as const

function DetailList({ group }: { group: DetailGroup }) {
  return (
    <>
      {group.title && <h3 className="mb-3 text-base font-semibold">{group.title}</h3>}
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
        {group.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </>
  )
}

function WorkStages({ details, request }: { details: DetailGroup[]; request: Request }) {
  const { t } = useLanguage()
  const id = useId()
  const [selection, setSelection] = useState<{ request: Request; index: number }>()
  const stages = frameworks.flatMap((framework) => {
    const group = details.find(({ framework: groupFramework }) => groupFramework === framework.id)
    return group ? [{ ...framework, group }] : []
  })
  const current = selection?.request === request ? selection.index : 0

  return (
    <div>
      <div role="tablist" aria-label={t.actions.workStages} className="flex flex-wrap gap-2 border-b border-line pb-3">
        {stages.map((stage, index) => (
          <button
            key={stage.id}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={current === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={current === index ? 0 : -1}
            className="button"
            onClick={() => setSelection({ request, index })}
            onKeyDown={(event) => {
              const indexes: Record<string, number | undefined> = {
                ArrowLeft: (index + stages.length - 1) % stages.length,
                ArrowRight: (index + 1) % stages.length,
                Home: 0,
                End: stages.length - 1,
              }
              const next = indexes[event.key]

              if (next === undefined) return
              event.preventDefault()
              setSelection({ request, index: next })
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
          >
            <img src={`${import.meta.env.BASE_URL}logos/${stage.id}.svg`} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
            {stage.label}
          </button>
        ))}
      </div>
      {stages.map((stage, index) => (
        <div
          key={stage.id}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={current !== index}
          tabIndex={0}
          className="mt-4"
        >
          <DetailList group={stage.group} />
        </div>
      ))}
    </div>
  )
}

export default function ExperienceDialog({ job, request }: { job: ExperienceEntry; request: Request }) {
  const { t } = useLanguage()
  return (
    <DetailsDialog title={job.role} organization={job.company} period={job.period} request={request}>
      <p className="leading-relaxed text-muted">{job.summary}</p>
      {job.id === 'emitech' && (
        <div className="rounded-xl border border-line bg-bg p-4 sm:p-5">
          <ScanDemo />
        </div>
      )}
      {job.details.some((group) => group.framework) ? (
        <WorkStages details={job.details} request={request} />
      ) : (
        job.details.map((group) => <DetailList key={group.title ?? group.items[0]} group={group} />)
      )}
      <div>
        <h3 className="mb-3 text-base font-semibold">{t.actions.stack}</h3>
        <TechTags items={job.technologies} />
      </div>
    </DetailsDialog>
  )
}
