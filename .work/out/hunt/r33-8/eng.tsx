import { useEffect, useState, type ComponentType } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
const all = import.meta.glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
/** Any demo of the docs, by name: window.demo('glass-x-basic' | null). */
export const Any = () => {
  const [C, set] = useState<{ C: ComponentType } | null>(null)
  const [, again] = useState(0)
  useEffect(() => { Object.assign(window, { names: Object.keys(all).map((k) => k.split('/').pop()!.slice(0, -4)), again: () => again((n) => n + 1), demo: async (name: string | null) => { if (!name) return set(null); const m = await all[`../../src/docs/demos/${name}.tsx`](); set({ C: (Object.values(m).find((x) => typeof x === 'function')) as ComponentType }) } }) }, [])
  return <main className="p-6"><button id="before">before</button><div style={{ minHeight: 500 }} className="grid place-items-center">{C && <C.C />}</div><button id="after">after</button></main>
}
/** 0, 1 or 40 pieces of glass, coming and going. */
export const Many = () => { const [n, set] = useState(0); useEffect(() => { Object.assign(window, { many: set }) }, []); return <main className="flex flex-wrap gap-3 p-6"><p>Page</p>{Array.from({ length: n }, (_, i) => <GlassButton key={i}>Button {i}</GlassButton>)}</main> }
