import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import ExperienceDialog from './ExperienceDialog'
import SectionHeading from './SectionHeading'
import TechTags from './TechTags'

function CompanyMark({ name, logo }: { name: string; logo?: string }) {
  return (
    <div aria-hidden="true" className="flex h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white px-2">
      {logo ? (
        <img src={`${import.meta.env.BASE_URL}${logo}`} alt="" loading="lazy" decoding="async" className="h-6 w-auto max-w-[72px] object-contain" />
      ) : (
        <span className="text-base font-semibold text-[#490000]">{name.charAt(0)}</span>
      )}
    </div>
  )
}

export default function Experience() {
  const { t } = useLanguage()
  const [selection, setSelection] = useState<{ id: string }>()
  const timeline = useRef<HTMLDivElement>(null)

  // линия пути и ромбы следуют за прокруткой (без animation-timeline, он не работает в Safari)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      frame = 0
      const root = timeline.current
      if (!root || reduceMotion.matches) return
      const box = root.getBoundingClientRect()
      const fillHeight = Math.min(Math.max(window.innerHeight * 0.6 - box.top, 0), box.height)
      root.style.setProperty('--path-progress', String(box.height ? fillHeight / box.height : 0))
      root.querySelectorAll('.experience-event').forEach((event) => {
        event.classList.toggle('is-reached', box.top + fillHeight >= event.getBoundingClientRect().top + 26)
      })
    }
    const schedule = () => { frame ||= requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const selectedJob = t.experience.find((job) => job.id === selection?.id)

  return (
    <section id="experience" className="section-shell">
      <SectionHeading section="experience" title={t.sections.experience.title} />

      <div ref={timeline} className="experience-timeline mt-8">
        <span className="experience-timeline-fill" aria-hidden="true" />
        <ol className="space-y-3 pl-5 sm:space-y-4 sm:pl-8" role="list">
          {t.experience.map((job) => {
            const achievements = t.achievements.filter((item) => item.jobId === job.id)
            return (
              <li key={job.id} className="experience-event">
                <article className="surface-card grid gap-4 p-4 sm:p-5 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
                  <div className="flex items-start gap-3">
                    <CompanyMark name={job.company} logo={job.logo} />
                    <div>
                      <h3 className="font-semibold tracking-tight">{job.company}</h3>
                      <p className="mt-1 text-sm text-muted">{job.period}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold text-ink">{job.role}</p>
                    <p className="text-sm leading-relaxed text-muted">{job.summary}</p>
                    {achievements.length > 0 && (
                      <ul className="flex flex-wrap gap-x-5 gap-y-1.5" role="list">
                        {achievements.map(({ value, label }) => (
                          <li key={label} className="text-sm text-muted">
                            <strong className="mr-1 tabular-nums text-accent">{value}</strong> {label}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap items-end justify-between gap-3 sm:flex-nowrap">
                      <TechTags items={job.technologies.slice(0, 5)} />
                      <button
                        type="button"
                        className="button shrink-0"
                        aria-haspopup="dialog"
                        aria-label={`${t.actions.details} · ${job.company}`}
                        onClick={(event) => {
                          event.currentTarget.focus({ preventScroll: true })
                          setSelection({ id: job.id })
                        }}
                      >
                        {t.actions.details}
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
      {selectedJob && selection && (
        <ExperienceDialog job={selectedJob} request={selection} onClose={() => setSelection(undefined)} />
      )}
    </section>
  )
}
