import { useEffect, useState, type CSSProperties } from 'react'
import { categoryLabels, projects, type Project } from '../data/projects'
import { useLanguage } from '../i18n/LanguageContext'
import { updateWithTransition } from '../viewTransitions'
import SectionHeading from './SectionHeading'
import TechTags from './TechTags'
import TonContribution from './TonContribution'

const filters = ['all', 'research', ...new Set(projects.filter((project) => project.category !== 'research').map((project) => project.category))] as const

function ProjectCard({ project }: { project: Project }) {
  const { t, lang } = useLanguage()
  const isResearch = project.category === 'research'

  return (
    <article
      className={`surface-card project-card min-w-0 ${project.featured ? 'project-featured' : 'flex flex-col'}`}
      style={{ '--project-transition-name': `project-${project.id}` } as CSSProperties}
    >
      {project.image && (
        <div className="project-preview">
          <img src={`${import.meta.env.BASE_URL}${project.image}`} alt="" loading="lazy" decoding="async" className={project.featured && project.id !== 'quizmaster' ? 'object-contain' : 'object-cover object-top'} />
        </div>
      )}
      <div className={`flex min-w-0 flex-1 flex-col items-start ${project.featured ? 'p-5 sm:p-7 lg:justify-center lg:p-8' : 'p-4 sm:p-5'}`}>
        <p className="text-xs font-medium text-accent">{isResearch ? t.projectLabels.research : categoryLabels[lang][project.category]}</p>
        <h3 className={`mt-1 break-words font-semibold tracking-tight ${project.featured ? 'text-2xl sm:text-3xl' : 'text-base'}`}>{project.name}</h3>
        {project.status && <p className="tech-tag mt-2 text-accent">{t.projectLabels[project.status]}</p>}
        <div className={`mb-4 mt-2 space-y-2 leading-relaxed text-muted ${project.featured ? 'max-w-lg' : 'text-sm'}`}>
          <p>{project.description[lang]}</p>
          {project.implementation && <p className="text-sm">{project.implementation[lang]}</p>}
        </div>
        <TechTags items={project.technologies} />
        {(project.href || project.demoHref) && (
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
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
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const { t, lang } = useLanguage()
  const [filter, setFilter] = useState<(typeof filters)[number]>(() => (
    window.location.hash === '#research' ? 'research' : 'all'
  ))
  const showResearch = filter === 'all' || filter === 'research'
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter)
  const featured = visible.filter((project) => project.featured)
  const compact = visible.filter((project) => !project.featured)

  useEffect(() => {
    const showResearchFromHash = () => {
      if (window.location.hash === '#research') {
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
              updateWithTransition(() => setFilter(category), { kind: 'projects' })
            }}
          >
            {categoryLabels[lang][category]}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="mt-5 grid gap-4">
          {featured.map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
      )}
      {compact.length > 0 && (
        <div className="project-grid mt-5">
          {compact.filter((project) => project.category !== 'research' && project.category !== 'backend').map((project) => <ProjectCard project={project} key={project.id} />)}
          {showResearch && <TonContribution />}
          {compact.filter((project) => project.category === 'research').map((project) => <ProjectCard project={project} key={project.id} />)}
          {compact.filter((project) => project.category === 'backend').map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
      )}
    </section>
  )
}
