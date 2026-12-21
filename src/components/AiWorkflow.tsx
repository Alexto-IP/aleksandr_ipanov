import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import TechTags from './TechTags'
import AgentMark from './AgentMark'

export default function AiWorkflow() {
  const { t } = useLanguage()
  const ai = t.sections.ai
  const timeline = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = timeline.current
    if (!list || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      Array.from(list.children).forEach((step, index) => {
        step.animate(
          [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 250, delay: index * 70, easing: 'ease-out', fill: 'backwards' },
        )
      })
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="ai" className="mt-8">
      <h3 className="flex items-center gap-3 text-xl font-semibold">
        <AgentMark className="h-7 w-7 shrink-0 text-accent" />
        {ai.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{ai.intro}</p>
      <div className="mt-3">
        <TechTags items={['OpenAI Codex', 'Claude Code']} />
      </div>

      <ol ref={timeline} className="mt-7 grid lg:grid-cols-4" role="list">
        {ai.steps.map((step) => (
          <li key={step.title} className="workflow-step">
            <h4 className="font-semibold">{step.title}</h4>
            <p className="mt-1 text-sm leading-5 text-muted lg:mt-2">{step.text}</p>
          </li>
        ))}
      </ol>

      <h4 className="mb-4 mt-8 text-lg font-semibold">{ai.casesTitle}</h4>
      <ul className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0" role="list">
        {ai.cases.map((item) => (
          <li key={item.title} className="workflow-case first:pb-5 last:pt-5 md:first:pb-0 md:first:pr-6 md:last:pl-6 md:last:pt-0">
            <h5 className="font-semibold">{item.title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
