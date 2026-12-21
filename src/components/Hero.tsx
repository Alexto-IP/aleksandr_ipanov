import { useLanguage } from '../i18n/LanguageContext'
import { cvFilename } from '../data/content'

const cvFiles = import.meta.glob<string>('../assets/cv/*.pdf', { eager: true, query: '?url', import: 'default' })
const cvUrl = cvFiles[`../assets/cv/${cvFilename}`]

export default function Hero() {
  const { t } = useLanguage()
  const { profile, hero } = t

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-10 pt-7 sm:px-8 md:py-12 lg:py-[4.25rem]">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-3 sm:gap-x-6 md:gap-x-10">
        <div className="contents md:block">
          <h1 className="self-center text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-7xl">{profile.name}</h1>
          <p className="col-span-2 text-balance text-xl font-medium leading-snug text-accent md:mt-2 lg:text-2xl">{profile.role}</p>
        </div>
        <div className="portrait relative col-start-2 row-start-1 h-20 w-20 self-center md:row-span-2 md:h-52 md:w-52 lg:h-64 lg:w-64">
          <img
            src={profile.avatarUrl}
            alt=""
            width={256}
            height={256}
            fetchPriority="high"
            className="h-full w-full rounded-full object-cover md:rounded-sm"
          />
          {['left-0 top-0', 'right-0 top-0 rotate-90', 'bottom-0 right-0 rotate-180', 'bottom-0 left-0 -rotate-90'].map((corner) => (
            <span key={corner} aria-hidden="true" className={`portrait-corner ${corner}`} />
          ))}
        </div>
        <div className="col-span-2 min-w-0 md:col-span-1">
          <p className="text-sm font-semibold text-ink">{profile.experienceYears}</p>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">{profile.summary}</p>
          <p className="mt-2 text-sm text-muted">{profile.status}</p>

          <div className="mt-6 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            {cvUrl ? (
              <a className="button button-primary" href={cvUrl} download={cvFilename}>
                {t.actions.cv} <span aria-hidden="true">↓</span>
              </a>
            ) : (
              <span className="button button-primary" aria-disabled="true" role="link">
                {t.actions.cv} <span className="text-xs font-normal">{t.actions.cvPending}</span>
              </span>
            )}
            <div className="flex flex-wrap gap-2.5">
              <a href="#projects" className="button">{hero.projectsCta}</a>
              <a href="#contact" className="button">{hero.contactCta}</a>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" role="list">
            {t.contacts.filter((contact) => !contact.href.startsWith('mailto:')).map((contact) => (
              <li key={contact.label}>
                <a href={contact.href} target="_blank" rel="noreferrer" className="text-link underline">
                  {contact.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  )
}
