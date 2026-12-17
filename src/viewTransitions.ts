import { flushSync } from 'react-dom'

type Transition = { kind: 'projects' } | { kind: 'theme'; origin: DOMRect }

let activeTransition: ViewTransition | undefined
let themeFrame = 0

export function updateWithTransition(update: () => void, options: Transition) {
  const root = document.documentElement
  const commit = () => {
    if (options.kind === 'theme') root.classList.add('switching-theme')
    flushSync(update)
    if (options.kind === 'theme') {
      cancelAnimationFrame(themeFrame)
      themeFrame = requestAnimationFrame(() => {
        themeFrame = requestAnimationFrame(() => root.classList.remove('switching-theme'))
      })
    }
  }

  if (activeTransition) {
    activeTransition.skipTransition()
    void activeTransition.updateCallbackDone.then(commit, commit)
    return
  }

  if (typeof document.startViewTransition !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    commit()
    return
  }

  if (options.kind === 'theme') {
    const { left, top, width, height } = options.origin
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.style.setProperty('--theme-origin', `${x}px ${y}px`)
    root.style.setProperty('--theme-radius', `${radius}px`)
  }

  root.dataset.viewTransition = options.kind
  const transition = document.startViewTransition(commit)
  activeTransition = transition
  const clear = () => {
    delete root.dataset.viewTransition
    root.style.removeProperty('--theme-origin')
    root.style.removeProperty('--theme-radius')
    activeTransition = undefined
  }

  // Skipping a transition still applies its update and may reject its ready promise.
  void transition.ready.catch(() => {})
  void transition.finished.then(clear, clear)
}
