import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useEffect, useState } from 'react'
import { useLanguage } from './i18n/LanguageContext'

function BackToTop() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 200)

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      onClick={() => {
        document.querySelector<HTMLElement>('header a[href="#top"]')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0 })
      }}
      aria-label={t.actions.backToTop}
      title={t.actions.backToTop}
      className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel/95 text-ink shadow-lg backdrop-blur transition-colors hover:border-accent hover:text-accent"
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 translate-y-0.5 rotate-45 border-l-2 border-t-2 border-current" />
    </button>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
