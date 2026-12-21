import { createContext, useContext, useEffect, useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { content, type ContentBundle, type Lang } from '../data/content'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: ContentBundle
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'preferred-lang'

const RU_TIMEZONES = new Set([
  'Europe/Moscow', 'Europe/Kaliningrad', 'Europe/Samara', 'Europe/Volgograd', 'Europe/Saratov',
  'Europe/Astrakhan', 'Europe/Kirov', 'Europe/Ulyanovsk', 'Asia/Yekaterinburg', 'Asia/Omsk',
  'Asia/Novosibirsk', 'Asia/Barnaul', 'Asia/Tomsk', 'Asia/Novokuznetsk', 'Asia/Krasnoyarsk',
  'Asia/Irkutsk', 'Asia/Chita', 'Asia/Yakutsk', 'Asia/Khandyga', 'Asia/Vladivostok',
  'Asia/Ust-Nera', 'Asia/Magadan', 'Asia/Sakhalin', 'Asia/Srednekolymsk', 'Asia/Kamchatka',
  'Asia/Anadyr', 'Europe/Minsk', 'Asia/Almaty', 'Asia/Qyzylorda', 'Asia/Qostanay',
  'Asia/Aqtobe', 'Asia/Aqtau', 'Asia/Atyrau', 'Asia/Oral', 'Asia/Bishkek', 'Asia/Dushanbe',
  'Asia/Ashgabat', 'Asia/Samarkand', 'Asia/Tashkent', 'Asia/Yerevan', 'Asia/Baku',
  'Europe/Chisinau',
])

function detectFromBrowser(): Lang {
  if (typeof navigator !== 'undefined') {
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
    for (const locale of langs) {
      const language = locale?.toLowerCase().split('-')[0]
      if (language === 'ru' || language === 'en') return language
    }
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (RU_TIMEZONES.has(tz)) return 'ru'
  } catch {
    // Intl недоступен — просто идём дальше
  }
  return 'en'
}

function readPreference(): Lang | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'ru' || saved === 'en' ? saved : null
  } catch {
    return null
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Lang>(() => readPreference() ?? detectFromBrowser())

  const setLang = useCallback((next: Lang) => {
    setLanguage(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // При недоступном хранилище выбор действует до перезагрузки.
    }
  }, [])

  useEffect(() => {
    const { title, description } = content[lang].meta
    document.documentElement.lang = lang
    document.title = title
    for (const [selector, value] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[property="og:locale"]', lang === 'ru' ? 'ru_RU' : 'en_US'],
      ['meta[property="og:locale:alternate"]', lang === 'ru' ? 'en_US' : 'ru_RU'],
    ]) {
      document.querySelector(selector)?.setAttribute('content', value)
    }
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: content[lang] }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
