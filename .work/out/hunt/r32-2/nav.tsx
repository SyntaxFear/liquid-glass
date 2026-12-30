import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { K, room } from './kit'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Nav = () => {
  const [s, set] = useState<any>({ list: [] }); w.put = (n: any) => flushSync(() => set(n)); w.room = room
  return <><GlassNavbar className="sticky top-3 z-10"><GlassNavbarBrand>Tides</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a">One</GlassNavbarLink></GlassNavbarLinks></GlassNavbar><main id="main" className="flex flex-wrap gap-6 p-6" style={{ paddingBottom: 900 }}>{s.list.map((o: any, i: number) => <div key={i} data-cell={o.k} style={{ width: o.w ?? 420 }}>{K[o.k](o.p ?? {})}</div>)}</main></>
}
export const Tabs = () => {
  const [t, set] = useState('a'); const [k, setK] = useState('treemap'); const [f, setF] = useState(0); w.k = (x: string) => flushSync(() => { setK(x); set('a') })
  return <div className="p-4"><GlassTabs aria-label="T" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={t} onValueChange={set} /><div hidden={t !== 'b'} data-it="" className="mt-4 w-[420px]">{K[k]({})}</div></div>
}
export const Hold = () => {
  const [busy, setBusy] = useState(false); const [n, setN] = useState(0); const [gone, setGone] = useState(false)
  const wait = (ms: number, ok = true) => new Promise<void>((y, no) => setTimeout(() => (ok ? y() : no(new Error('x'))), ms))
  const same = { duration: 300, pendingLabel: 'Doing', successLabel: 'Done', errorLabel: 'Failed' }
  return <div className="grid w-80 gap-4 p-6">
    <GlassHoldButton data-t="busy" {...same} disabled={busy} onConfirm={async () => { setBusy(true); await wait(500); setBusy(false) }}>Hold busy</GlassHoldButton>
    <GlassHoldButton data-t="fail" {...same} disabled={busy} onConfirm={async () => { setBusy(true); try { await wait(500, false) } finally { setBusy(false) } }}>Hold fail</GlassHoldButton>
    <GlassHoldButton data-t="throw" {...same} onConfirm={() => { throw new Error('t') }}>Hold throw</GlassHoldButton>
    <GlassHoldButton data-t="again" {...same} resetAfter={500} onConfirm={() => setN((x) => x + 1)}>{`Hold ${n}`}</GlassHoldButton>
    {!gone && <GlassHoldButton data-t="gone" {...same} variant="soft" onConfirm={async () => { await wait(200); setGone(true) }}>Hold gone</GlassHoldButton>}
    <form onSubmit={(e) => { e.preventDefault(); w.sent = (w.sent ?? 0) + 1 }}><GlassHoldButton data-t="form" {...same} onConfirm={() => {}}>Hold form</GlassHoldButton></form>
  </div>
}
