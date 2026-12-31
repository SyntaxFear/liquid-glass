import { useRef, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A1 from '@/docs/demos/glass-app-switcher-basic'
import A2 from '@/docs/demos/glass-app-switcher-navbar'
import B1 from '@/docs/demos/glass-result-page-basic'
import B2 from '@/docs/demos/glass-result-page-panel'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const useP = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); return p }
const Dot = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" /></svg>
const apps = [{ value: 'mail', label: 'Mail', icon: <Dot />, color: '#1e6ef4', href: '#mail' }, { value: 'docs', label: 'Docs', icon: <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath fill='orange' d='M0 0h9v9H0z'/%3E%3C/svg%3E" alt="" />, href: '#docs' }, { value: 'gone', label: 'Not yet', disabled: true, href: '#gone' }, { value: 'long', label: 'Relationship management for everybody' }, { value: 'out', label: 'Status', href: 'about:blank', target: '_blank' }]
export const Demos = () => <main className="flex flex-col items-center gap-10 p-4"><A1 /><A2 /></main>
export const Demos2 = () => <main className="flex flex-col items-center gap-10 p-4"><B1 /><B2 /></main>
export const App = () => { const p = useP(); const ref = useRef<HTMLButtonElement>(null); W.ref = ref; return <main className="p-4"><button id="out">out</button><GlassAppSwitcher key={p.k} id="k" ref={ref} defaultValue="mail" apps={apps} onValueChange={(v) => log(v)} onOpenChange={(o) => log('open', o)} {...p} /></main> }
export const Res = () => { const p = useP(); const ref = useRef<HTMLElement>(null); W.ref = ref; return <main className="p-4"><GlassResultPage key={p.k} id="k" ref={ref} kind="pending" title="Waiting for your bank" details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>12</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => { log('q'); W.set({ kind: 'done', title: 'Paid', actions: null }) }}>Check again</GlassResultPageAction></>} {...p}>The tickets are on their way to your mail.</GlassResultPage></main> }
export const Pics = () => <main className="grid gap-4 p-4 sm:grid-cols-2">
  <GlassResultPage kind="warning" title="Booked, but one seat is still open" actions={<><GlassResultPageAction>Choose</GlassResultPageAction><GlassResultPageAction variant="quiet">Later</GlassResultPageAction></>}>We hold it for ten minutes.</GlassResultPage>
  <GlassResultPage kind="done" icon={<Dot />} title="An icon of mine" level={3} className="py-4" />
  <GlassPanel><GlassResultPage size="md" kind="error" title="Nothing was paid" actions={<GlassResultPageAction>Try again</GlassResultPageAction>} details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Sum">€5</GlassDescriptionItem></GlassDescriptionList>}>Your bank said no.</GlassResultPage></GlassPanel>
  <GlassPanel><GlassResultPage size="md" kind="pending" title="Sending" art={undefined} /><GlassResultPage size="md" art={<div className="size-24 rounded-3xl bg-pink-400" />} title="Art" /></GlassPanel>
</main>
export const Open = () => <main className="p-6 bg-[#2b7a99] min-h-screen"><GlassAppSwitcher apps={apps} value="docs" defaultOpen size="lg" columns={4} surface="liquid"><a href="#all" className="px-2">All apps</a></GlassAppSwitcher></main>
