import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)

/** Saved things on cards that light up: put in another order by hand, renamed on the card, taken away by the card's menu or its button. */
export function Shelf() {
  const [items, set] = useState(['Oslo', 'Porto', 'Kyoto', 'Lima', 'Hanoi', 'Bergen'].map((label) => ({ value: label.toLowerCase(), label })))
  const drop = (v: string) => { log('gone', v); set((l) => l.filter((x) => x.value !== v)) }
  return <GlassSpotlightGroup className="w-full max-w-3xl"><GlassSortableList aria-label="Saved" layout="grid" variant="bare" listClassName="grid grid-cols-2 gap-3 sm:grid-cols-3" items={items} onItemsChange={(l) => { log('order', l.map((x) => x.value).join()); set(l as any) }}
    renderItem={(it) => <GlassContextMenu><GlassContextMenuTrigger><GlassSpotlightCard className="w-full p-4"><h3 className="font-semibold"><GlassEditableText label={'Name of ' + it.value} value={it.label} onValueChange={(v) => { log('name', it.value, v); set((l) => l.map((x) => (x.value === it.value ? { ...x, label: v } : x))) }} /></h3><p className="mb-3 text-sm">Four days in spring</p><GlassPopconfirm size="sm" tone="red" title={`Remove ${it.label}?`} confirmLabel="Remove" cancelLabel="Keep" onConfirm={() => drop(it.value)}>Remove</GlassPopconfirm></GlassSpotlightCard></GlassContextMenuTrigger>
      <GlassContextMenuContent><GlassMenuItem value="gone" onSelect={() => drop(it.value)}>Take away</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>} /></GlassSpotlightGroup>
}

/** The first visit: the cookie card comes over a page with a tour, a palette, a help window and a bar of actions, all at the foot of the window. */
export function Visit() {
  const { choice, forget, ask } = useCookieConsent({ storageKey: 'r47' }); const [tour, setTour] = useState(false); const [n, setN] = useState(0); const [help, setHelp] = useState(false)
  return <div className="flex min-h-[70rem] flex-col items-start gap-3"><h1 id="top">Shop</h1><GlassInput aria-label="Search" />
    <div className="flex flex-wrap gap-2"><GlassButton id="t1" onClick={() => setTour(true)}>Show me around</GlassButton><GlassButton id="t2" onClick={() => setN(n + 1)}>Pick</GlassButton><GlassButton onClick={() => setHelp(true)}>Help</GlassButton></div>
    <GlassCommandDialog items={[{ value: 'cookies', label: 'Cookie settings', onSelect: () => forget() }, { value: 'help', label: 'Help', onSelect: () => setHelp(true) }, { value: 'ask', label: 'Change consent', onSelect: () => ask() }]} />
    <GlassContextMenu><GlassContextMenuTrigger className="p-2" tabIndex={0} role="group" aria-label="Area">Area</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem value="ask" onSelect={() => ask()}>Cookies again</GlassMenuItem></GlassContextMenuContent></GlassContextMenu><GlassPopconfirm title="Ask again?" confirmLabel="Yes" cancelLabel="No" onConfirm={() => ask()}>Ask</GlassPopconfirm><GlassButton onClick={() => ask()}>Plain ask</GlassButton>
    <GlassTour open={tour} onOpenChange={(o) => { log('tour', o); setTour(o) }} steps={[{ target: '#t1', title: 'Here' }, { target: '#t2', title: 'And here' }]} />
    <GlassActionBar count={n} onClear={() => setN(0)}><GlassToolbarButton onClick={() => log('bar')}>Buy</GlassToolbarButton></GlassActionBar>
    <GlassFloatingWindow title="Help" open={help} onOpenChange={(o) => { log('help', o); setHelp(o) }} width={280} height={200}><p className="p-3">Ask us</p></GlassFloatingWindow>
    <GlassCookieConsent storageKey="r47" categories={[{ id: 'need', label: 'Necessary', required: true }, { id: 'stat', label: 'Statistics' }]} onConsent={(c) => log('consent', JSON.stringify(c))} />
    <output data-v="">{JSON.stringify(choice)}</output></div>
}

/** What happened to an order: more is loaded at the foot, a table under it that is filtered, a tour that scrolls there. */
export function Story() {
  const [pages, setPages] = useState(1); const [tour, setTour] = useState(false); const box = useRef<HTMLDivElement>(null)
  const items = Array.from({ length: pages * 8 }, (_, i) => ({ id: 'e' + i, title: 'Event ' + (i + 1), at: new Date(Date.UTC(2026, 9, 20, 10, -i * 47)).toISOString() })) as any
  return <div className="w-full max-w-xl"><GlassScrollProgress from={box} aria-label="Read so far" /><GlassButton onClick={() => setTour(true)}>Around</GlassButton>
    <div ref={box} data-box="" tabIndex={0} aria-label="Order" role="region" className="mt-3 h-96 overflow-y-auto rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
      <h2 id="s1" className="mb-3 text-xl"><GlassEditableText label="Title" defaultValue="Order 12" /></h2>
      <GlassTimeline aria-label="Events" items={items} onLoadMore={pages < 3 ? () => new Promise<void>((r) => setTimeout(() => { log('load'); setPages((p) => p + 1); r() }, 300)) : undefined} />
      <div id="s2" className="mt-6"><GlassDataTable aria-label="Lines" filterable data={Array.from({ length: 30 }, (_, i) => ({ id: 'l' + i, name: i % 7 ? 'Line ' + i : 'Bread ' + i }))} columns={[{ accessor: 'name', header: 'Name' }]} /></div>
    </div><GlassTour open={tour} onOpenChange={setTour} steps={[{ target: '#s1', title: 'The order' }, { target: '#s2', title: 'Its lines' }]} /></div>
}

/** A drone over a map: the stick flies it, along one way if asked; a slide starts it, a question lands it while the stick is held. */
export function Drone() {
  const map = useRef<GlassMapHandle>(null); const at = useRef({ lat: 41.7, lng: 44.8 }); const [on, setOn] = useState(false); const [axis, setAxis] = useState('both'); const [ask, setAsk] = useState(false); const [v, setV] = useState({ x: 0, y: 0 }); const holds = useRef(0)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'l' && setAsk(true); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return <div className="flex w-full max-w-2xl flex-col gap-3">
    <div className="relative"><GlassMap ref={map} fixed aria-label="Below" className="h-96" defaultValue={{ ...at.current, zoom: 13 }} controls={false} tiles={({ x, y, dark }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#26282c' : (x + y) % 2 ? '#dfe9d8' : '#e9e4d8'}" d="M0 0h256v256H0z"/></svg>`)}`} />
      <div className="absolute right-4 bottom-4"><GlassJoystick aria-label="Fly" size="lg" disabled={!on} axis={axis as any} onValueChange={(x) => { log('stick', +x.x.toFixed(2), +x.y.toFixed(2)); setV(x) }} onHold={(x, s) => { holds.current++; (window as any).flown = [holds.current, +at.current.lat.toFixed(5), +at.current.lng.toFixed(5)]; at.current = { lat: at.current.lat + x.y * s * 0.02, lng: at.current.lng + x.x * s * 0.02 }; map.current?.goTo(at.current) }} /></div></div>
    <div className="flex flex-wrap items-center gap-3"><GlassToggleGroup aria-label="Ways" value={axis} onValueChange={(a: any) => a && setAxis(a)}><GlassToggleGroupItem value="both">Both</GlassToggleGroupItem><GlassToggleGroupItem value="x">Sideways</GlassToggleGroupItem></GlassToggleGroup>
      {on ? <GlassPopconfirm title="Land?" confirmLabel="Land" cancelLabel="Fly on" open={ask} onOpenChange={setAsk} onConfirm={() => { log('land'); setOn(false) }}>Land</GlassPopconfirm> : <GlassSlideToConfirm onConfirm={() => { log('start'); setOn(true) }}>Slide to start</GlassSlideToConfirm>}</div>
    <output data-v="">{JSON.stringify(v)}</output></div>
}

/** The same, with the text in the box as the page says it. */
export function Story2() { const [n, setN] = useState(8); const text = useRef<HTMLElement>(null)
  return <div className="w-full max-w-xl"><GlassScrollProgress from={text} /><div data-box="" className="h-96 overflow-y-auto bg-neutral-100 p-4 dark:bg-neutral-900"><p className="h-40">Before</p><article ref={text}><GlassTimeline aria-label="Events" items={Array.from({ length: n }, (_, i) => ({ id: 'e' + i, title: 'Event ' + i, at: new Date(Date.UTC(2026, 9, 20, 10, -i * 47)).toISOString() })) as any} onLoadMore={n < 40 ? () => setN(n + 8) : undefined} /></article><p className="h-40">After</p></div></div> }
