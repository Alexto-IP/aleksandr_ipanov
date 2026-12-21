import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

interface Props {
  title: string
  organization: string
  period: string
  request: object | number
  children: ReactNode
  onClose?: () => void
}

export default function DetailsDialog({ title, organization, period, request, children, onClose }: Props) {
  const { t } = useLanguage()
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const backdropPressed = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current!
    dialog.showModal()
    dialog.scrollTop = 0
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [request])

  return (
    <dialog
      ref={dialogRef}
      className="details-dialog"
      aria-labelledby={titleId}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose?.()
      }}
      onPointerDown={(event) => {
        backdropPressed.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (backdropPressed.current && event.target === event.currentTarget) event.currentTarget.close()
        backdropPressed.current = false
      }}
    >
      <header className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-line bg-panel p-4 sm:p-6">
        <div className="min-w-0">
          <p className="text-sm font-medium text-accent">{organization}</p>
          <h2 id={titleId} className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
          <p className="mt-1 text-sm text-muted">{period}</p>
        </div>
        <form method="dialog">
          <button type="submit" className="button whitespace-nowrap">{t.actions.close}</button>
        </form>
      </header>
      <div className="space-y-6 p-4 sm:p-6">{children}</div>
    </dialog>
  )
}
