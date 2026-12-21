import type { Lang } from './content'
import { researchTitle } from './tonContribution'

type Category = 'frontend' | 'games' | 'research' | 'backend'

export const categoryLabels: Record<Lang, Record<Category | 'all', string>> = {
  ru: { all: 'Все', frontend: 'Frontend', games: 'Веб-игры', research: researchTitle.ru, backend: 'Backend' },
  en: { all: 'All', frontend: 'Frontend', games: 'Web Games', research: researchTitle.en, backend: 'Backend' },
}

export function moreProjects(lang: Lang, count: number) {
  if (lang === 'en') return `Show ${count} more project${count === 1 ? '' : 's'}`
  const form = new Intl.PluralRules('ru').select(count)
  const noun = form === 'one' ? 'проект' : form === 'few' ? 'проекта' : 'проектов'
  return `Показать ещё ${count} ${noun}`
}

export const detailLabels = {
  ru: { less: 'Свернуть', play: 'Воспроизвести', stop: 'Остановить', about: 'О проекте', approach: 'Инженерный подход', status: 'Статус проекта' },
  en: { less: 'Show less', play: 'Play', stop: 'Stop', about: 'About the project', approach: 'Engineering approach', status: 'Project status' },
}

interface ProjectDetails {
  type: string
  role: string
  extraTags: string[]
  about: string
  listTitle: string
  items: string[]
  approach: string
  statusNote?: string
}

export interface Project {
  id: string
  name: string
  description: Record<Lang, string>
  priority?: boolean
  details?: Record<Lang, ProjectDetails>
  category: Category
  technologies: string[]
  image?: string
  demoVideo?: string
  demoWebm?: string
  demoPreview?: string
  href?: string
  demoHref?: string
  featured?: boolean
  status?: 'launchingSoon' | 'backendOffline'
}

export const projects: Project[] = [
  {
    id: 'quizmaster',
    name: 'QuizMaster',
    details: {
      ru: {
        type: 'Личный проект',
        role: 'Frontend-разработчик',
        extraTags: ['A/B-тестирование', 'Яндекс.Метрика'],
        about: 'Интерактивное веб-приложение с викторинами, разработанное для изучения пользовательского поведения, клиентской аналитики и проведения A/B-экспериментов.',
        listTitle: 'Реализованная функциональность',
        items: [
          'Механизм прохождения викторины и отображения результатов.',
          'Альтернативные варианты пользовательского интерфейса для A/B-тестирования.',
          'Сохранение выбранного варианта интерфейса через localStorage.',
          'Синхронизация состояния эксперимента с URL.',
          'Отслеживание ключевых пользовательских действий и конверсий.',
          'Адаптивный пользовательский интерфейс.',
        ],
        approach: 'При разработке основной акцент был сделан на воспроизводимости экспериментов, сохранении пользовательского состояния и возможности сравнивать эффективность различных вариантов интерфейса.',
      },
      en: {
        type: 'Personal Project',
        role: 'Frontend Developer',
        extraTags: ['A/B Testing'],
        about: 'An interactive quiz application designed to explore user behavior, client-side analytics, and A/B testing.',
        listTitle: 'Key features',
        items: [
          'Quiz flow and results screen.',
          'Alternative interface variations for A/B experiments.',
          'Persistent experiment assignment using localStorage.',
          'URL-based experiment synchronization.',
          'User interaction and conversion tracking.',
          'Responsive user interface.',
        ],
        approach: 'The project focuses on experiment reproducibility, persistent user state, and the ability to compare the effectiveness of different interface variations.',
      },
    },
    description: {
      ru: 'Интерактивная викторина с A/B-тестированием интерфейсов, отслеживанием пользовательского поведения и аналитикой конверсий.',
      en: 'An interactive quiz application featuring A/B testing, user behavior tracking, and conversion analytics.',
    },
    category: 'frontend',
    technologies: ['React', 'TypeScript', 'Vite'],
    image: 'projects/quizmaster.png',
    demoVideo: 'projects/quizmaster.mp4',
    demoWebm: 'projects/quizmaster.webm',
    demoPreview: 'projects/quizmaster-preview.webp',
    href: 'https://github.com/Alexto-IP/quizmaster',
    demoHref: 'https://alexto-ip.github.io/quizmaster/',
    featured: true,
  },
  {
    id: 'moon-courier-crisis',
    name: 'Moon Courier Crisis',
    description: {
      ru: 'Браузерный симулятор диспетчера лунной службы доставки с управлением маршрутами, расходом энергии и случайными событиями.',
      en: 'A browser-based lunar delivery simulator featuring route management, energy consumption, and random events.',
    },
    details: {
      ru: {
        type: 'Браузерная игра',
        role: 'Разработка симулятора',
        extraTags: [],
        about: 'Игрок распределяет грузы между луноходами и планирует рейсы по секторам лунной карты.',
        listTitle: 'Планирование рейса',
        items: ['Выбор груза и маршрута.', 'Проверка грузоподъёмности и запаса энергии.', 'Учёт случайных событий в пути.'],
        approach: 'Задача состояла в том, чтобы превратить отправку груза в решение с понятными последствиями. До старта рейса симулятор проверяет грузоподъёмность и запас заряда на путь туда и обратно. Во время доставки движок учитывает скорость в секторе, расход энергии и риск происшествий.',
      },
      en: {
        type: 'Browser game',
        role: 'Simulation development',
        extraTags: [],
        about: 'Players assign cargo to rovers and plan deliveries across sectors of the lunar map.',
        listTitle: 'Planning a delivery',
        items: ['Choose cargo and a route.', 'Check payload capacity and energy reserves.', 'Account for random events along the way.'],
        approach: 'The goal was to make dispatching each rover a decision with clear consequences. Before departure, the simulation checks cargo capacity and battery for the round trip. During delivery, the engine accounts for sector speed, energy use and the risk of incidents.',
      },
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
    priority: true,
    name: 'Aspectus Web',
    details: {
      ru: {
        type: 'Командный проект · Кейс-чемпионат',
        role: 'Frontend-разработчик и тимлид',
        extraTags: ['Управление командой'],
        about: 'Веб-приложение, разработанное в рамках кейс-чемпионата для формирования синопсиса отчёта о медицинском препарате на основе введённых пользователем данных.',
        listTitle: 'Мой вклад',
        items: [
          'Разработка пользовательского интерфейса приложения.',
          'Реализация сценариев ввода и представления данных.',
          'Интеграция клиентской части с серверным API.',
          'Распределение задач между участниками команды разработки.',
          'Координация работы разработчиков и организация командных встреч.',
        ],
        approach: 'Основной задачей было организовать совместную разработку в ограниченные сроки и обеспечить согласованную работу клиентской и серверной частей приложения.',
        statusNote: 'Проект создан в рамках кейс-чемпионата. Серверная часть в настоящее время не развёрнута.',
      },
      en: {
        type: 'Team Project / Case Championship',
        role: 'Frontend Developer & Team Lead',
        extraTags: ['Team Leadership'],
        about: 'A web application developed during a case championship to generate a drug report synopsis based on user-provided data.',
        listTitle: 'My contribution',
        items: [
          'User interface development.',
          'Data input and presentation workflows.',
          'Frontend integration with the backend API.',
          'Task distribution among development team members.',
          'Development coordination and organization of team meetings.',
        ],
        approach: 'The main challenge was coordinating development within a limited timeframe while ensuring effective integration between the frontend and backend.',
        statusNote: 'Developed as part of a case championship. The backend is currently offline.',
      },
    },
    description: {
      ru: 'Веб-приложение для формирования синопсиса медицинского отчёта. В рамках кейс-чемпионата отвечал за frontend и руководство командой разработчиков.',
      en: 'A web application for generating medical report summaries. I led the development team and built the frontend during a case championship.',
    },
    category: 'frontend',
    technologies: ['React', 'JavaScript', 'REST API', 'MUI'],
    href: 'https://github.com/Alexto-IP/aspectus-web',
    status: 'backendOffline',
  },
  {
    id: 'todo-express',
    name: 'Task Manager',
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
    name: 'Product Recommendation API',
    description: { ru: 'REST API с системой рекомендаций для пользователей на SQLite.', en: 'A REST API with a recommendation system backed by SQLite.' },
    category: 'backend',
    technologies: ['Python', 'REST API', 'SQLite'],
    href: 'https://github.com/Alexto-IP/REST-api-with-rec',
  },
  {
    id: 'pwa-research',
    priority: true,
    name: 'PWA Performance & UX Research',
    description: {
      ru: 'Магистерское исследование производительности и пользовательского опыта прогрессивных веб-приложений в условиях ограниченного доступа к сети.',
      en: "A master's research project exploring the performance and user experience of Progressive Web Apps under limited network connectivity.",
    },
    category: 'research',
    technologies: ['PWA', 'React', 'Node.js', 'Express.js'],
    status: 'launchingSoon',
  },
]
