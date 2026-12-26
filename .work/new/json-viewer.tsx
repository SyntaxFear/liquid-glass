import { useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const LONG = 'word '.repeat(100) + 'tail'
const TREE = { id: 1, user: { name: 'Ana', roles: ['admin', 'editor'], none: {} }, 'a/b~c': { '': 'x' }, list: [], long: LONG, last: true }

export const Basic = () => <GlassJsonViewer title="response.json" data={TREE} search="Search" onExpandedChange={log('opened')} />
export const Many = () => {
  const [data] = useState(() => Array.from({ length: 100000 }, (_, i) => ({ id: i, name: i === 5 ? 'Valparaíso' : `Row ${i}` })))
  return <GlassJsonViewer aria-label="Rows" data={data} defaultExpanded={0} search="Search" />
}
export const Empty = () => (
  <>
    <GlassJsonViewer aria-label="Object" data={{}} />
    <GlassJsonViewer aria-label="List" data={[]} />
    <GlassJsonViewer aria-label="Undefined" data={undefined} />
    <GlassJsonViewer aria-label="Text" data={'one "text"\nof two lines'} />
  </>
)
export const Long = () => (
  <GlassJsonViewer
    title="Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen.json"
    defaultExpanded={Infinity}
    data={{ Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch: { a: { b: { c: { d: { e: { f: { g: { h: { i: { j: { k: { l: 'https://example.com/a/very/long/address/that/does/not/end?here=1' } } } } } } } } } } } }, قائمة: 'مرحبا بكم في القائمة', x: 1 }}
  />
)
/** What JSON does not know. */
export const Odd = () => {
  const [data] = useState(() => {
    const own: any = { name: 'self', inner: {} }
    own.inner.back = own
    const twice = { same: 1 }
    return {
      date: new Date(0), bad: new Date(NaN), map: new Map<any, unknown>([['k', 1], [{ a: 1 }, 2]]), set: new Set(['a', 'b']), big: 10n, zero: -0, nan: NaN, gone: undefined, sign: Symbol('s'), run: function run() {}, match: /a+/g, error: new Error('no'), bytes: new Uint8Array([1, 2]),
      get broken() { throw new Error('closed') }, bare: Object.assign(Object.create(null), { x: 1 }), own, twice: [twice, twice], sparse: [1, , 3],
    }
  })
  return <GlassJsonViewer title="odd" data={data} defaultExpanded={Infinity} className="h-[60rem]" />
}
export const Data = () => {
  const [data, set] = useState<unknown>(null)
  const [open, setOpen] = useState<string[] | undefined>(undefined)
  Object.assign(w, { data: set, open: setOpen })
  return <GlassJsonViewer aria-label="Data" data={data} expanded={open} onExpandedChange={(v) => (log('opened')(v), open && !w.keep && setOpen(v))} />
}
export const Own = () => {
  const ref = useRef<HTMLDivElement>(null)
  w.ref = ref
  return <GlassJsonViewer ref={ref} id="mine" data-mine="1" title="x" copy={false} size="lg" className="h-64 w-80" data={TREE} countLabel={(n, kind) => `${kind}:${n}`} defaultExpanded={['/user']} />
}
export const OnCard = () => (
  <GlassCard className="w-96 rounded-[28px] p-5">
    <GlassJsonViewer variant="bare" aria-label="Bare" data={TREE} size="sm" />
  </GlassCard>
)
