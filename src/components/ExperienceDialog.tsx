import { useId, useState, type ReactNode } from 'react'
import type { ExperienceEntry } from '../data/experience'
import { useLanguage } from '../i18n/LanguageContext'
import CaseStudy from './CaseStudy'
import DetailsDialog from './DetailsDialog'
import OrdersDemo from './OrdersDemo'
import RecoDemo from './RecoDemo'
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
      <ul role="list" className="diamond-list space-y-2 text-sm leading-relaxed text-muted">
        {group.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </>
  )
}

interface Tab {
  label: string
  icon?: string
  content: ReactNode
}

function ExperienceTabs({ label, tabs, primary = false }: { label: string; tabs: Tab[]; primary?: boolean }) {
  const id = useId()
  const [current, setCurrent] = useState(0)

  function select(index: number) {
    setCurrent(index)
    const tab = document.getElementById(`${id}-tab-${index}`)
    const dialog = tab?.closest('dialog')
    if (primary && dialog) dialog.scrollTop = 0
    tab?.focus({ preventScroll: true })
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className={primary ? 'flex border-b border-line' : 'flex flex-wrap gap-2'}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={current === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={current === index ? 0 : -1}
            className={primary
              ? 'flex-1 border-b-2 border-transparent py-3 text-sm font-semibold text-muted hover:text-ink aria-selected:border-accent aria-selected:text-accent sm:flex-none sm:px-5'
              : 'button'}
            onClick={() => select(index)}
            onKeyDown={(event) => {
              const indexes: Record<string, number | undefined> = {
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              }
              const next = indexes[event.key]

              if (next === undefined) return
              event.preventDefault()
              select(next)
            }}
          >
            {tab.icon && <img src={tab.icon} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />}
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={current !== index}
          tabIndex={0}
          className="mt-4"
        >
          {current === index && tab.content}
        </div>
      ))}
    </div>
  )
}

function WorkDetails({ job }: { job: ExperienceEntry }) {
  const { t } = useLanguage()
  const stages = frameworks.flatMap(({ id, label }) => {
    const group = job.details.find((item) => item.framework === id)
    return group ? [{
      label,
      icon: `${import.meta.env.BASE_URL}logos/${id}.svg`,
      content: <DetailList group={group} />,
    }] : []
  })

  return (
    <div className="space-y-6">
      <p className="leading-relaxed text-muted">{job.summary}</p>
      {stages.length ? (
        <ExperienceTabs label={t.actions.workStages} tabs={stages} />
      ) : (
        job.details.map((group) => <DetailList key={group.title ?? group.items[0]} group={group} />)
      )}
      <div>
        {job.caseStudy && <CaseStudy study={job.caseStudy} />}
        <h3 className="mb-3 text-base font-semibold">{t.actions.stack}</h3>
        <TechTags items={job.technologies} />
      </div>
    </div>
  )
}

interface Props {
  job: ExperienceEntry
  request: Request
  onClose: () => void
}

export default function ExperienceDialog({ job, request, onClose }: Props) {
  const { t } = useLanguage()
  const labels = t.sections.experience
  const demo = { emitech: <ScanDemo />, aventra: <OrdersDemo />, fnd: <RecoDemo /> }[job.id]
  const details = <WorkDetails job={job} />

  return (
    <DetailsDialog title={job.role} organization={job.company} period={job.period} request={request} onClose={onClose}>
      {demo ? (
        <ExperienceTabs
          primary
          label={job.company}
          tabs={[
            { label: labels.title, content: details },
            { label: labels.demo, content: demo },
          ]}
        />
      ) : details}
    </DetailsDialog>
  )
}
