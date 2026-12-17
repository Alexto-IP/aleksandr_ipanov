import { useId, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

// Демонстрационные данные, не связаны с материалами работодателя
const foot = 'M26 74C30 56 54 50 76 54c20 4 24 22 18 42-5 17-20 30-18 52 2 16 10 30 4 46-5 14-18 20-29 16-14-5-17-20-18-38-1-30-13-70-7-98Z'
const toes = [
  [83, 29, 12, 17], [62, 29, 7.5, 11], [47, 34, 7, 10], [33, 42, 6.5, 9], [21, 53, 6, 8],
]

const copy = {
  ru: { title: 'Сканирование стопы', again: 'Сканировать снова', note: 'Упрощённая иллюстрация с выдуманными данными.', length: 'Длина', width: 'Ширина', size: 'Размер EU' },
  en: { title: 'Foot scan', again: 'Scan again', note: 'A simplified illustration with made-up data.', length: 'Length', width: 'Width', size: 'EU size' },
}

export default function ScanDemo() {
  const { lang } = useLanguage()
  const patternId = useId()
  const [run, setRun] = useState(0)
  const text = copy[lang]
  const rows = [[text.length, '265 mm'], [text.width, '98 mm'], [text.size, '42']]

  return (
    <div>
      <h3 className="mb-3 text-base font-semibold">{text.title}</h3>
      <div className="flex flex-wrap items-center gap-6">
        <svg key={run} viewBox="0 0 120 220" className="h-52 w-28 shrink-0 text-[#664EF2]" aria-hidden="true">
          <defs>
            <pattern id={patternId} width="7" height="7" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="currentColor" />
            </pattern>
          </defs>
          <path d={foot} fill={`url(#${patternId})`} stroke="currentColor" strokeWidth="1.5" className="scan-cloud" />
          {toes.map(([cx, cy, rx, ry]) => (
            <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${patternId})`} stroke="currentColor" strokeWidth="1.5" className="scan-cloud" />
          ))}
          <path d="M8 4h104" stroke="currentColor" strokeWidth="2" className="scan-line" />
        </svg>
        <div className="space-y-3">
          <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="button motion-reduce:hidden" onClick={() => setRun((previous) => previous + 1)}>{text.again}</button>
          <p className="text-xs text-muted">{text.note}</p>
        </div>
      </div>
    </div>
  )
}
