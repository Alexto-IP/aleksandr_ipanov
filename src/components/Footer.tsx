import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-xs text-muted sm:flex-row sm:px-8">
        <span>© {new Date().getFullYear()} {t.profile.name}</span>
        <span>{t.footer.tagline}</span>
        <span lang="en" className="font-mono text-[11px]">The Path continues.</span>
      </div>
    </footer>
  )
}
