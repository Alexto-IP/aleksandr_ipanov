import { useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { trainSvd, type Matrix } from '../lib/svd'

// Условные данные: просмотр = 1, добавление в корзину = 3, покупка = 5
const data: Matrix = [
  [5, 5, null, 1, null, 3],
  [5, null, 3, null, 1, 1],
  [null, 3, 5, 1, null, 5],
  [1, 1, null, 5, 5, 3],
  [5, 5, null, 3, null, 1],
  [1, null, 3, 5, null, 5],
]

const copy = {
  ru: {
    title: 'Демо: рекомендации через SVD',
    items: ['Кроссовки', 'Носки', 'Рюкзак', 'Бутылка', 'Куртка', 'Шапка'],
    user: 'Пользователь',
    legend: 'Вес взаимодействия: просмотр карточки — 1, добавление в корзину — 3, покупка — 5.',
    predict: 'Предсказать пропуски',
    reset: 'Сбросить',
    result: 'Рекомендуем',
    none: 'сильных рекомендаций нет (прогноз ниже 3)',
    pick: 'Нажмите на пользователя, чтобы увидеть его рекомендации.',
    note: 'Упрощённая иллюстрация на выдуманных данных: факторизация матрицы с градиентным спуском, как в SVD из Surprise (прогноз = μ + bᵤ + bᵢ + qᵢ·pᵤ). Считается прямо в браузере.',
  },
  en: {
    title: 'Demo: SVD recommendations',
    items: ['Sneakers', 'Socks', 'Backpack', 'Bottle', 'Jacket', 'Beanie'],
    user: 'User',
    legend: 'Interaction weight: card view — 1, add to cart — 3, purchase — 5.',
    predict: 'Predict missing values',
    reset: 'Reset',
    result: 'Recommended',
    none: 'no strong recommendations (predicted below 3)',
    pick: 'Select a user to see their recommendations.',
    note: 'A simplified illustration on made-up data: matrix factorization trained with gradient descent, like SVD in Surprise (prediction = μ + bᵤ + bᵢ + qᵢ·pᵤ). Computed in your browser.',
  },
}

export default function RecoDemo() {
  const { lang } = useLanguage()
  const text = copy[lang]
  const predictions = useMemo(() => trainSvd(data), [])
  const [predicted, setPredicted] = useState(false)
  const [user, setUser] = useState(0)

  const recommended = data[user]
    .map((value, item) => ({ item, score: predictions[user][item], known: value !== null }))
    .filter((entry) => !entry.known)
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score >= 3)
    .slice(0, 2)
  const top = new Set(recommended.map((entry) => entry.item))

  return (
    <div>
      <h3 className="mb-3 text-base font-semibold">{text.title}</h3>
      <p className="mb-2 text-xs text-muted">{text.legend}</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-center text-xs tabular-nums">
          <thead>
            <tr>
              <th className="p-1" />
              {text.items.map((item) => <th key={item} scope="col" className="p-1 font-medium text-muted">{item}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.map((row, u) => (
              <tr key={u}>
                <th scope="row" className="p-1 text-left font-normal">
                  <button type="button" className="button filter-button !px-2 !py-1 text-xs" aria-pressed={user === u} onClick={() => setUser(u)}>
                    {text.user} {u + 1}
                  </button>
                </th>
                {row.map((value, i) => {
                  const show = value !== null ? String(value) : predicted ? predictions[u][i].toFixed(1) : '·'
                  const highlight = predicted && u === user && top.has(i)
                  return (
                    <td key={i} className={`border border-line p-1.5 ${value === null ? 'text-muted' : 'font-semibold'} ${value === null && predicted ? 'text-accent' : ''} ${highlight ? 'bg-solid/20 font-semibold' : ''}`}>
                      {show}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className="button" onClick={() => setPredicted(!predicted)}>{predicted ? text.reset : text.predict}</button>
        <p className="text-sm" aria-live="polite">
          {predicted
            ? <><span className="text-muted">{text.user} {user + 1} — {recommended.length ? text.result : ''}{recommended.length ? ': ' : ''}</span><strong>{recommended.length ? recommended.map((entry) => text.items[entry.item]).join(', ') : text.none}</strong></>
            : <span className="text-muted">{text.pick}</span>}
        </p>
      </div>
      <p className="mt-2 text-xs text-muted">{text.note}</p>
    </div>
  )
}
