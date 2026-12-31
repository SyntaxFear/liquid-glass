import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const Dot = () => <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>

/** The first days: a menu, a sheet with a form and a file each do a step; put away with an Undo, begun again. */
export function Start() {
  const [toast] = useState(() => createToaster()); const [done, setDone] = useState<string[]>([]); const [there, setThere] = useState(true); const [sheet, setSheet] = useState(false)
  const add = (s: string) => setDone((d) => { log('did', s); return d.includes(s) ? d : [...d, s] })
  return <main className="min-h-[40rem]"><GlassButton onClick={() => { setDone([]); setThere(true) }}>Begin again</GlassButton>
    {there && <GlassOnboardingChecklist className="mt-4" title="First steps" doneTitle="All set" value={done} onValueChange={(v) => { log('steps', v); setDone(v) }} onDismiss={() => { setThere(false); toast('Put away', { action: { label: 'Undo', onAction: () => setThere(true) } } as any) }} steps={[
      { value: 'lang', label: 'Say your language', description: 'So we write in it.', action: <GlassMenu><GlassMenuTrigger>Language</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => add('lang')}>Georgian</GlassMenuItem><GlassMenuItem onSelect={() => add('lang')}>English</GlassMenuItem></GlassMenuContent></GlassMenu> },
      { value: 'home', label: 'Say where you start', description: 'Your station.', action: <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetTrigger asChild><GlassSoftButton>Station</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Station</GlassSheetTitle><form onSubmit={async (e) => { e.preventDefault(); await wait(200); add('home'); await wait(200); setSheet(false) }}><GlassInput aria-label="Station name" required /><GlassSoftButton type="submit">Keep</GlassSoftButton></form></GlassSheetContent></GlassSheet> },
      { value: 'photo', label: 'Add a photo', action: <GlassFileUpload variant="button" onValueChange={(f: any) => { log('files', f?.length); if (f?.length) add('photo') }} /> }, { value: 'mail', label: 'Read our letter' }]} />}
    <GlassToaster toaster={toast} /></main>
}

/** A cover: one colour or a gradient by a tab, steps back and forth, CSS copied, in a sheet. */
export function Cover() {
  const [h, setH] = useState({ all: ['linear-gradient(90deg, #ff2d55, #6155f5)'], at: 0 }); const [live, setLive] = useState<string | null>(null); const [tab, setTab] = useState<any>('gradient'); const now = live ?? h.all[h.at]
  const keep = (v: string) => { log('commit', v); setLive(null); setH(({ all, at }) => (all[at] === v ? { all, at } : { all: [...all.slice(0, at + 1), v], at: at + 1 })) }
  const go = (d: number) => setH((x) => ({ ...x, at: Math.max(0, Math.min(x.all.length - 1, x.at + d)) }))
  return <main className="w-full"><div className="h-40 rounded-[20px]" style={{ background: now }} /><output data-v="">{now}</output>
    <GlassSheet><GlassSheetTrigger>Change cover</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Cover</GlassSheetTitle>
      <GlassTabs aria-label="Kind" options={[{ value: 'gradient', label: 'Gradient' }, { value: 'colour', label: 'Colour' }]} value={tab} onValueChange={setTab} />
      {tab === 'gradient' ? <GlassGradientPicker aria-label="Cover" value={now} onValueChange={setLive} onValueCommit={keep} presets={[{ value: 'linear-gradient(0deg, #ffcc00, #ff2d55)', label: 'Sunset' }]} /> : <GlassColorPicker aria-label="Plain" value={/^#/.test(now) ? now : '#ff2d55'} onValueChange={setLive} onValueCommit={keep} />}
      <div className="flex gap-2"><GlassSoftButton onClick={() => go(-1)} disabled={h.at === 0}>Undo</GlassSoftButton><GlassSoftButton onClick={() => go(1)} disabled={h.at === h.all.length - 1}>Redo</GlassSoftButton><GlassCopyButton value={now} aria-label="Copy CSS" /></div></GlassSheetContent></GlassSheet></main>
}

/** A sheet to draw on, whose tools come out of a corner; clearing asks; a like and a carousel are near. */
export function Sketch() {
  const [d, setD] = useState<any>(null); const [brush, setBrush] = useState<any>({ tool: 'pen' }); const [ask, setAsk] = useState(false); const [toast] = useState(() => createToaster())
  return <main className="w-full"><div className="relative w-full max-w-2xl"><GlassDrawingCanvas aria-label="Sketch" className="h-96 w-full" toolbar={false} value={d} onValueChange={(v) => { log('drawn', v ? (v as any).strokes?.length ?? 'some' : null); setD(v) }} brush={brush} onBrushChange={setBrush} />
    <GlassRadialMenu label="Tools" className="absolute right-4 bottom-4" onOpenChange={(o) => log('open', o)} items={[{ label: 'Pen', icon: <Dot />, onSelect: () => { log('pen'); setBrush({ tool: 'pen' }) } }, { label: 'Rubber', icon: <Dot />, onSelect: () => { log('rubber'); setBrush({ tool: 'eraser' }) } }, { label: 'Clear', icon: <Dot />, disabled: !d, onSelect: () => setAsk(true) }, { label: 'Keep', icon: <Dot />, onSelect: () => { log('keep'); toast('Kept', { action: { label: 'Look', onAction: () => log('look') } } as any) } }]} /></div>
    <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Clear it?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = d; log('cleared'); setD(null); toast('Cleared', { action: { label: 'Undo', onAction: () => setD(was) } } as any) }}>Clear all</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster toaster={toast} side="bottom" align="end" /></main>
}

const shops = [{ id: 'old', label: 'Old Town', lat: 41.6934, lng: 44.8015 }, { id: 'park', label: 'City Park', lat: 41.712, lng: 44.78 }, { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985 }, { id: 'lake', label: 'Lake', lat: 41.71, lng: 44.745 }]
const tiles = ({ x, y, dark }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#26282c' : (x + y) % 2 ? '#dfe9d8' : '#e9e4d8'}" d="M0 0h256v256H0z"/></svg>`)}`
/** A map as large as the window; a row of cards at its foot that follows the choice, a radial menu in its corner, a tab that takes it away and brings it back, a sheet with one place. */
export function Near() {
  const map = useRef<GlassMapHandle>(null); const [sel, setSel] = useState<string | null>(null); const [tab, setTab] = useState<any>('map'); const [view, setView] = useState<any>({ lat: 41.706, lng: 44.78, zoom: 12.5 }); const [more, setMore] = useState<string | null>(null); const [slide, setSlide] = useState(0)
  const pick = (id: string | null) => { log('sel', id); setSel(id); const i = shops.findIndex((s) => s.id === id); if (i >= 0) setSlide(i) }
  return <main className="w-full max-w-3xl"><GlassTabs aria-label="Look" options={[{ value: 'map', label: 'Map' }, { value: 'list', label: 'List' }]} value={tab} onValueChange={setTab} />
    {tab === 'map' ? <div className="relative mt-3"><GlassMap ref={map} aria-label="Shops" className="h-[36rem]" tiles={tiles} places={shops.map((s) => ({ ...s, detail: <GlassSoftButton onClick={() => setMore(s.id)}>More</GlassSoftButton> }))} selected={sel} onSelectedChange={pick} value={view} onValueChange={setView} onValueCommit={(v) => log('rest', +v.lat.toFixed(3), +v.zoom.toFixed(1))} />
      <GlassRadialMenu className="absolute top-4 left-4" label="Map tools" onOpenChange={(o) => log('open', o)} items={[{ label: 'All', icon: <Dot />, onSelect: () => map.current?.fit() }, { label: 'Lake', icon: <Dot />, onSelect: () => { pick('lake') } }, { label: 'None', icon: <Dot />, onSelect: () => pick(null) }]} />
      <div className="absolute inset-x-0 bottom-3"><GlassCarousel aria-label="Shop cards" slideSize="200px" page={slide} onPageChange={(i: number) => { log('slide', i); setSlide(i); setSel(shops[i].id) }}><GlassCarouselSlides>{shops.map((s) => <GlassCarouselItem key={s.id}><button className="h-16 w-full rounded-2xl bg-white dark:bg-black" onClick={() => pick(s.id)}>Card {s.label}</button></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel></div></div> : <p>List</p>}
    <GlassSheet open={!!more} onOpenChange={(o) => !o && setMore(null)}><GlassSheetContent><GlassSheetTitle>{shops.find((s) => s.id === more)?.label}</GlassSheetTitle><GlassMap aria-label="Small" fixed className="h-40" tiles={tiles} places={shops.filter((s) => s.id === more)} /><GlassSoftButton onClick={() => { setMore(null); pick('old') }}>Next one</GlassSoftButton></GlassSheetContent></GlassSheet><output data-v="">{sel} {view.lat.toFixed(3)} {view.zoom.toFixed(1)}</output></main>
}

/** What a plan can do: switches, a select, a longer text and a like in the cards, one flips, in a dialog a second time, and a group that is hidden by a tab. */
export function Can() {
  const [tab, setTab] = useState<any>('a'); const [on, setOn] = useState(false); const [v, setV] = useState<string | null>('m'); const [open, setOpen] = useState(false)
  const cards = <GlassSpotlightGroup className="grid grid-cols-1 gap-3 sm:grid-cols-2"><GlassSpotlightCard className="p-5" data-c="1"><Switch label="Everywhere" checked={on} onChange={(c: boolean) => { log('switch', c); setOn(c) }} /></GlassSpotlightCard>
    <GlassSpotlightCard className="p-5" data-c="2"><GlassSelect label="Paid" value={v} onValueChange={(x) => { log('paid', x); setV(x) }} options={[{ value: 'm', label: 'Monthly' }, { value: 'y', label: 'Yearly' }]} /></GlassSpotlightCard>
    <GlassSpotlightCard className="p-5" data-c="3"><GlassReadMore lines={2}>{'All of it is yours to keep, wherever you go. '.repeat(8)}</GlassReadMore></GlassSpotlightCard>
    <GlassSpotlightCard variant="glass" className="p-5" data-c="4"><GlassLikeButton defaultPressed={false} count={3} onPressedChange={(p: boolean) => log('like', p)} /></GlassSpotlightCard></GlassSpotlightGroup>
  return <main className="w-full max-w-2xl"><GlassTabs aria-label="Plan" options={[{ value: 'a', label: 'Can' }, { value: 'b', label: 'Cannot' }]} value={tab} onValueChange={setTab} /><div className="mt-3" hidden={tab !== 'a'}>{cards}</div>
    <GlassFlipCard controls={undefined} pressable className="mt-3 h-40 w-64" front={<GlassSpotlightCard className="h-full p-5" data-c="5">Front</GlassSpotlightCard>} back={<GlassSpotlightCard className="h-full p-5" data-c="6">Back</GlassSpotlightCard>} />
    <GlassButton onClick={() => setOpen(true)}>All plans</GlassButton><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Plans</GlassDialogTitle><GlassSpotlightCard className="p-5" data-c="7">Pro</GlassSpotlightCard></GlassDialogContent></GlassDialog></main>
}
