import type { Lang } from './content'

export interface ExperienceEntry {
  id: string
  period: string
  company: string
  logo?: string
  role: string
  summary: string
  technologies: string[]
  details: { framework?: 'react' | 'vue'; title?: string; items: string[] }[]
}

const emitech = {
  id: 'emitech',
  logo: 'logos/emitech.png',
  technologies: ['React', 'TypeScript', 'JavaScript', 'Vue.js', 'Redux Toolkit', 'MUI', 'React Hook Form', 'React Router', 'Vite', 'REST API', 'React Testing Library', 'Nginx', 'Figma', 'GitLab', 'CI/CD'],
}
const aventra = {
  id: 'aventra',
  company: 'Aventra',
  technologies: ['Python', 'FastAPI', 'JavaScript', 'HTML5', 'CSS3', 'Jinja', 'REST API', 'Docker', 'Git', 'GitLab'],
}
const fnd = {
  id: 'fnd',
  company: 'FND',
  logo: 'logos/fnd.png',
  technologies: ['Python', 'FastAPI', 'SQLite', 'SQL', 'REST API', 'React', 'JavaScript', 'Machine Learning'],
}

export const experience: Record<Lang, ExperienceEntry[]> = {
  ru: [
    {
      ...emitech,
      company: 'ООО «Эмитех»',
      role: 'Frontend-разработчик',
      period: 'Август 2024 — настоящее время',
      summary: 'Разработка веб-приложения для сканирования стоп и подбора обуви с управлением оборудованием в реальном времени и визуализацией измерений.',
      details: [
        {
          framework: 'vue',
          title: 'Поддержка и развитие приложения на Vue.js',
          items: [
            'Поддерживал и расширял существующее приложение на Vue.js.',
            'Разрабатывал новые экраны и пользовательские функции.',
            'Интегрировал приложение со сканирующим оборудованием.',
            'Настроил Nginx для автономной работы приложения и взаимодействия с бэкендом.',
          ],
        },
        {
          framework: 'react',
          title: 'Разработка нового приложения на React',
          items: [
            'Самостоятельно переписал приложение на React и TypeScript и спроектировал масштабируемую архитектуру фронтенда.',
            'Реализовал обновлённый интерфейс по макетам из Figma.',
            'Создал библиотеку переиспользуемых компонентов на MUI, сократив время разработки новых экранов на 40%.',
            'Подключил несколько бэкенд-сервисов через REST API и настроил маршрутизацию API в Nginx.',
            'Реализовал управление состоянием и кеширование данных на Redux Toolkit.',
            'Обеспечил взаимодействие с оборудованием в реальном времени на 10+ подключённых устройствах.',
            'Разработал сценарии авторизации, проведения и просмотра истории измерений, визуализации результатов и настройки оборудования.',
            'Написал тесты компонентов и пользовательских сценариев с React Testing Library.',
            'Настроил автоматическую проверку сборки фронтенда в GitLab CI.',
          ],
        },
      ],
    },
    {
      ...aventra,
      role: 'Full Stack-разработчик',
      period: 'Ноябрь 2023 — август 2024',
      summary: 'Разработка и поддержка внутренней веб-платформы для управления бизнес-процессами, заказами, клиентами, платежами и коллекциями товаров.',
      details: [{ items: [
        'Разрабатывал и поддерживал фронтенд и бэкенд на Python, FastAPI, JavaScript и Jinja.',
        'Реализовал административные интерфейсы для управления заказами, клиентами, коллекциями товаров и платежами.',
        'Проектировал и расширял эндпоинты REST API.',
        'Реализовал экспорт клиентских данных и результатов измерений в XLSX и DOCX.',
        'Участвовал в анализе требований, проектировании функций и поддержке приложения в продакшне.',
      ] }],
    },
    {
      ...fnd,
      role: 'Full Stack-разработчик',
      period: 'Июнь 2023 — ноябрь 2023',
      summary: 'Разработка интернет-магазина с персональными рекомендациями товаров и адаптивным лендингом.',
      details: [{ items: [
        'Разработал бэкенд интернет-магазина с нуля на Python и FastAPI.',
        'Создал адаптивный лендинг на React и JavaScript.',
        'Спроектировал и реализовал REST API для пользовательских и административных функций.',
        'Спроектировал реляционную базу данных на SQLite и реализовал CRUD для товаров, заказов и пользователей.',
        'Разработал серверную бизнес-логику.',
        'Интегрировал систему персональных рекомендаций товаров на основе машинного обучения.',
      ] }],
    },
  ],
  en: [
    {
      ...emitech,
      company: 'Emitech LLC',
      role: 'Frontend Developer',
      period: 'August 2024 – Present',
      summary: 'Development of a web application for controlling a foot scanning and footwear fitting system, including real-time equipment interaction and measurement visualization.',
      details: [
        {
          framework: 'vue',
          title: 'Vue.js application maintenance and development',
          items: [
            'Maintained and extended the existing Vue.js application.',
            'Developed new screens and user-facing features.',
            'Integrated the application with scanning equipment.',
            'Configured Nginx for standalone application operation and backend communication.',
          ],
        },
        {
          framework: 'react',
          title: 'React application redevelopment',
          items: [
            'Independently rebuilt the existing application using React and TypeScript and designed a scalable frontend architecture.',
            'Implemented the redesigned interface based on Figma designs.',
            'Created a reusable UI component library using MUI, reducing development time for new screens by 40%.',
            'Integrated multiple backend services through REST APIs and configured API routing through Nginx.',
            'Implemented state management and data caching using Redux Toolkit.',
            'Supported real-time equipment interaction across 10+ devices.',
            'Developed authentication, measurement, measurement history, results visualization and equipment settings workflows.',
            'Developed component and user interaction tests using React Testing Library.',
            'Configured a GitLab CI pipeline for automated frontend build validation.',
          ],
        },
      ],
    },
    {
      ...aventra,
      role: 'Full Stack Developer',
      period: 'November 2023 – August 2024',
      summary: 'Development and maintenance of an internal web platform for managing business processes, orders, customers, payments and product collections.',
      details: [{ items: [
        'Developed and maintained frontend and backend functionality using Python, FastAPI, JavaScript and Jinja.',
        'Implemented administrative interfaces for managing orders, customers, product collections and payments.',
        'Designed and extended REST API endpoints.',
        'Implemented customer data and measurement results export to XLSX and DOCX.',
        'Participated in requirements analysis, feature design and production application maintenance.',
      ] }],
    },
    {
      ...fnd,
      role: 'Full Stack Developer',
      period: 'June 2023 – November 2023',
      summary: 'Development of an e-commerce application with personalized product recommendations and a responsive landing page.',
      details: [{ items: [
        'Developed the backend of an online store from scratch using Python and FastAPI.',
        'Developed a responsive landing page using React and JavaScript.',
        'Designed and implemented REST APIs for customer and administrative functionality.',
        'Designed a relational SQLite database and implemented CRUD operations for products, orders and users.',
        'Developed server-side business logic.',
        'Integrated a machine learning recommendation system for personalized product suggestions.',
      ] }],
    },
  ],
}
