'use client'
import { useEffect, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { createDrawerController } from '@/components/liquid-glass/glass-share-sheet'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const PATHS: Record<string, string> = { dog: 'M5 5l4 3h6l4-3v9a7 7 0 0 1-14 0zM10 12v1M14 12v1M11 16h2', cat: 'M5 4l4 4h6l4-4v10a7 7 0 0 1-14 0zM9 12h1M14 12h1', bird: 'M4 14c4 0 5-8 11-8 3 0 4 2 4 4l2 1-2 1c0 5-4 8-8 8H8', fish: 'M3 12c4-6 11-6 15 0l3-3v6l-3-3c-4 6-11 6-15 0zM7 11v1', rabbit: 'M9 10V4M15 10V4M6 15a6 5 0 0 0 12 0 6 5 0 0 0-12 0z' }
const ICONS = [...Object.keys(PATHS).map((n) => ({ name: n, group: 'Animals', icon: <Icon d={PATHS[n]} />, keywords: n === 'dog' ? ['puppy'] : [] })), ...['heart', 'pill', 'drop'].map((n, i) => ({ name: n, group: 'Care', icon: <Icon d={['M12 20C4 14 4 6 9 6c2 0 3 2 3 2s1-2 3-2c5 0 5 8-3 14z', 'M8 8l8 8a4 4 0 0 0 0-8 4 4 0 0 0-8 0z', 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'][i]} /> }))]
type Pet = { id: string; name: string; icon: string | null; owner: string; chip: string; age: number; kg: number; step: string; done: string[]; blood: number[] | null }
const PETS: Pet[] = [
  { id: 'bruno', name: 'Bruno', icon: 'dog', owner: 'Ana Beridze', chip: '276098102345678', age: 6, kg: 31, step: 'Look', done: ['visit'], blood: [70, 62, 40, 88, 55] },
  { id: 'mitsi', name: 'Mitsi', icon: 'cat', owner: 'Kwame Mensah', chip: '', age: 11, kg: 4.2, step: 'Blood', done: ['visit', 'blood'], blood: null },
  { id: 'kaa', name: 'Princess Anastasia of the Lower Garden', icon: null, owner: 'Ingrid Dahl', chip: '2760981', age: 2, kg: 1.9, step: 'Home', done: [], blood: [50, 50, 50, 50, 50] },
]
const WORK = [['visit', 'Visit', 42], ['blood', 'Blood count', 38.5], ['x', 'X-ray', 75], ['jab', 'Vaccine', 26], ['pills', 'Pills for a week', 12.9], ['teeth', 'Teeth cleaned', 110]] as const
const WAYS = [{ from: 'Look', to: 'Sure?' }, { from: 'Sure?', to: 'Medicine', label: 'Yes' }, { from: 'Sure?', to: 'Blood', label: 'No' }, { from: 'Blood', to: 'Sure?', label: 'Result' }, { from: 'Medicine', to: 'Home' }, { from: 'Blood', to: 'Operation', label: 'At once' }, { from: 'Operation', to: 'Home' }]
const NODES = [{ id: 'Look', description: 'Weight, teeth, ears.' }, { id: 'Blood', description: 'Ready in ten minutes.' }, { id: 'Operation', tone: 'red' as const, description: 'With Dr Mori. Nothing to eat before.' }, { id: 'Home', tone: 'green' as const }]
const share = createDrawerController()
let saves = 0, mails = 0
export const App = () => {
  const [pets, setPets] = useState(PETS)
  const [id, setId] = useState('bruno')
  const [tab, setTab] = useState('way')
  const [read, setRead] = useState<string | null>(null)
  const [edit, setEdit] = useState(false)
  const [paid, setPaid] = useState<string[]>([])
  const [till, setTill] = useState<number | undefined>()
  const pet = pets.find((p) => p.id === id)!
  const change = (c: Partial<Pet>, of = id) => setPets((l) => l.map((p) => (p.id === of ? { ...p, ...c } : p)))
  useEffect(() => { if (id !== 'mitsi' || pet.blood) return; const t = setTimeout(() => { log('blood'); change({ blood: [20, 81, 66, 35, 72] }, 'mitsi'); toast('Blood of Mitsi is in') }, 2500); return () => clearTimeout(t) }, [id])
  const items = WORK.filter(([w]) => pet.done.includes(w)).map(([w, title, price]) => ({ id: w, title, price }))
  const open = (p: string) => { log('pet ' + p); setId(p); setRead(null) }
  return <GlassSidebarProvider storageKey={null}>
    <GlassSidebar><GlassSidebarContent aria-label="Waiting room"><GlassSidebarGroup><GlassSidebarGroupLabel>Waiting room</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
      {pets.map((p) => <GlassSidebarMenuItem key={p.id}><GlassSidebarMenuButton current={p.id === id} onClick={() => open(p.id)}><Icon d={PATHS[p.icon ?? ''] ?? 'M5 12h14'} />{p.name}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}
    </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarRail /></GlassSidebar>
    <GlassSidebarInset><div className="mx-auto w-full max-w-3xl space-y-5 p-4 pb-20">
      <div className="flex items-center gap-3"><GlassSidebarTrigger /><GlassIconPicker aria-label={`Icon of ${pet.name}`} icons={ICONS} value={pet.icon} onValueChange={(icon) => { log('icon ' + icon); change({ icon }) }} groupIcons={{ Care: <Icon d="M12 5v14M5 12h14" /> }} suggested={['rabbit', 'fish']} /><div className="min-w-0 flex-1"><h1 className="truncate text-xl font-semibold">{pet.name}</h1><p className="truncate text-sm opacity-70 tabular-nums">{pet.owner}, chip {pet.chip ? maskText('### ### ### ### ###', pet.chip) : 'unknown'}</p></div><GlassSoftButton onClick={() => setEdit(true)}>Edit</GlassSoftButton><GlassButton onClick={() => share.open()}>Send</GlassButton></div>
      <GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'way', label: 'Way' }, { value: 'blood', label: 'Blood' }, { value: 'bill', label: paid.includes(id) ? 'Paid' : 'Bill' }]} />
      {tab === 'way' && <><GlassPanel className="p-4"><GlassFlowDiagram aria-label={`What happens with ${pet.name}`} data={WAYS} nodes={NODES.map((n) => (n.id === pet.step ? { ...n, tone: 'blue' as const } : n))} active={read ?? pet.step} onActiveChange={(s) => { log('step ' + s); if (s) setRead(s) }} /></GlassPanel>
        <div className="flex flex-wrap items-center gap-3"><p className="me-auto">{pet.name} is at <b>{pet.step}</b></p><GlassButton disabled={!read || read === pet.step || read === 'Sure?'} onClick={() => { change({ step: read! }); setRead(null); toast.success(`${pet.name}: ${read}`) }}>{read ? `Go to ${read}` : 'Point at a step'}</GlassButton></div></>}
      {tab === 'blood' && <div className="grid grid-cols-1 gap-5 md:grid-cols-2"><GlassPanel className="p-4"><GlassRadarChart aria-label={`Blood of ${pet.name}`} data={['Red cells', 'White cells', 'Sugar', 'Liver values', 'Kidneys'].map((of, i) => ({ of, v: pet.blood?.[i] ?? null, ok: 60 }))} x="of" series={[{ key: 'v', label: pet.name }, { key: 'ok', label: 'Healthy', tone: 'green' }]} max={100} empty="The machine is still at it" /></GlassPanel>
        <GlassPanel className="p-4"><GlassScatterPlot aria-label="Weight by age" data={[...pets.map((p) => ({ name: p.name, age: p.age, kg: p.kg, who: p.id === id ? 'This one' : 'Others' })), ...Array.from({ length: 30 }, (_, i) => ({ name: `Patient ${i + 1}`, age: (i * 7) % 15, kg: 3 + ((i * 11) % 29), who: 'Others' }))]} x="age" xLabel="Years" y="kg" yLabel="Weight" format={{ style: 'unit', unit: 'kilogram' }} label="name" group="who" groups={[{ key: 'This one', tone: 'red' }, { key: 'Others', tone: 'neutral' }] as any} /></GlassPanel></div>}
      {tab === 'bill' && <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_20rem]"><GlassTransferList aria-label="What was done" options={WORK.map(([value, label, price]) => ({ value, label, trailing: `€${price}`, disabled: value === 'visit' }))} value={pet.done} onValueChange={(done) => { log('done ' + done); change({ done }) }} readOnly={paid.includes(id)} fromLabel="Can be done" toLabel="Was done" filterable />
        <div className="space-y-4"><GlassReceipt key={id} title="Paws & Claws" description="For your files" details={[{ label: 'For', value: pet.name }, { label: 'Chip', value: pet.chip || '–', copy: !!pet.chip }]} items={items} adjustments={[{ label: 'VAT', amount: paid.includes(id) ? 0 : null }]} total={paid.includes(id) ? till : undefined} payments={paid.includes(id) ? [{ label: 'Card', amount: till! }] : undefined} currency="EUR">{items.length ? 'Get well soon.' : 'Nothing was done yet.'}</GlassReceipt>
          <GlassButton disabled={!items.length || paid.includes(id)} onClick={async () => { const of = id, sum = items.reduce((s, i) => s + i.price, 0); await wait(600); setTill(sum); setPaid((l) => [...l, of]); toast.success('Paid', { action: { label: 'Undo', onAction: () => setPaid((l) => l.filter((x) => x !== of)) } } as any) }}>Take the money</GlassButton></div></div>}
    </div></GlassSidebarInset>
    <GlassShareSheet controller={share}><GlassShareSheetContent title={`${pet.name}, 1 January`} description={`At ${pet.step}, ${items.length} things done`} url={`/pets/${id}`} text={`${pet.name} is well`} preview={<GlassAvatar name={pet.name} />}>
      <GlassShareSheetRow label="People"><GlassShareSheetTarget label={pet.owner} shape="circle" badge={<Icon d="M4 6h16v12H4z" />} onSelect={async () => { await wait(500); if (mails++ === 0) throw new Error(); toast.success(`Sent to ${pet.owner}`) }} /><GlassShareSheetTarget label="Animal hospital" icon={<Icon d="M12 5v14M5 12h14" />} color="#c02640" onSelect={(e: any) => { e.preventDefault(); log('hospital') }} /><GlassShareSheetTarget label="Insurance" disabled /></GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy label="Copy the chip" value={pet.chip || 'none'} /><GlassShareSheetAction label="Edit first" description="The name or the chip" onSelect={() => setEdit(true)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassSheet side="right" open={edit} onOpenChange={setEdit}><GlassSheetContent><GlassSheetTitle>{pet.name}</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (saves++ === 0) return { chip: 'This chip belongs to another animal.' } as any; change({ name: v.name, chip: v.chip, icon: v.icon || null }); setEdit(false); toast.success('Saved') }}>
      <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={pet.name} className="w-full" /><GlassFieldError /></GlassField>
      <GlassField name="chip"><GlassFieldLabel>Chip</GlassFieldLabel><GlassMaskedInput mask="### ### ### ### ###" defaultValue={pet.chip} className="w-full" /><GlassFieldHint>Fifteen digits</GlassFieldHint><GlassFieldError /></GlassField>
      <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} defaultValue={pet.icon} /></GlassField>
      <GlassFormMessage /><div className="flex gap-2"><GlassButton type="reset">Put back</GlassButton><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster /></GlassSidebarProvider>
}
