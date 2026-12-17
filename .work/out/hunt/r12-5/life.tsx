import { useState, useEffect, Component, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
const demos = import.meta.glob<{ default: React.ComponentType }>('../../src/docs/demos/*.tsx')
class Catch extends Component<{ children: ReactNode }> { state = { e: null as any }; static getDerivedStateFromError(e: any) { return { e } } render() { return this.state.e ? <p>threw {String(this.state.e)}</p> : this.props.children } }
export function life() {
  const [D, setD] = useState<{ C: React.ComponentType; id: string; n: number } | null>(null)
  useEffect(() => {
    const w = window as any; let n = 0
    w.load = async (id: string) => { w.C = (await demos[`../../src/docs/demos/${id}.tsx`]!()).default; w.id = id }
    w.mount = () => { flushSync(() => setD({ C: w.C, id: w.id, n: ++n })) ; w.refs?.push(...[...document.querySelectorAll('[data-stage] *')].slice(0, 400).map((e) => new WeakRef(e))) }
    w.unmount = () => flushSync(() => setD(null))
  }, [])
  return <div style={{ minHeight: 2000 }} className="p-4"><button id="out" onClick={() => { (window as any).outs = ((window as any).outs ?? 0) + 1 }}>outside</button>
    {D && <section key={D.n} data-stage={D.id} className="relative mx-auto flex min-h-[340px] max-w-[820px] flex-col items-center justify-center rounded-2xl bg-stage px-8 py-10"><Catch><D.C /></Catch></section>}</div>
}
