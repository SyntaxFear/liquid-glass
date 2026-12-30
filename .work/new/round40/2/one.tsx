import { useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = () => window as any
export function Head() {
  const [n, set] = useState(20); w().rows = set
  return <main className="px-4"><GlassPageHeader title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => (w().n = (w().n ?? 0) + 1)}>Book</GlassSoftButton>}><button>Chip</button></GlassPageHeader>{Array.from({ length: n }, (_, i) => <p key={i} className="h-20">Row {i}</p>)}</main>
}
export function Coupons() {
  const [log, set] = useState<string[]>([]); w().log = log
  const say = (s: string) => set((l) => [...l, s])
  const today = new Date(), day = (d: number) => { const x = new Date(today); x.setDate(x.getDate() + d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}` }
  return <div className="flex max-w-md flex-col gap-4 p-4">
    <div id="last"><GlassCoupon offer="20% off" title="Last day today" code="A" expires={day(0)} onApply={(c) => { say(c); return new Promise((r) => setTimeout(() => r(true), 500)) }} onAppliedChange={(a) => say('applied ' + a)} /></div>
    <div id="gone"><GlassCoupon offer="20% off" title="Yesterday" code="B" expires={day(-1)} onApply={say} /></div>
    <div id="no"><GlassCoupon offer="5%" title="Refused" code="C" onApply={() => new Promise((r) => setTimeout(() => r(false), 300))} onAppliedChange={() => say('wrong')} /></div>
    <div id="bare"><GlassCoupon offer="Free delivery" title="Over $50" /></div>
  </div>
}
export function Work() {
  const [list, set] = useState([{ value: 'a', name: 'Acme' }, { value: 'b', name: 'Beta' }, { value: 'c', name: 'Cairn' }]); w().list = set
  return <div className="p-10"><GlassWorkspaceSwitcher workspaces={list} onValueChange={(v) => { (w().ch ??= []).push(v); return w().slow ? new Promise((r, no) => setTimeout(w().fail ? () => no(new Error('no')) : r, 400)).catch((e) => { throw e }) : undefined }} onAdd={() => (w().added = 1)} /></div>
}
export function Many() { return <div className="p-10"><GlassWorkspaceSwitcher defaultValue="w59" workspaces={Array.from({ length: 60 }, (_, i) => ({ value: 'w' + i, name: 'Team ' + i, detail: i + ' members' }))} /></div> }
