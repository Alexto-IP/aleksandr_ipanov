const marks = {
  experience: 'M12 2 4 9l8 13 8-13-8-7Zm0 4v11m-4-7 4 3 4-3',
  projects: 'M6 4h13a2 2 0 0 1 0 4h-1v12H8a3 3 0 0 1-3-3V6M6 4a2 2 0 0 0 0 4h12M9 12h6m-6 4h4',
  skills: 'M9 3h6m-5 0v6l-5 8a3 3 0 0 0 2.500 4h9a3 3 0 0 0 2.500-4l-5-8V3M7.500 15h9M11 18h.01',
  education: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14M7.500 9v5m9-5-2 2.500 2 2.500',
  certificates: 'M7 2l3.500 8M17 2l-3.500 8M7 2h4l1 3 1-3h4M12 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 3 1 2 2 .300-1.500 1.500.400 2.200-1.900-1-1.900 1 .400-2.200L9 15.300l2-.300 1-2Z',
  ai: 'M12 2l8 4.500v9L12 22l-8-6.500v-9L12 2Zm0 6v8m-4-5.500 4 2.500 4-2.500',
  contact: 'M3 21c3-4 7-8 12-13M7 16C5 9 11 3 21 3c0 4-1 6-3 8l-3 .500 2 1.500c-3 3-6 4-10 3Z',
}

interface Props {
  section: keyof typeof marks
  title: string
}

export default function SectionHeading({ section, title }: Props) {
  return (
    <div>
      <span className="section-divider" aria-hidden="true" />
      <h2 className="flex items-center gap-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-accent/70 md:h-6 md:w-6" aria-hidden="true">
          <path d={marks[section]} />
        </svg>
        <span>{title}</span>
      </h2>
    </div>
  )
}
