import { useEffect, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import M1 from '@/docs/demos/glass-masked-input-basic'
import M2 from '@/docs/demos/glass-masked-input-form'
import M3 from '@/docs/demos/glass-masked-input-kinds'
import S1 from '@/docs/demos/glass-card-stack-basic'
import S2 from '@/docs/demos/glass-card-stack-photos'
import S3 from '@/docs/demos/glass-card-stack-review'
import U1 from '@/docs/demos/glass-funnel-chart-basic'
import U2 from '@/docs/demos/glass-funnel-chart-weeks'
import H1 from '@/docs/demos/glass-hold-button-basic'
import H2 from '@/docs/demos/glass-hold-button-panel'
import H3 from '@/docs/demos/glass-hold-button-tones'
const Clip = ({ children }: { children: ReactNode }) => <div className="flex w-full justify-center overflow-x-clip">{children}</div>
export const Demos = () => <div className="grid grid-cols-[minmax(0,1fr)] gap-6 justify-items-center">{[M1, M2, M3, S1, S2, S3, U1, U2, H1, H2, H3].map((D, i) => <Clip key={i}><D /></Clip>)}</div>
const w = () => window as any
const kept = <T,>(key: string, first: T): [T, (v: T | ((was: T) => T)) => void] => {
  const [v, set] = useState<T>(() => JSON.parse(localStorage.getItem(key) ?? 'null') ?? first)
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [v])
  return [v, set]
}
const Site = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto max-w-3xl pb-24">
    <header className="flex items-center justify-between py-3"><strong>{title}</strong><GlassButton size="sm">Account</GlassButton></header>
    <h1 className="py-4 text-2xl font-semibold">{title}</h1>{children}
    <p className="py-6">Our opening hours are nine to six, every day but Sunday. Write to us when something is missing.</p>
    <footer className="py-6 text-sm opacity-70">© 2026 Harbour Hall</footer>
  </div>
)
export const Plates = () => {
  const [plate, setPlate] = kept('plate', ''), [tel, setTel] = kept('tel', '')
  return <Site title="Parking"><form className="grid max-w-sm gap-4" onSubmit={(e) => { e.preventDefault(); w().got = Object.fromEntries(new FormData(e.currentTarget)) }}>
    <GlassField name="plate"><GlassFieldLabel>Number plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" value={plate} onValueChange={setPlate} /><GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError><GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError></GlassField>
    <GlassField name="tel"><GlassFieldLabel>Telephone</GlassFieldLabel><GlassMaskedInput mask="+\995 ### ## ## ##" value={tel} onValueChange={setTel} literals className="w-full" /></GlassField>
    <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMaskedInput mask="##:##" placeholder="hh:mm" className="w-full" /></GlassField>
    <GlassButton type="submit">Pay</GlassButton><p data-says="">{plate}|{tel}|{maskText('@@-###-@@', plate)}</p></form></Site>
}
const TIPS = ['Tie the boat at both ends', 'Look at the tide', 'Take water with you', 'Tell somebody where you go', 'Wear the vest'].map((title, id) => ({ id, title }))
export const Tips = () => {
  const [at, setAt] = kept('tip', 0), [read, setRead] = useState<number[]>([])
  return <Site title="Before you go"><GlassCardStack aria-label="Tips" className="mx-auto h-64 max-w-72" value={at} onValueChange={setAt}>
    {TIPS.map((t) => <article key={t.id} className="flex h-full flex-col gap-2"><h3 className="text-lg font-semibold">{t.title}</h3><p className="text-sm">It is said to everyone, and forgotten by most of them on the first warm day.</p><GlassInput aria-label={'Note ' + t.id} /><GlassSoftButton className="mt-auto" onClick={() => setRead((r) => [...r, t.id])}>{read.includes(t.id) ? 'Read' : 'Mark as read'}</GlassSoftButton></article>)}
  </GlassCardStack><p data-at="">{at} {read.join()}</p></Site>
}
export const Later = () => {
  const [cards, set] = useState<string[] | null>(null); useEffect(() => { const t = setTimeout(() => set(['a', 'b', 'c', 'd']), 300); return () => clearTimeout(t) }, [])
  return <Site title="Later"><GlassCardStack loop defaultValue={2} aria-label="Later" className="h-40 max-w-60">{(cards ?? []).map((c) => <p key={c}>Card {c}</p>)}</GlassCardStack></Site>
}
const F: any = { April: [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: '5180' }, { label: 'Began to pay', value: null }, { label: 'Booked', value: 1240, tone: 'orange' }], May: [{ label: 'Opened the page', value: 0 }, { label: 'Picked dates', value: 0 }, { label: 'Booked', value: 0 }], June: [{ label: 'Besuche der Internetseite insgesamt', value: 1240000 }, { label: 'Hinzugefügt', value: 1390000 }, { label: 'Gekauft', value: 3 }] }
export const Sales = () => { const [m, setM] = kept('m', 'April'); return <Site title="Sales"><GlassPanel className="p-5"><GlassTabs aria-label="Month" value={m} onValueChange={setM} options={Object.keys(F).map((v) => ({ value: v, label: v }))} /><GlassFunnelChart className="mt-4" aria-label="From a visit to a booking" data={F[m]} /></GlassPanel></Site> }
export const Projects = () => {
  const [all, setAll] = kept('all', ['Boats', 'Ropes', 'Sails'])
  return <Site title="Projects"><ul className="grid gap-2" data-all={all.join()}>{all.map((p) => <li key={p} className="flex justify-between gap-3"><span>{p}</span><GlassHoldButton size="sm" pendingLabel="Deleting" successLabel="Deleted" aria-label={'Hold to delete ' + p} onConfirm={async () => { await new Promise((r) => setTimeout(r, 300)); setAll((a) => a.filter((x) => x !== p)) }}>Hold to delete</GlassHoldButton></li>)}</ul>
    <GlassDialog><GlassDialogTrigger>Close the account</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Close the account?</GlassDialogTitle><p>All of it goes.</p><GlassHoldButton variant="soft" size="lg" className="mt-4 w-full" pendingLabel="Closing" errorLabel="Not closed" onConfirm={async () => { w().n = (w().n ?? 0) + 1; await new Promise((r) => setTimeout(r, 300)); if (w().n === 1) throw new Error('no'); setAll([]) }}>Hold to close it</GlassHoldButton></GlassDialogContent></GlassDialog></Site>
}
