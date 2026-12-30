import { useEffect, useState, type ComponentType } from 'react'
const all = import.meta.glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
/** Two of the same demo, side by side. */
export const Twice = () => {
  const [C, set] = useState<{ C: ComponentType } | null>(null)
  useEffect(() => { Object.assign(window, { names: Object.keys(all).map((k) => k.split('/').pop()!.slice(0, -4)), demo: async (name: string | null) => { if (!name) return set(null); const m = await all[`../../src/docs/demos/${name}.tsx`](); set({ C: (Object.values(m).find((x) => typeof x === 'function')) as ComponentType }) } }) }, [])
  return <main className="grid grid-cols-2 gap-6 p-6"><div data-one="">{C && <C.C />}</div><div data-two="">{C && <C.C />}</div></main>
}
