// Иллюстрация агента; цвет берётся из текущего акцента темы
export default function AgentMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 10h18l3 3v12l-3 3H7l-3-3V13z" />
        <path d="M16 10V7M1 17v4m30-4v4" />
        <path d="m16 1.5 2.75 2.75L16 7l-2.75-2.75L16 1.5z" fill="currentColor" stroke="none" />
        <path d="M12.5 23h7" />
      </g>
      <rect x="9" y="15" width="4" height="4" rx=".8" fill="currentColor" />
      <rect x="19" y="15" width="4" height="4" rx=".8" fill="currentColor" />
    </svg>
  )
}
