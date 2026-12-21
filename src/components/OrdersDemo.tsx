import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

const copy = {
  ru: {
    title: 'Управление заказами',
    order: 'Заказ',
    client: 'Клиент',
    new: 'Новый',
    pay: 'Оплатить',
    paid: 'Оплачен',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    returned: 'Возвращён',
    deliveredCount: 'Доставлено',
    returnedCount: 'Возвращено',
    ship: 'Отправить',
    deliver: 'Доставлен',
    return: 'Возврат',
    reset: 'Сбросить демо',
    hint: 'Все данные вымышлены.',
  },
  en: {
    title: 'Order management',
    order: 'Order',
    client: 'Customer',
    new: 'New',
    pay: 'Mark paid',
    paid: 'Paid',
    shipped: 'Shipped',
    deliveredCount: 'Delivered',
    returnedCount: 'Returned',
    delivered: 'Delivered',
    returned: 'Returned',
    ship: 'Ship',
    deliver: 'Mark delivered',
    return: 'Return',
    reset: 'Reset demo',
    hint: 'All data is fictional.',
  },
}

const badgeStyles = {
  delivered: 'bg-emerald-500/20 text-emerald-800 [.dark_&]:text-emerald-300 border-emerald-500/40',
  returned: 'bg-solid/10 text-accent border-accent/30',
  new: 'bg-panel text-ink border-line',
  shipped: 'bg-sky-500/10 text-sky-800 [.dark_&]:text-sky-300 border-sky-500/30',
  paid: 'bg-emerald-500/10 text-emerald-800 [.dark_&]:text-emerald-300 border-emerald-500/30',
}

type Status = keyof typeof badgeStyles
type Order = { id: number; client: number; total: number; status: Status; replaceAt?: number }
const sampleOrders: Order[] = [
  { id: 104, client: 1, total: 42.90, status: 'new' },
  { id: 103, client: 2, total: 76.50, status: 'new' },
  { id: 102, client: 3, total: 31.90, status: 'paid' },
  { id: 101, client: 4, total: 54.80, status: 'shipped' },
]
const initialState = { orders: sampleOrders, delivered: 0, returned: 0 }

export default function OrdersDemo() {
  const { lang } = useLanguage()
  const [{ orders, delivered, returned }, setState] = useState(initialState)
  const list = useRef<HTMLUListElement>(null)
  const previous = useRef(orders)
  const text = copy[lang]
  const currency = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' })

  const pending = orders.filter((order) => order.replaceAt !== undefined)
    .sort((a, b) => a.replaceAt! - b.replaceAt!)[0]

  useEffect(() => {
    if (!pending?.replaceAt) return
    const timer = window.setTimeout(() => {
      const total = (1500 + Math.floor(Math.random() * 8500)) / 100
      setState((state) => {
        if (!state.orders.includes(pending)) return state
        const id = state.orders[0].id + 1
        const next: Order = { id, client: sampleOrders.length + id - sampleOrders[0].id, total, status: 'new' }
        return { ...state, orders: [next, ...state.orders.filter((item) => item !== pending)] }
      })
    }, Math.max(0, pending.replaceAt - Date.now()))
    return () => window.clearTimeout(timer)
  }, [pending])

  useLayoutEffect(() => {
    const before = previous.current
    previous.current = orders
    if (!list.current || orders[0].id <= before[0].id) return
    const rows = Array.from(list.current.children)
    if (document.activeElement === list.current) {
      rows[0].querySelector('button')?.focus({ preventScroll: true })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Only rows above the completed order move down.
    const distance = rows[0].getBoundingClientRect().height + 1
    rows.forEach((row, index) => {
      if (orders[index].id === before[index].id) return
      row.animate([
        { transform: `translateY(-${distance}px)`, opacity: index ? 1 : 0 },
        { transform: 'translateY(0)', opacity: 1 },
      ], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' })
    })
  }, [orders])

  function advance(order: Order, outcome: 'delivered' | 'returned' = 'delivered') {
    if (order.replaceAt) return
    const finished = order.status === 'shipped'
    const status: Status = finished ? outcome : order.status === 'new' ? 'paid' : 'shipped'
    const replaceAt = finished ? Date.now() + 1000 : undefined
    if (finished) list.current?.focus({ preventScroll: true })
    setState((state) => ({
      ...state,
      [outcome]: state[outcome] + (finished ? 1 : 0),
      orders: state.orders.map((item) => item.id === order.id ? { ...item, status, replaceAt } : item),
    }))
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">{text.title}</h3>
        <span className="text-sm font-medium tabular-nums text-accent" aria-live="polite">
          {text.deliveredCount}: {delivered} · {text.returnedCount}: {returned}
        </span>
      </div>
      <p className="mb-4 mt-2 text-sm text-muted">{text.hint}</p>
      <ul ref={list} role="list" tabIndex={-1} aria-label={text.title} className="overflow-hidden divide-y divide-line rounded-lg border border-line bg-bg">
        {orders.map((order) => (
          <li key={order.id} className="grid items-center gap-2 p-3 sm:grid-cols-[1fr_1.7fr] sm:gap-4">
            <div className="flex items-center justify-between gap-2 text-sm">
              <div>
                <p className="font-medium">{text.client} {order.client}</p>
                <p className="text-xs text-muted">{text.order} #{order.id}</p>
              </div>
              <span className="whitespace-nowrap tabular-nums">{currency.format(order.total)}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span role="status" className={`rounded-full border px-2 py-1 text-xs font-medium ${badgeStyles[order.status]}`}>
                {text[order.status]}
              </span>
              <div role="group" aria-label={`${text.order} #${order.id}`} className={`flex flex-wrap gap-2 ${order.replaceAt ? 'invisible' : ''}`}>
                <button
                  type="button"
                  className="button"
                  onClick={() => advance(order)}
                >
                  {order.status === 'new' ? text.pay : order.status === 'paid' ? text.ship : text.deliver}
                </button>
                {(order.status === 'shipped' || order.replaceAt !== undefined) && (
                  <button type="button" className="button" onClick={() => advance(order, 'returned')}>{text.return}</button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="text-link mt-3 text-sm text-muted" onClick={() => setState(initialState)}>
        {text.reset}
      </button>
    </div>
  )
}
