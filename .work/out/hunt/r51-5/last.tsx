import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ i }: { i: any }) => <HugeiconsIcon icon={i} />
/** A clinic's form: when, which chair, how it hurts (a pad), how loud one hears (bands), one question. Refused once, by the names of two fields. */
export function Clinic() {
  const [refused, setRefused] = useState(0); const [hear, setHear] = useState([0, 0, 0, 0, 0, 0]); const [free, setFree] = useState(['2027-01-05T09:00', '2027-01-05T09:30', '2027-01-05T14:00'])
  return <div className="mx-auto max-w-3xl p-4"><GlassToaster /><GlassForm className="flex flex-col gap-5" onReset={() => setHear([0, 0, 0, 0, 0, 0])} onSubmit={async (v: any) => { log('sent', JSON.stringify(v)); await wait(500); if (!refused) { setRefused(1); setFree((f) => f.filter((x) => x !== v.slot)); return { slot: 'That time has just gone.', name: 'Your full name, please.' } } }}>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write your name.</GlassFieldError></GlassField>
    <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required className="w-full" today="2026-12-31" slots={free} /><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
    <GlassField name="chair"><GlassFieldLabel>Chair</GlassFieldLabel><GlassSeatPicker stage={false} max={1} rows={[{ label: 'A', seats: ['A1', 'A2', 'A3'] }]} taken={['A2']} /></GlassField>
    <div className="grid gap-4 sm:grid-cols-2"><GlassField><GlassFieldLabel>Pain</GlassFieldLabel><GlassXYPad className="w-full" x={{ label: 'Dull to sharp', name: 'sharp', max: 10 }} y={{ label: 'How much', name: 'much', max: 10 }} /></GlassField><GlassField name="hear"><GlassFieldLabel>Hearing</GlassFieldLabel><GlassEqualizer className="w-full" min={0} max={10} value={hear} onValueChange={setHear} /></GlassField></div>
    <div className="flex items-start gap-4"><GlassPoll className="flex-1" name="first" required question="Is it your first visit?" options={[{ value: 'yes', label: 'Yes', votes: 3 }, { value: 'no', label: 'No', votes: 9 }]} /><GlassGauge label="Hears" max={60} value={hear.reduce((a, b) => a + b, 0)} /></div>
    <GlassFormMessage sent="See you then." /><div className="flex gap-3"><GlassFormReset>Start again</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit></div></GlassForm></div>
}
const photos = Array.from({ length: 24 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#cde"/><circle cx="${200 + Math.sin(i / 24 * 6.283) * 120}" cy="150" r="46" fill="#357"/></svg>`)}`)
const APPS = [{ id: 'look', label: 'Look', icon: Note01Icon }, { id: 'sound', label: 'Sound', icon: MusicNote03Icon }, { id: 'mail', label: 'Mail', icon: Mail01Icon }, { id: 'days', label: 'Days', icon: Calendar03Icon }]
/** A desk: apps start from the dock into tabs that stay mounted, an app can be let go from the dock and from its tab, tabs come late from the server. */
export function Desk() {
  const [space, setSpace] = useState('a'); const [tabs, setTabs] = useState<GlassBrowserTab[]>([]); const [tab, setTab] = useState<string | null>('sound'); const [pins, setPins] = useState(APPS.map((a) => a.id)); const [news, setNews] = useState(0); const [open, setOpen] = useState(false)
  const [eq, setEq] = useState([3, 2, 1, 0, 1, 2]); const [ten, setTen] = useState(false); const [angle, setAngle] = useState(0)
  useEffect(() => { const t = setTimeout(() => setTabs([{ value: 'look', label: 'Look' }, { value: 'sound', label: 'Sound' }]), 700); return () => clearTimeout(t) }, [])
  useEffect(() => { if (news > 4) return; const t = setTimeout(() => setNews(news + 1), 1500); return () => clearTimeout(t) }, [news])
  const start = async (id: string) => { log('start', id); if (!tabs.some((t) => t.value === id)) { await wait(500); setTabs((t) => (t.some((x) => x.value === id) ? t : [...t, { value: id, label: APPS.find((a) => a.id === id)!.label }])) } setTab(id); if (id === 'mail') setNews(0) }
  const body: Record<string, any> = {
    look: <GlassViewer360 alt="A ball" images={photos} ratio={4 / 3} className="max-w-sm" value={angle} onValueChange={setAngle} />,
    sound: <div className="flex max-w-lg flex-col gap-3"><GlassButton onClick={() => { setTen(!ten); setEq(ten ? eq.slice(0, 6) : [...eq, 0, 0, 0, 0]) }}>{ten ? 'Six bands' : 'Ten bands'}</GlassButton><GlassEqualizer aria-label="Bands" className="w-full" bands={ten ? ['32', '64', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'] : undefined} value={eq} onValueChange={setEq} /><GlassXYPad aria-label="Pad" className="w-full" /></div>,
    mail: <GlassBentoGrid columns={3}>{['Ana', 'Tom', 'Yuki'].map((n) => <GlassBentoTile key={n} title={<h3>{n}</h3>} description="A letter"><GlassGauge size="sm" label="Read" value={n === 'Tom' ? null : 40} /></GlassBentoTile>)}</GlassBentoGrid>, days: <p>Nothing today</p> }
  return <div className="min-h-dvh p-4 pb-40"><GlassToaster /><div className="mb-3 flex gap-3"><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Work' }, { value: 'b', name: 'Home' }, { value: 'c', name: 'Club' }]} value={space} onValueChange={async (v) => { log('space', v); await wait(v === 'b' ? 1200 : 300); setSpace(v) }} /><GlassButton onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassButton></div>
    <GlassBrowserTabs aria-label="Open apps" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={(v) => { log('tab', v); setTab(v) }}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="pt-4">{body[t.value]}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <GlassRadialMenu label="Arrange" open={open} onOpenChange={(o) => { log('ring', o); setOpen(o) }} className="fixed right-6 bottom-28" items={[{ label: 'Let Days go', icon: <I i={Calendar03Icon} />, onSelect: () => { setPins((p) => p.filter((x) => x !== 'days')); toast('Days is gone from the dock', { action: { label: 'Undo', onAction: () => setPins(APPS.map((a) => a.id)) } }) } }, { label: 'Turn round', icon: <I i={Note01Icon} />, onSelect: () => setPins((p) => [...p].reverse()) }]} />
    <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{APPS.filter((a) => pins.includes(a.id)).sort((a, b) => pins.indexOf(a.id) - pins.indexOf(b.id)).map((a) => <GlassDockItem key={a.id} label={a.label} icon={<I i={a.icon} />} badge={a.id === 'mail' ? news : null} running={tabs.some((t) => t.value === a.id)} onSelect={() => start(a.id)} />)}<GlassDockSeparator /><GlassDockItem label="Tidy" icon={<I i={Note01Icon} />} onSelect={() => { setTabs((t) => t.filter((x) => x.value === tab)) }} /></GlassDock>
    <p data-s="" className="pt-3 text-xs break-all">{JSON.stringify({ space, tab, tabs: tabs.map((t) => t.value), pins, news, eq: eq.join(), angle, open })}</p></div>
}
