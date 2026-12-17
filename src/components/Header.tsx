import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import { updateWithTransition } from '../viewTransitions'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

export default function Header() {
  const { t, lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
    menuButton.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    const headerElement = header.current!
    const sections = t.nav.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1))
      return section ? [section] : []
    })
    const update = () => {
      const boundary = headerElement.offsetHeight + 32
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight
      const current = atBottom ? sections[sections.length - 1] : [...sections].reverse().find(
        (section) => !section.hidden && section.getBoundingClientRect().top <= boundary,
      )
      setActive(current ? `#${current.id}` : '')
    }

    const updateHeight = () => {
      document.documentElement.style.setProperty('--header-height', `${headerElement.offsetHeight}px`)
      update()
    }
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(headerElement)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--header-height')
      window.removeEventListener('scroll', update)
    }
  }, [t.nav])

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  return (
    <header
      ref={header}
      className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !menuOpen) return
        event.preventDefault()
        closeMenu()
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 px-5 py-2 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
        <a href="#top" className="site-brand col-start-1 row-start-1 flex w-fit items-center gap-2 whitespace-nowrap rounded py-1 text-sm font-semibold tracking-tight text-ink">
          <img
            src={`${import.meta.env.BASE_URL}owl-medallion.svg`}
            alt=""
            width={28}
            height={28}
            className="site-monogram h-6 w-6 shrink-0 sm:h-7 sm:w-7"
          />
          <span>A. Ipanov</span>
        </a>
        <div className="col-start-2 row-start-1 flex items-center gap-2 lg:col-start-3">
          <div role="group" aria-label="Language / Язык" className="flex items-center rounded-full border border-line p-0.5 text-xs">
            {(['ru', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-3 py-1 font-medium uppercase transition-colors ${
                  lang === code ? 'bg-solid text-onsolid' : 'text-muted hover:text-ink'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={(event) => updateWithTransition(toggleTheme, { kind: 'theme', origin: event.currentTarget.getBoundingClientRect() })}
            aria-label={theme === 'dark' ? t.themeLabels.toLight : t.themeLabels.toDark}
            title={theme === 'dark' ? t.themeLabels.toLight : t.themeLabels.toDark}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            ref={menuButton}
            type="button"
            aria-label={t.actions.navigation}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-accent lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        <nav
          id="primary-navigation"
          aria-label={t.actions.navigation}
          className={`${menuOpen ? 'grid' : 'hidden'} absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-var(--header-height)-1rem)] gap-1 overflow-y-auto rounded-xl border border-line bg-panel p-2 text-sm text-muted shadow-lg sm:inset-x-8 lg:static lg:col-start-2 lg:row-start-1 lg:mt-0 lg:flex lg:max-h-none lg:flex-wrap lg:justify-center lg:gap-x-5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? 'location' : undefined}
              className="nav-link px-3 lg:px-1"
              onClick={(event) => {
                if (!menuOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                if (window.location.hash !== item.href) window.history.pushState(null, '', item.href)
                closeMenu()
                document.getElementById(item.href.slice(1))?.scrollIntoView()
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
