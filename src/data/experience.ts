import type { Lang } from './content'

export interface ExperienceEntry {
  id: string
  period: string
  company: string
  logo?: string
  role: string
  summary: string
  technologies: string[]
  caseStudy?: {
    title: string
    subtitle: string
    sections: { title: string; body: string | string[] }[]
  }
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
      caseStudy: {
        title: 'Унификация frontend-архитектуры двух продуктов',
        subtitle: 'React · MUI · дизайн-система · миграция',
        sections: [
          {
            title: 'Контекст.',
            body: 'Компания развивает два связанных продукта: веб-приложение для управления 3D-сканером стоп и интернет-магазин, который подбирает обувь по результатам измерений. Я сопровождал управляющее приложение на Vue.js, делал новые экраны и отвечал за стабильную работу с оборудованием.',
          },
          {
            title: 'Задача.',
            body: 'После обновления конструкции сканера дизайнер подготовил новые макеты, а в команду пришёл разработчик на React. Нужно было согласовать подход к интерфейсам двух продуктов и сократить дублирование компонентов и стилей.',
          },
          {
            title: 'Варианты.',
            body: [
              'Остаться на Vue.js. Минимум затрат на миграцию, но два стека и отдельные реализации компонентов.',
              'Перейти на React и общую библиотеку на MUI. Единый стек и переиспользуемые компоненты, но затраты на миграцию и повторное тестирование.',
            ],
          },
          {
            title: 'Решение.',
            body: 'Команда выбрала React и MUI. Я взял на себя полную переработку управляющего приложения по макетам Figma. Оно разрабатывалось параллельно с работающей версией на Vue: после закрытия минимальных требований React-приложение выпустили, а новый функционал добавлялся уже в нём.',
          },
          {
            title: 'Что оказалось сложным.',
            body: 'Не смена фреймворка, а интеграция с оборудованием. Самой трудной задачей стала настройка прокси-сервера на сканере, чтобы веб-приложение корректно работало с внешними серверами. Отдельно пришлось делать новую страницу настроек: новые сканеры получили больше функций, и такие параметры, как вспышка и громкость, стали настраиваться через веб-интерфейс.',
          },
          {
            title: 'Цена.',
            body: 'Пришлось заново реализовать существующие сценарии и перепроверить работу с оборудованием. Общую библиотеку закладывали для двух продуктов, но многие из множества созданных компонентов оказались специфичными для интерфейса сканера и в магазине не использовались.',
          },
          {
            title: 'Результат.',
            body: 'Время разработки новых экранов сократилось на 40%, приложение стабильно работает с 10+ одновременно подключёнными устройствами.',
          },
          {
            title: 'Вывод.',
            body: 'Главные трудности оказались на стыке интерфейса и оборудования, а не во фреймворке. А общую библиотеку стоит проектировать, заранее отделяя общие компоненты от специфичных для конкретного продукта.',
          },
        ],
      },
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
      caseStudy: {
        title: 'Unifying the frontend architecture of two products',
        subtitle: 'React · MUI · Design system · Migration',
        sections: [
          {
            title: 'Context.',
            body: 'The company develops two related products: a web application that controls a 3D foot scanner and an online store that selects footwear from the measurements. I maintained the Vue.js control application, built new screens, and was responsible for stable hardware interaction.',
          },
          {
            title: 'Problem.',
            body: 'After the scanner hardware was updated, a designer prepared new interface mockups, and a React developer joined the team. We needed a consistent approach to the interfaces of both products and less duplication of components and styles.',
          },
          {
            title: 'Options.',
            body: [
              'Stay on Vue.js. Minimal migration cost, but two stacks and separate component implementations.',
              'Move to React with a shared MUI-based library. One stack and reusable components, but migration and re-testing costs.',
            ],
          },
          {
            title: 'Decision.',
            body: 'The team chose React and MUI. I took over the full rebuild of the control application from the Figma mockups. It was developed in parallel with the running Vue version: once the minimum requirements were met, the React app was released, and new functionality was added there.',
          },
          {
            title: 'What turned out to be hard.',
            body: 'Not the framework change, but hardware integration. The hardest task was configuring a proxy server on the scanner so the web app could work correctly with external servers. A new settings page was also a challenge: newer scanners gained more features, and parameters such as flash and volume became configurable through the web interface.',
          },
          {
            title: 'Cost.',
            body: 'Existing flows had to be reimplemented and hardware interaction re-verified. The shared library was meant for both products, but many of the numerous components I built turned out to be specific to the scanner interface and weren’t used in the store.',
          },
          {
            title: 'Result.',
            body: 'Development time for new screens dropped by 40%, and the application runs reliably with 10+ devices connected at once.',
          },
          {
            title: 'Takeaway.',
            body: 'The biggest difficulties were at the boundary between the interface and the hardware, not in the framework. And a shared library is worth designing with a clear line between common components and product-specific ones from the start.',
          },
        ],
      },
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
