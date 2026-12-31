import { startTransition, useDeferredValue, useState } from 'react'
export function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
