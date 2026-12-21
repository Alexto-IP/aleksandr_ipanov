import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { categoryLabels, detailLabels, moreProjects, projects, type Project } from '../data/projects'
import DetailsDialog from './DetailsDialog'
import { useLanguage } from '../i18n/LanguageContext'
import { updateWithTransition } from '../viewTransitions'
import SectionHeading from './SectionHeading'
import TechTags from './TechTags'
import TonContribution from './TonContribution'

type Filter = 'all' | Project['category']

const filters = Array.from(new Set<Filter>(['all', 'research', ...projects.map((project) => project.category)]))

function groupProjects(filter: Filter) {
  const featured: Project[] = []
  const priority: Project[] = []
  const extra: Project[] = []
  const backend: Project[] = []

  for (const project of projects) {
    if (filter !== 'all' && project.category !== filter) continue
    if (project.featured) featured.push(project)
    else if (project.priority) priority.push(project)
    else if (project.category === 'backend') backend.push(project)
    else extra.push(project)
  }

  return { featured, priority, extra, backend }
}

function renderCard(project: Project) {
  return <ProjectCard project={project} key={project.id} />
}

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLanguage()
  return (
    <>
      {project.demoHref && (
        <a data-demo href={project.demoHref} target="_blank" rel="noreferrer" className="button" aria-label={`${t.projectLabels.demo} · ${project.name}`}>
          {t.projectLabels.demo}
        </a>
      )}
      {project.href && (
        <a href={project.href} target="_blank" rel="noreferrer" className="button" aria-label={`${t.projectLabels.repo} · ${project.name}`}>
          {t.projectLabels.repo}
        </a>
      )}
    </>
  )
}

function ProjectMedia({ project }: { project: Project }) {
  const { lang } = useLanguage()
  const labels = detailLabels[lang]
  const video = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [source, setSource] = useState<'mp4' | 'webm' | 'failed'>('mp4')
  const [previewPlaying, setPreviewPlaying] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setPreviewPlaying(false)
      if (media.matches) video.current?.pause()
      setReduced(media.matches)
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  if (!project.image) return null
  const poster = import.meta.env.BASE_URL + project.image
  if (!project.demoVideo) {
    return <img src={poster} alt={project.name} className="h-auto w-full" />
  }

  const src = import.meta.env.BASE_URL + project.demoVideo
  if (source === 'failed') {
    const preview = project.demoPreview && import.meta.env.BASE_URL + project.demoPreview
    return (
      <div className="relative">
        <img src={previewPlaying && preview ? preview : poster} alt={project.name} className="aspect-video w-full object-contain" />
        <div className="absolute bottom-2 right-2 flex gap-2">
          {preview && (
            <button type="button" className="button" onClick={() => setPreviewPlaying(!previewPlaying)}>
              {previewPlaying ? labels.stop : labels.play}
            </button>
          )}
          <a href={src} className="button">MP4</a>
        </div>
      </div>
    )
  }

  return (
    <video
      key={source}
      ref={video}
      className="block aspect-video w-full"
      src={source === 'webm' ? import.meta.env.BASE_URL + project.demoWebm : src}
      poster={poster}
      aria-label={project.name}
      autoPlay={!reduced}
      muted
      loop={!reduced}
      playsInline
      controls
      preload="metadata"
      onError={() => setSource(source === 'mp4' && project.demoWebm ? 'webm' : 'failed')}
    />
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const details = project.details?.[lang]
  const labels = detailLabels[lang]
  const isResearch = project.category === 'research'

  return (
    <article
      className={`surface-card project-card min-w-0 ${project.featured ? 'project-featured' : 'flex flex-col'}`}
      style={{ '--project-transition-name': `project-${project.id}` } as CSSProperties}
    >
      {project.image && (
        <div className={project.id === 'moon-courier-crisis' ? 'project-preview game-preview' : 'project-preview'}>
          <img src={`${import.meta.env.BASE_URL}${project.image}`} alt="" loading="lazy" decoding="async" className={project.id === 'moon-courier-crisis' ? 'object-contain brightness-125' : 'object-cover object-top'} />
        </div>
      )}
      <div className={`flex min-w-0 flex-1 flex-col items-start ${project.featured ? 'p-5 sm:p-7 lg:justify-center lg:p-8' : 'p-4 sm:p-5'}`}>
        <p className="text-xs font-medium text-accent">{isResearch ? t.projectLabels.research : categoryLabels[lang][project.category]}</p>
        <h3 className={`mt-1 break-words font-semibold tracking-tight ${project.featured ? 'text-2xl sm:text-3xl' : 'text-base'}`}>{project.name}</h3>
        {project.status && <p className="tech-tag mt-2 text-accent">{t.projectLabels[project.status]}</p>}
        <p className={`mb-4 mt-2 leading-relaxed text-muted ${project.featured ? 'max-w-lg' : 'text-sm'}`}>
          {project.description[lang]}
        </p>
        <TechTags items={project.technologies} />
        {(project.href || project.demoHref || details) && (
          <div className={`flex flex-wrap gap-2 pt-4 text-sm ${project.featured ? '' : 'mt-auto'}`}>
            <ProjectLinks project={project} />
            {details && (
              <button
                type="button"
                className="button"
                aria-haspopup="dialog"
                aria-label={`${t.actions.details} · ${project.name}`}
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true })
                  setOpen(true)
                }}
              >
                {t.actions.details}
              </button>
            )}
          </div>
        )}
      </div>
      {open && details && (
        <DetailsDialog
          title={project.name}
          organization={details.type}
          period={details.role}
          request={project}
          onClose={() => setOpen(false)}
        >
          <ProjectMedia project={project} />
          <TechTags items={[...project.technologies, ...details.extraTags]} />
          <section>
            <h3 className="mb-2 font-semibold">{labels.about}</h3>
            <p className="text-sm leading-relaxed text-muted">{details.about}</p>
          </section>
          <section>
            <h3 className="mb-2 font-semibold">{details.listTitle}</h3>
            <ul role="list" className="diamond-list space-y-2 text-sm leading-relaxed text-muted">
              {details.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <h3 className="mb-2 font-semibold">{labels.approach}</h3>
            <p className="text-sm leading-relaxed text-muted">{details.approach}</p>
          </section>
          {details.statusNote && (
            <section>
              <h3 className="mb-2 font-semibold text-accent">{labels.status}</h3>
              <p className="text-sm leading-relaxed text-muted">{details.statusNote}</p>
            </section>
          )}
          {(project.demoHref || project.href) && (
            <div className="flex flex-wrap gap-2">
              <ProjectLinks project={project} />
            </div>
          )}
        </DetailsDialog>
      )}
    </article>
  )
}

export default function Projects() {
  const { t, lang } = useLanguage()
  const [filter, setFilter] = useState<Filter>(() => (
    window.location.hash === '#research' ? 'research' : 'all'
  ))
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const collapseTop = useRef<number | null>(null)
  const all = filter === 'all'
  const { featured, priority, extra, backend } = groupProjects(filter)
  const showTon = all || filter === 'research'
  const extraCount = extra.length + backend.length + Number(showTon)
  const hiddenCount = all ? extraCount : 0

  useLayoutEffect(() => {
    if (collapseTop.current !== null && toggle.current) {
      const delta = toggle.current.getBoundingClientRect().top - collapseTop.current
      window.scrollBy({ top: delta, behavior: 'instant' })
    }
    collapseTop.current = null
  }, [expanded])

  useEffect(() => {
    const showResearchFromHash = () => {
      if (window.location.hash === '#research') {
        setExpanded(false)
        setFilter('research')
      }
    }

    window.addEventListener('hashchange', showResearchFromHash)
    return () => window.removeEventListener('hashchange', showResearchFromHash)
  }, [])

  useEffect(() => {
    if (filter === 'research' && window.location.hash === '#research') {
      document.getElementById('research')?.scrollIntoView()
    }
  }, [filter])

  return (
    <section id="projects" className="section-shell">
      <SectionHeading section="projects" title={t.sections.projects.title} />

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.projectLabels.filters}>
        {filters.map((category) => (
          <button
            key={category}
            type="button"
            id={category === 'research' ? 'research' : undefined}
            className="button filter-button"
            aria-pressed={category === filter}
            onClick={() => {
              if (category === filter && !document.documentElement.dataset.viewTransition) return
              if (category !== 'research' && window.location.hash === '#research') {
                window.history.replaceState(null, '', '#projects')
              }
              updateWithTransition(() => {
                setFilter(category)
                setExpanded(false)
              }, { kind: 'projects' })
            }}
          >
            {categoryLabels[lang][category]}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="mt-5 grid gap-4">
          {featured.map(renderCard)}
        </div>
      )}
      {(priority.length > 0 || extraCount > 0) && (
        <div id="compact-projects" className={all && !expanded ? 'mt-5 grid gap-4 md:grid-cols-2' : 'project-grid mt-5'}>
          {priority.map(renderCard)}
          {(!all || expanded) && (
            <>
              {extra.map(renderCard)}
              {showTon && <TonContribution />}
              {backend.map(renderCard)}
            </>
          )}
        </div>
      )}
      {hiddenCount > 0 && (
        <div className="mt-6 text-center">
          <button
            ref={toggle}
            type="button"
            className="button"
            aria-expanded={expanded}
            aria-controls="compact-projects"
            onClick={(event) => {
              if (expanded) collapseTop.current = event.currentTarget.getBoundingClientRect().top
              setExpanded(!expanded)
            }}
          >
            {expanded ? detailLabels[lang].less : moreProjects(lang, hiddenCount)}
          </button>
        </div>
      )}
    </section>
  )
}
