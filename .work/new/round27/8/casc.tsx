import { useState } from 'react'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const w = window as any
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const T: any = { '': [{ value: 'c', label: 'Clients', children: [] }, { value: 'd', label: 'Designs', children: [] }, { value: 'p', label: 'Plain' }], c: [{ value: 'f1', label: 'Acme', children: [] }, { value: 'f2', label: 'Globex', children: [] }], f1: [{ value: 'i1', label: 'Invoices' }, { value: 'i2', label: 'Letters' }], f2: [{ value: 'j1', label: 'Offers' }], d: [{ value: 'e1', label: 'Logos', children: [] }], e1: [] }
const load = (say = 'asked', ms = 120) => async (o: any, { signal }: any) => { w[say] = [...(w[say] ?? []), o.value]; await wait(ms); if (signal.aborted) { w.ab = [...(w.ab ?? []), o.value]; throw signal.reason } if (w.bad === o.value) { w.bad = null; throw new Error('no') } return T[o.value] }
const S = ({ first = ['c', 'f1', 'i1'], loader = load(), ...rest }: any) => {
  const [v, set] = useState<string[] | null>(first); w.set = set
  return <form><GlassField name="place"><GlassFieldLabel>Folder</GlassFieldLabel><GlassCascader options={T['']} value={v} onValueChange={(n, o) => { w.said = [...(w.said ?? []), [n, o.map((x) => x.label)]]; set(n) }} loadChildren={loader} {...rest} /></GlassField></form>
}
export const Kept = () => <S />
export const Any = () => <S anyLevel first={['c', 'f1']} />
export const AnyDeep = () => <S anyLevel search="Find" first={['c', 'f1', 'i1']} />
export const Search = () => <S search="Find" />
export const Gone = () => <S first={['c', 'zz', 'yy']} />
export const Off = () => <S disabled />
export const Two = () => <><S /><S first={['c', 'f2', 'j1']} loader={load('asked2')} /></>
export const Slow = () => <S loader={load('asked', 600)} />
export const Bad = () => { if (w.bad === undefined) w.bad = 'f1'; return <S /> }
/** It throws at once: no such folder, not signed in. */
export const Throws = () => <><p id="there">The page</p><S loader={() => { throw new Error('at once') }} /></>
/** From a cache: a list and no Promise. */
export const Cache = () => <><p id="there">The page</p><S loader={(o: any) => T[o.value]} /></>
/** The lists are the page's own: it puts them in and returns nothing. */
export const Own = () => {
  const [o, set] = useState<any[]>(T[''])
  return <S options={o} loader={async (one: any) => { w.asked = [...(w.asked ?? []), one.value]; await wait(80); const put = (l: any[]): any[] => l.map((x) => (x.value === one.value ? { ...x, children: T[one.value] } : x.children ? { ...x, children: put(x.children) } : x)); set((o) => put(o)) }} />
}
export const LateOptions = () => { const [o, set] = useState<any[]>([]); w.opts = () => set(T['']); return <S options={o} /> }
