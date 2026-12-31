'use client'
// A laboratory's notebook: where a sample is on its way, its plate, what was measured.
import { useEffect, useState } from 'react'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassMenuCheckboxItem, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const steps = ['Drawn', 'Cooled', 'Spun', 'Split', 'Frozen', 'Read', 'Checked', 'Filed'].map((l) => ({ id: l, label: l, description: 'About ' + l }))
const ways = steps.slice(1).map((s, i) => ({ from: steps[i]!.id, to: s.id }))
const rows = ['A', 'B', 'C', 'D'].map((l) => ({ label: l, seats: [1, 2, 3, null, 4, 5, 6].map((n) => (n ? l + n : null)) }))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${c}"/><circle cx="400" cy="300" r="180" fill="#fff"/></svg>`)}`
type Saved = { wells: string[]; at: number; scale: string }
export function App() {
  const [tab, setTab] = useState('Way'); const [at, setAt] = useState<string | null>('Drawn'); const [run, setRun] = useState(false); const [guides, setGuides] = useState(true); const [zoom, setZoom] = useState('one')
  const [wells, setWells] = useState<string[]>([]); const [taken, setTaken] = useState(['A2']); const [scale, setScale] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'); const [commits, setCommits] = useState(0); const [heat, setHeat] = useState({ x: 20, y: 50 }); const [dirty, setDirty] = useState(false); const [past, setPast] = useState<Saved[]>([]); const [country, setCountry] = useState<string | null>(null); const [day, setDay] = useState<string | null>(null)
  useEffect(() => { if (!run) return; const t = setInterval(() => setAt((a) => { const i = steps.findIndex((s) => s.id === a); if (i >= steps.length - 1) { setRun(false); toast.success('Filed'); return a } return steps[i + 1]!.id }), 500); return () => clearInterval(t) }, [run])
  return <main className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-5 p-4 pb-24">
    <GlassBreadcrumb><GlassBreadcrumbItem href="#">Laboratory</GlassBreadcrumbItem>{tab === 'Plate' ? <><GlassBreadcrumbItem href="#way" onClick={(e) => { e.preventDefault(); setTab('Way') }}>Sample 8812 of the harbour</GlassBreadcrumbItem><GlassBreadcrumbItem>Plate</GlassBreadcrumbItem></> : <GlassBreadcrumbItem>Sample 8812 of the harbour</GlassBreadcrumbItem>}</GlassBreadcrumb>
    <GlassMenubar aria-label="Notebook"><GlassMenubarMenu><GlassMenubarTrigger>Sample</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem shortcut="mod+e" onSelect={() => { setAt('Drawn'); setRun(true) }}>Send it off<GlassMenuShortcut /></GlassMenuItem><GlassMenuItem disabled={!run} onSelect={() => setRun(false)}>Hold it</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => { const p = past; setPast([]); toast('Notes gone', { action: { label: 'Undo', onAction: () => setPast(p) } }) }}>Clear notes</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>
      <GlassMenubarMenu><GlassMenubarTrigger>View</GlassMenubarTrigger><GlassMenubarContent><GlassMenuCheckboxItem value="g" checked={guides} onCheckedChange={setGuides}>Pictures</GlassMenuCheckboxItem><GlassMenuSeparator /><GlassMenuRadioGroup value={zoom} onValueChange={(v) => setZoom(String(v))}><GlassMenuRadioItem value="one">One column</GlassMenuRadioItem><GlassMenuRadioItem value="two">Two columns</GlassMenuRadioItem></GlassMenuRadioGroup></GlassMenubarContent></GlassMenubarMenu></GlassMenubar>
    <GlassTabs aria-label="Parts" value={tab} onValueChange={setTab} options={['Way', 'Plate', 'Notes'].map((v) => ({ value: v, label: v }))} />
    <div className={tab === 'Way' ? 'grid grid-cols-[minmax(0,1fr)] gap-4' : 'hidden'}><GlassFlowDiagram aria-label="The way of the sample" orientation="horizontal" nodes={steps} data={ways} active={at} onActiveChange={setAt} /><p>Now: {at}</p><div className="flex gap-2"><GlassButton onClick={() => setRun(!run)}>{run ? 'Hold' : 'Go on'}</GlassButton><GlassButton onClick={() => setAt('Drawn')}>From the start</GlassButton></div>
      {guides && <GlassLightbox><div className={`grid gap-3 ${zoom === 'two' ? 'grid-cols-2' : 'grid-cols-[minmax(0,1fr)]'}`}>{['#c8553d', '#2f6f8f', '#4f9d69', '#e9b44c'].map((c, i) => <GlassLightboxImage key={c} src={pic(c)} alt={`Slide ${i + 1}`} caption={c} width={800} height={600} />)}</div></GlassLightbox>}</div>
    {tab === 'Plate' && <GlassForm className="grid grid-cols-[minmax(0,1fr)] gap-5" onInput={() => setDirty(true)} onReset={() => { setDirty(false); setWells([]) }} onSubmit={async (v: any) => { await wait(500); if (v.dose === '13') return { dose: 'Not thirteen' }; setPast((p) => [...p, { wells, at: heat.x, scale }]); setDirty(false); toast.success('Written down') }}>
      <p>{dirty ? 'Not saved' : 'Saved'}</p>
      <GlassSeatPicker aria-label="Wells" name="wells" rows={rows} taken={taken} max={3} stage={false} value={wells} onValueChange={setWells} /><GlassButton type="button" onClick={() => setTimeout(() => setTaken((t) => [...t, 'B1']), 300)}>Somebody takes B1</GlassButton>
      <GlassXYPad aria-label="Heat" x={{ label: 'Heat', name: 'heat' }} y={{ label: 'Spin', name: 'spin' }} value={heat} onValueChange={setHeat} />
      <GlassEqualizer aria-label="Light" name="light" bands={['UV', 'Blue', 'Green', 'Red']} />
      <GlassField name="scale"><GlassFieldLabel>Scale</GlassFieldLabel><GlassGradientPicker value={scale} onValueChange={setScale} onValueCommit={() => setCommits((c) => c + 1)} /></GlassField>
      <GlassField name="dose"><GlassFieldLabel>Dose</GlassFieldLabel><GlassNumberInput defaultValue={13} min={1} max={50} /><GlassFieldError /></GlassField>
      <GlassField name="from"><GlassFieldLabel>Origin</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={setCountry} className="w-full" /><GlassFieldError /></GlassField>
      <GlassField name="day"><GlassFieldLabel>Drawn on</GlassFieldLabel><GlassDatePicker value={day} onValueChange={setDay} max="2027-12-31" className="w-full" /></GlassField>
      <GlassFormMessage sent="In the notebook." /><div className="flex gap-2"><GlassFormSubmit>Write it down</GlassFormSubmit><GlassFormReset>Start again</GlassFormReset></div></GlassForm>}
    {tab === 'Notes' && <div>{past.length ? past.map((p, i) => <GlassCollapsible key={i}><GlassCollapsibleTrigger>Note {i + 1}: {p.wells.join(' ') || 'no well'}</GlassCollapsibleTrigger><GlassCollapsibleContent>Heat {p.at}<div className="h-6 rounded" style={{ background: p.scale }} /></GlassCollapsibleContent></GlassCollapsible>) : 'Nothing yet'}</div>}
    <output data-state="" className="hidden">{JSON.stringify({ tab, at, run, guides, zoom, wells, taken: taken.length, scale, commits, heat, dirty, past: past.length, country, day })}</output><GlassToaster /></main>
}
