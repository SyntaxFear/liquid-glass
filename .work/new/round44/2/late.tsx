import { startTransition, useDeferredValue, useEffect, useState } from 'react'
/** The parent's value, answered as window.mode says: now, raf, transition, deferred, late (80 ms), refuse. */
export function useLate<T>(initial: T, name = 'value') {
  const [v, set] = useState<T>(initial)
  const d = useDeferredValue(v)
  const w = window as any
  useEffect(() => { w[name] = v; w['set_' + name] = set })
  const put = (next: T) => {
    ;(w['told_' + name] ??= []).push(next)
    const m = w.mode
    if (m === 'raf') requestAnimationFrame(() => set(next))
    else if (m === 'transition') startTransition(() => set(next))
    else if (m === 'late') setTimeout(() => set(next), 80)
    else if (m === 'refuse') return
    else set(next)
  }
  return [w.mode === 'deferred' ? d : v, put] as const
}
