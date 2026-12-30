import { useState, type ComponentType } from 'react'
import { flushSync } from 'react-dom'
const all = import.meta.glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<{ default: ComponentType }>>
export function Any() {
  const [C, set] = useState<ComponentType | null>(null)
  ;(window as any).show = async (name: string | null) => { const m = name && (await all[`../../src/docs/demos/${name}.tsx`]()); flushSync(() => set(() => (m ? m.default : null))) }
  return <div id="stage" className="relative flex min-h-96 items-center justify-center overflow-clip bg-[linear-gradient(120deg,#5eead4,#fdba74_50%,#a78bfa)] p-10 dark:bg-[linear-gradient(120deg,#134e4a,#7c2d12_50%,#4c1d95)]">{C && <C />}</div>
}
