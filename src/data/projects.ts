import type { Lang } from './content'
import { researchTitle } from './tonContribution'

type Category = 'frontend' | 'fullStack' | 'games' | 'research' | 'backend'

export const categoryLabels: Record<Lang, Record<Category | 'all', string>> = {
  ru: { all: 'Все', frontend: 'Frontend', fullStack: 'Full Stack', games: 'Веб-игры', research: researchTitle.ru, backend: 'Backend' },
  en: { all: 'All', frontend: 'Frontend', fullStack: 'Full Stack', games: 'Web Games', research: researchTitle.en, backend: 'Backend' },
}

export interface Project {
  id: string
  name: string
  description: Record<Lang, string>
  implementation?: Record<Lang, string>
  category: Category
  technologies: string[]
  image?: string
  href?: string
  demoHref?: string
  featured?: boolean
  status?: 'launchingSoon' | 'backendOffline'
}

export const projects: Project[] = [
  {
    id: 'quizmaster',
    name: 'QuizMaster',
    description: {
      ru: 'Интерактивная викторина для демонстрации A/B-тестирования, клиентской аналитики и отслеживания конверсий.',
      en: 'An interactive quiz platform demonstrating A/B testing, client-side analytics and conversion tracking.',
    },
    implementation: {
      ru: 'Задача состояла в том, чтобы сравнивать варианты интерфейса на всём пути от старта викторины до результатов. Вариант должен сохраняться после перезагрузки и воспроизводиться по ссылке. Для этого выбор синхронизируется с URL и localStorage, а ключевые шаги фиксируются событиями аналитики.',
      en: 'The goal was to compare interface variants across the whole quiz flow, from starting a quiz to viewing results. The same variant had to survive a reload and be reproducible from a shared link, so assignment is synced with the URL and localStorage and key steps are tracked as analytics events.',
    },
    category: 'frontend',
    technologies: ['React', 'TypeScript', 'Vite'],
    image: 'projects/quizmaster.png',
    href: 'https://github.com/Alexto-IP/quizmaster',
    demoHref: 'https://alexto-ip.github.io/quizmaster/',
    featured: true,
  },
  {
    id: 'moon-courier-crisis',
    name: 'Moon Courier Crisis',
    description: { ru: 'Браузерный симулятор диспетчера лунной службы доставки.', en: 'A browser-based dispatch simulator for a lunar delivery service.' },
    implementation: {
      ru: 'Задача состояла в том, чтобы превратить отправку груза в решение с понятными последствиями. До старта рейса симулятор проверяет грузоподъёмность и запас заряда на путь туда и обратно. Во время доставки движок учитывает скорость в секторе, расход энергии и риск происшествий.',
      en: 'The goal was to make dispatching each rover a decision with clear consequences. Before departure, the simulation checks cargo capacity and battery for the round trip. During delivery, the engine accounts for sector speed, energy use and the risk of incidents.',
    },
    category: 'games',
    technologies: ['React', 'TypeScript', 'JavaScript', 'Vite'],
    image: 'projects/moon-courier.png',
    href: 'https://github.com/Alexto-IP/Moon-Courier-Crisis',
    demoHref: 'https://alexto-ip.github.io/Moon-Courier-Crisis/',
    featured: true,
  },
  {
    id: 'itmo-portfolio',
    name: 'ITMO Portfolio',
    description: { ru: 'Лендинг с учебными проектами магистратуры ИТМО.', en: 'A landing page for coursework projects from the ITMO master’s programme.' },
    category: 'frontend',
    technologies: ['JavaScript', 'React'],
    image: 'projects/itmo.jpg',
    demoHref: 'https://se.ifmo.ru/~s507218/',
  },
  {
    id: 'aspectus-web',
    name: 'Aspectus Web',
    description: {
      ru: 'Веб-интерфейс приложения, которое собирает синопсис отчёта о медицинском препарате по введённым данным. Проект кейс-чемпионата: разработал интерфейс и управлял командой разработки, распределял задачи и организовывал встречи.',
      en: 'Web interface for an app that builds a report synopsis for a medicinal product from user input. A case championship project: I built the interface and led the development team, assigning tasks and running meetings.',
    },
    category: 'frontend',
    technologies: ['React', 'JavaScript', 'REST API', 'MUI'],
    href: 'https://github.com/Alexto-IP/aspectus-web',
    status: 'backendOffline',
  },
  {
    id: 'todo-express',
    name: 'todo-express',
    description: {
      ru: 'Full-stack список задач на Express и PostgreSQL: REST API, авторизация по токену, Docker и интеграционные тесты.',
      en: 'Full-stack to-do app built with Express and PostgreSQL: REST API, token-based auth, Docker and integration tests.',
    },
    category: 'backend',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
    href: 'https://github.com/Alexto-IP/todo-express',
  },
  {
    id: 'recommendation-api',
    name: 'REST-api-with-rec',
    description: { ru: 'REST API с системой рекомендаций для пользователей на SQLite.', en: 'A REST API with a recommendation system backed by SQLite.' },
    category: 'backend',
    technologies: ['Python', 'REST API', 'SQLite'],
    href: 'https://github.com/Alexto-IP/REST-api-with-rec',
  },
  {
    id: 'pwa-research',
    name: 'PWA Performance & UX Research',
    description: {
      ru: 'Магистерское исследование производительности и UX прогрессивных веб-приложений при ограниченном сетевом соединении. Для исследования разработаны фронтенд на React и бэкенд на Node.js/Express.',
      en: 'Master’s research on Progressive Web App performance and UX under constrained network conditions, using a React frontend and a Node.js/Express backend built for the study.',
    },
    category: 'research',
    technologies: ['PWA', 'React', 'Node.js', 'Express.js'],
    status: 'launchingSoon',
  },
]
