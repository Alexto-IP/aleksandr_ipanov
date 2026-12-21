import { experience, type ExperienceEntry } from './experience'

export type Lang = 'ru' | 'en'

interface ContactLink {
  label: string
  value: string
  href: string
}

interface EducationEntry {
  year: string
  degree: string
  school: string
  faculty: string
  logo?: string
  logoAlt?: string
  href?: string
  hrefLabel?: string
}

interface CertificateEntry {
  name: string
  issuer: string
  date: string
  href: string
}

interface SkillGroup {
  title: string
  items: string[]
}

interface NavItem {
  label: string
  href: string
}

export interface ContentBundle {
  meta: { title: string; description: string }
  nav: NavItem[]
  profile: {
    name: string
    role: string
    status: string
    experienceYears: string
    avatarUrl: string
    summary: string
  }
  hero: {
    contactCta: string
    projectsCta: string
  }
  achievements: { value: string; label: string; jobId: string }[]
  sections: {
    experience: { title: string; demo: string }
    projects: { title: string }
    skills: { title: string }
    ai: { title: string; intro: string; steps: { title: string; text: string }[]; casesTitle: string; cases: { title: string; text: string }[] }
    education: { title: string; academic: string }
    certificates: { title: string }
    contact: { title: string; intro: string }
  }
  experience: ExperienceEntry[]
  education: EducationEntry[]
  certificates: CertificateEntry[]
  certificatesLabels: { view: string }
  skillGroups: SkillGroup[]
  contacts: ContactLink[]
  projectLabels: { repo: string; demo: string; filters: string; research: string; launchingSoon: string; backendOffline: string }
  actions: { cv: string; cvPending: string; details: string; close: string; stack: string; copy: string; copied: string; copyFailed: string; navigation: string; backToTop: string; workStages: string; caseStudy: string }
  themeLabels: { toLight: string; toDark: string }
  footer: { tagline: string }
}

const avatarUrl = `${import.meta.env.BASE_URL}avatar.jpg`

export const cvFilename = 'aleksandr-ipanov-cv.pdf'

const skillItems = [
  ['React', 'TypeScript', 'JavaScript', 'Vue.js', 'Redux Toolkit', 'MUI', 'React Hook Form', 'React Router', 'HTML5', 'CSS3'],
  ['Python', 'Flask', 'FastAPI', 'Node.js', 'Express.js', 'SQL', 'SQLite'],
  ['Git', 'GitLab', 'GitHub', 'Docker', 'Docker Compose', 'Nginx', 'Vite', 'Webpack', 'CI/CD', 'Linux', 'Figma'],
  ['React Testing Library', 'A/B Testing'],
]

const contacts: ContactLink[] = [
  { label: 'Email', value: 'alex.ipanov@icloud.com', href: 'mailto:alex.ipanov@icloud.com' },
  { label: 'Telegram', value: '@web_aleksandr', href: 'https://t.me/web_aleksandr' },
  { label: 'LinkedIn', value: 'linkedin.com/in/aleksandr-ipanov', href: 'https://www.linkedin.com/in/aleksandr-ipanov' },
  { label: 'GitHub', value: 'github.com/Alexto-IP', href: 'https://github.com/Alexto-IP' },
]

function certificatesFor(lang: Lang): CertificateEntry[] {
  return [
    {
      name: 'Claude Code in action',
      issuer: 'Anthropic',
      date: lang === 'ru' ? 'Октябрь 2026' : 'October 2026',
      href: 'https://academy.claude.com/verify/057aea460bc530f4aceb36c5980efd93',
    },
    {
      name: 'CS302: Software Engineering',
      issuer: 'Saylor University',
      date: lang === 'ru' ? 'Сентябрь 2026' : 'September 2026',
      href: 'https://learn.saylor.org/pluginfile.php/1/tool_certificate/issues/1790584383/0584225504AI.pdf',
    },
    {
      name: 'Elements of AI',
      issuer: lang === 'ru' ? 'Университет Хельсинки' : 'University of Helsinki',
      date: lang === 'ru' ? 'Сентябрь 2026' : 'September 2026',
      href: 'https://certificates.mooc.fi/validate/72ljl38irsa',
    },
    {
      name: 'Web Designing Basics',
      issuer: 'Simplilearn',
      date: lang === 'ru' ? 'Сентябрь 2026' : 'September 2026',
      href: 'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI1MjU3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA3NjY0MTdfMTExMjkxMTFfMTc5MDA2MTYyMDE5MS5wbmciLCJ1c2VybmFtZSI6IkFsZWtzYW5kciBJcGFub3YifQ%3D%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F8248%2FWeb-Designing-Basics%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1645746743818324425&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVD8kyjwqLqixyMUuyrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwA7M865QQAAAA%3D%3D',
    },
    {
      name: 'Progressive Web Apps (PWA)',
      issuer: 'Cursa',
      date: lang === 'ru' ? 'Октябрь 2025' : 'October 2025',
      href: 'https://cursacertificates.s3.amazonaws.com/cert_020882bb328061e293543347640e5c3d.png?time=1791216939',
    },
  ]
}

export const content: Record<Lang, ContentBundle> = {
  ru: {
    meta: {
      title: 'Александр Ипанов | Frontend и Full Stack',
      description: 'Портфолио Александра Ипанова, Frontend и Full Stack разработчика. Коммерческий опыт, проекты и контакты.',
    },
    nav: [
      { label: 'Опыт', href: '#experience' },
      { label: 'Проекты', href: '#projects' },
      { label: 'Навыки', href: '#skills' },
      { label: 'Образование', href: '#education' },
      { label: 'Контакты', href: '#contact' },
    ],
    profile: {
      name: 'Александр Ипанов',
      role: 'Frontend / Full Stack Developer',
      status: 'Магистрант ИТМО · Веб-разработка',
      experienceYears: '3+ года коммерческого опыта',
      avatarUrl,
      summary: 'Разрабатываю веб-интерфейсы для оборудования и внутренних сервисов. В Emitech отвечаю за приложение управления 3D-сканером стоп. В свободное время создаю браузерные игры и исследую PWA.',
    },
    hero: {
      contactCta: 'Связаться',
      projectsCta: 'Смотреть проекты',
    },
    achievements: [
      { jobId: 'emitech', value: '−40%', label: 'времени на разработку новых экранов' },
      { jobId: 'emitech', value: '10+', label: 'подключённых устройств' },
      { jobId: 'fnd', value: '156', label: 'активных пользователей охватила система рекомендаций' },
      { jobId: 'fnd', value: '+16%', label: 'к продажам после внедрения рекомендаций' },
    ],
    sections: {
      experience: { title: 'Опыт работы', demo: 'Демо' },
      projects: { title: 'Проекты' },
      skills: { title: 'Навыки' },
      ai: {
        title: 'Как я использую AI в разработке',
        intro: 'Агенты (Codex, Claude Code) ускоряют реализацию, а требования, границы и проверка остаются за мной. Успешная сборка ещё не значит, что функция работает.',
        steps: [
          { title: 'Контекст и ТЗ', text: 'Задаю требования, ограничения, архитектурный контекст и критерии приёмки. Чем чётче границы, тем надёжнее результат.' },
          { title: 'Делегирую', text: 'Сборка интерфейсов из готовых типизированных компонентов по ТЗ, рефакторинг, тесты, документация, разбор незнакомой кодовой базы.' },
          { title: 'Проверяю', text: 'Ревью изменений, типы, тесты и сборка, ручная проверка интерфейса, сверка с документацией. Слова агента «готово» результатом не считаю.' },
          { title: 'Оставляю себе', text: 'Решения, завязанные на специфику проекта: стиль кода, жёсткая логика, архитектура. Агент может нарушить их ради шаблонных решений.' },
        ],
        casesTitle: 'Примеры из практики',
        cases: [
          { title: 'Компоненты и ТЗ', text: 'Я заранее проектировал типизированные компоненты и правила их использования, а агент собирал из них интерфейсы по чёткому ТЗ. Получалось хорошо: единообразие проекта сохранялось.' },
          { title: 'Редизайн без потери функциональности', text: 'После редизайна сборка прошла, но половина информации пропала с экрана, и агент об этом не сообщил. Теперь он сначала составляет перечень всего, что пользователь видит и может сделать, а после сопоставляет каждый пункт с новым местом и отмечает убранное, а не выбрасывает молча.' },
        ],
      },
      education: { title: 'Образование и сертификаты', academic: 'Академическое образование' },
      certificates: { title: 'Лицензии и сертификаты' },
      contact: { title: 'Контакты', intro: 'Открыт к предложениям' },
    },
    experience: experience.ru,
    education: [
      {
        year: '2027 (в процессе)',
        degree: 'Магистр',
        school: 'Университет ИТМО, Санкт-Петербург',
        logo: 'logos/itmo-logo.png',
        logoAlt: 'Логотип Университета ИТМО',
        faculty: 'Факультет программной инженерии и компьютерной техники, Веб-разработка',
        href: 'https://se.ifmo.ru/~s507218/',
        hrefLabel: 'Учебные проекты',
      },
      {
        year: '2025',
        degree: 'Бакалавр',
        school: 'СПбГУПТД, Санкт-Петербург',
        logo: 'logos/sutd-logo.png',
        logoAlt: 'Логотип СПбГУПТД',
        faculty: 'Институт информационных технологий и автоматизации, Прикладная информатика',
      },
    ],
    certificates: certificatesFor('ru'),
    skillGroups: [
      { title: 'Frontend', items: skillItems[0] },
      { title: 'Backend и базы данных', items: skillItems[1] },
      { title: 'Инструменты и инфраструктура', items: skillItems[2] },
      { title: 'Тестирование и аналитика', items: [...skillItems[3], 'Яндекс.Метрика'] },
    ],
    contacts,
    projectLabels: { repo: 'GitHub', demo: 'Демо', filters: 'Категории проектов', research: 'Исследование', launchingSoon: 'Готовится к запуску', backendOffline: 'Бэкенд отключён' },
    actions: {
      cv: 'Скачать CV',
      cvPending: 'PDF появится позже',
      details: 'Подробнее',
      workStages: 'Этапы работы',
      caseStudy: 'Разбор кейса: миграция на React',
      close: 'Закрыть',
      stack: 'Технологии',
      copy: 'Скопировать email',
      copied: 'Email скопирован',
      copyFailed: 'Не удалось скопировать email',
      navigation: 'Основная навигация',
      backToTop: 'Наверх',
    },
    certificatesLabels: { view: 'Посмотреть сертификат' },
    themeLabels: { toLight: 'Включить светлую тему', toDark: 'Включить тёмную тему' },
    footer: { tagline: 'сделано на React + TypeScript + Tailwind' },
  },
  en: {
    meta: {
      title: 'Aleksandr Ipanov | Frontend & Full Stack Developer',
      description: 'Aleksandr Ipanov’s portfolio. Commercial experience, selected projects and contact information.',
    },
    nav: [
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Education', href: '#education' },
      { label: 'Contact', href: '#contact' },
    ],
    profile: {
      name: 'Aleksandr Ipanov',
      role: 'Frontend / Full Stack Developer',
      status: "Master's student at ITMO University · Web Development",
      experienceYears: '3+ years of commercial experience',
      avatarUrl,
      summary: "I build web interfaces for hardware and internal business tools. At Emitech, I'm responsible for a web application that controls a 3D foot scanner. In my spare time, I develop browser games and research Progressive Web Apps.",
    },
    hero: {
      contactCta: 'Get in touch',
      projectsCta: 'View projects',
    },
    achievements: [
      { jobId: 'emitech', value: '−40%', label: 'development time for new screens' },
      { jobId: 'emitech', value: '10+', label: 'connected devices supported' },
      { jobId: 'fnd', value: '156', label: 'active users reached by the recommendation system' },
      { jobId: 'fnd', value: '+16%', label: 'sales after launching recommendations' },
    ],
    sections: {
      experience: { title: 'Work Experience', demo: 'Demo' },
      projects: { title: 'Projects' },
      skills: { title: 'Skills' },
      ai: {
        title: 'How I Use AI in Development',
        intro: 'Agents (Codex, Claude Code) speed up implementation, while requirements, boundaries, and verification stay with me. A successful build doesn’t mean the feature works.',
        steps: [
          { title: 'Context and spec', text: 'I define requirements, constraints, architectural context, and acceptance criteria. The clearer the boundaries, the more reliable the result.' },
          { title: 'What I delegate', text: 'Assembling interfaces from ready-made typed components according to a spec, refactoring, tests, documentation, exploring an unfamiliar codebase.' },
          { title: 'How I verify', text: 'Code review, type checks, tests and builds, manual UI checks, comparison with the documentation. An agent saying “done” is not a result.' },
          { title: 'What I keep', text: 'Project-specific decisions: code style, strict business logic, architecture. An agent may break them in favor of generic solutions.' },
        ],
        casesTitle: 'Practical Examples',
        cases: [
          { title: 'Components and a spec', text: 'I designed typed components and rules for using them in advance, and the agent assembled interfaces from them following a clear spec. It worked well: the project stayed consistent.' },
          { title: 'Redesign without losing functionality', text: 'After a redesign the build passed, but half of the information was missing from the screen and the agent didn’t say so. Now it first lists everything a user can see and do, then maps each item to its new place and flags what was removed instead of silently dropping it.' },
        ],
      },
      education: { title: 'Education & Certifications', academic: 'Academic Education' },
      certificates: { title: 'Licenses & Certifications' },
      contact: { title: 'Contact', intro: 'Open to offers' },
    },
    experience: experience.en,
    education: [
      {
        year: '2027 (in progress)',
        degree: "Master's degree",
        school: 'ITMO University, Saint Petersburg',
        logo: 'logos/itmo-logo.png',
        logoAlt: 'ITMO University logo',
        faculty: 'Faculty of Software Engineering and Computer Systems, Web Development',
        href: 'https://se.ifmo.ru/~s507218/',
        hrefLabel: 'Coursework projects',
      },
      {
        year: '2025',
        degree: "Bachelor's degree",
        school: 'SPbSUITD, Saint Petersburg',
        logo: 'logos/sutd-logo.png',
        logoAlt: 'SPbSUITD logo',
        faculty: 'Institute of Information Technologies and Automation, Applied Informatics',
      },
    ],
    certificates: certificatesFor('en'),
    skillGroups: [
      { title: 'Frontend', items: skillItems[0] },
      { title: 'Backend & Databases', items: skillItems[1] },
      { title: 'Tools & Infrastructure', items: skillItems[2] },
      { title: 'Testing & Analytics', items: skillItems[3] },
    ],
    contacts,
    projectLabels: { repo: 'GitHub', demo: 'Live demo', filters: 'Project categories', research: 'Research', launchingSoon: 'Launching soon', backendOffline: 'Backend offline' },
    actions: {
      cv: 'Download CV',
      cvPending: 'PDF coming soon',
      details: 'View details',
      workStages: 'Project stages',
      caseStudy: 'Case study: migrating to React',
      close: 'Close',
      stack: 'Technologies',
      copy: 'Copy email',
      copied: 'Email copied',
      copyFailed: 'Could not copy email',
      navigation: 'Main navigation',
      backToTop: 'Back to top',
    },
    certificatesLabels: { view: 'View certificate' },
    themeLabels: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
    footer: { tagline: 'built with React + TypeScript + Tailwind' },
  },
}
