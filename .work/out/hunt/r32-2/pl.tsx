import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (name: string) => (...a: any[]) => void w.log.push([name, ...a.map((x) => (typeof x === 'function' || (x && typeof x === 'object' && !Array.isArray(x)) ? 'obj' : x))])
export const paper = (pages: number, name = 'Sheet', size = [420, 595]): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => {
    const [pw, h] = size
    return {
      getViewport: ({ scale }) => ({ width: pw * scale, height: h * scale, transform: [scale, 0, 0, -scale, 0, h * scale] }),
      render: ({ canvas, viewport }: any) => ({ promise: new Promise<void>((done) => setTimeout(() => { const g = canvas.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 9999, 9999); g.scale(viewport.width / pw, viewport.width / pw); g.fillStyle = '#111'; g.font = '30px sans-serif'; g.fillText(`${name} ${number}`, 40, 60); done() }, 5)), cancel() {} }),
      getTextContent: async () => ({ items: [{ str: `${name} ${number}`, transform: [30, 0, 0, 30, 40, h - 60], width: 150, fontName: 'a', hasEOL: true, dir: 'ltr' }], styles: {} }),
    }
  },
})
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 60)); const [name, n] = String(src).split(':'); return paper(Number(n ?? 6), name) }
export const map1 = [{ label: 'Photos', children: [{ label: 'Summer', value: 42 }, { label: 'Winter', value: 18 }, { label: 'Family', value: 9 }] }, { label: 'Music', children: [{ label: 'Albums', value: 21 }, { label: 'Podcasts', value: 7 }] }, { label: 'System', value: 14 }]
const words = ['harbour', 'bread', 'warm', 'window', 'quiet', 'breakfast', 'garden', 'stairs', 'light', 'kind staff', 'parking', 'noise', 'view', 'bed', 'towels'].map((label, i) => ({ label, value: 60 - i * 3.7, tone: i % 4 === 0 ? ('blue' as const) : undefined }))
const hours = Array.from({ length: 10 }, (_, i) => ({ time: `2026-10-16T${String(12 + i).padStart(2, '0')}:00`, temperature: 18 - i, condition: (['clear', 'rain', 'cloudy'] as const)[i % 3], rain: i % 3 === 1 ? 0.4 : undefined }))
const days = Array.from({ length: 5 }, (_, i) => ({ date: `2026-10-${17 + i}`, high: 20 - i, low: 9 - i, condition: (['clear', 'storm', 'partly-cloudy'] as const)[i % 3] }))
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="600" height="400"><path fill="#4a7a99" d="M0 0h300v200H0z"/><circle cx="150" cy="100" r="60" fill="#f5e6c8"/></svg>')}`
const reader = { detect: async () => (w.codes ?? []).map(([rawValue, x, y, width, height]: any) => ({ rawValue, format: 'qr_code', boundingBox: { x, y, width, height } })) }
export function room() {
  const c = document.createElement('canvas'); Object.assign(c, { width: 640, height: 480 }); const g = c.getContext('2d')!; let n = 0
  setInterval(() => { g.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; g.fillRect(0, 0, 640, 480) }, 50)
  return c.captureStream(20)
}
const steps = [{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Bring your friends', description: 'A trip is better with them.', action: <GlassSoftButton>Invite</GlassSoftButton> }, { value: 'c', label: 'Choose a boat', description: 'There are three.', action: <GlassSoftButton>Look</GlassSoftButton> }, { value: 'd', label: 'Pay', description: 'Later is fine.' }]
const acts = [{ id: 't', label: 'Pasta timer', leading: '⏲', trailing: '4:32', content: <div className="p-2">Pasta is nearly done</div> }, { id: 's', label: 'Now playing', leading: '♪', content: <div className="p-2">Harbour lights</div> }]
export const K: Record<string, (p: any) => ReactNode> = {
  treemap: (p) => <GlassTreemap aria-label="Disk" data={map1} format={(n: number) => `${n} GB`} onActiveChange={say('active')} {...p} />,
  ticket: ({ buttons, ...p }) => <GlassTicket title="Night of the Tides" description="Harbour Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://harbourhall.example/t/48213" number="NT-48213" {...p}>{buttons ? <><GlassSoftButton>Add to wallet</GlassSoftButton><GlassSoftButton>Share</GlassSoftButton></> : null}</GlassTicket>,
  hotspot: (p) => <GlassHotspots aria-label="The boat"><img src={pic} width={600} height={400} alt="" className="w-full" /><GlassHotspot x={42} y={30} label="Sail" onOpenChange={say('open')} {...p}><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription></GlassHotspot><GlassHotspot x={95} y={90} label="Keel" mark="2"><p>Oak</p></GlassHotspot></GlassHotspots>,
  poll: (p) => <GlassPoll question="Where do we meet?" options={[{ value: 'h', label: 'At the harbour', votes: 12 }, { value: 's', label: 'At the station', votes: 7 }, { value: 'c', label: 'Town centre', votes: 3 }]} note="2 days left" onValueChange={say('value')} {...p} />,
  'onboarding-checklist': (p) => <GlassOnboardingChecklist title="Get started" steps={steps} defaultValue={p.value ? undefined : ['a']} onDismiss={say('dismiss')} onValueChange={say('value')} onOpenChange={say('open')} {...p} />,
  'pdf-viewer': (p) => <GlassPdfViewer src="A:6" load={load} aria-label="Paper" onPageChange={say('page')} onZoomChange={say('zoom')} {...p} />,
  'weather-card': (p) => <GlassWeatherCard place="Lisbon" temperature={16} condition="partly-cloudy" high={19} low={11} hours={hours} days={days} note="From the harbour, 14:20" {...p} />,
  'dynamic-island': (p) => <GlassDynamicIsland activities={acts} onExpandedChange={say('expanded')} {...p} />,
  'barcode-scanner': (p) => <GlassBarcodeScanner detector={reader} onScan={(c) => say('scan')(c.value)} onActiveChange={say('active')} {...p} />,
  'gradient-picker': (p) => <GlassGradientPicker aria-label="Cover" onValueChange={say('value')} onValueCommit={say('commit')} {...p} />,
  'gradient-panel': (p) => <GlassGradientPanel aria-label="Cover" onValueChange={say('value')} onValueCommit={say('commit')} {...p} />,
  'masked-input': (p) => <GlassMaskedInput aria-label="Card" mask="#### #### ####" onValueChange={say('value')} {...p} />,
  'word-cloud': (p) => <GlassWordCloud aria-label="Words" data={words} onActiveChange={say('active')} {...p} />,
  'time-zone-picker': (p) => <GlassTimeZonePicker aria-label="Zone" defaultValue={p.value === undefined ? 'Europe/Lisbon' : undefined} onValueChange={say('value')} {...p} />,
  'hold-button': (p) => <GlassHoldButton pendingLabel="Deleting" successLabel="Deleted" onConfirm={() => say('confirm')()} {...p}>{p.text ?? 'Hold to delete'}</GlassHoldButton>,
}
type S = { k?: string; list?: { k: string; p?: any; w?: number }[]; p?: any; at?: string; open?: boolean; width?: number; bg?: string }
export const Stage = () => {
  const [s, set] = useState<S>({})
  w.put = (n: S) => flushSync(() => set(n))
  w.K = K; w.room = room; w.steps = steps; w.acts = acts; w.map1 = map1; w.words = words
  const { k, p = {}, at = 'page', open = false, width, list, bg } = s
  if (list) return <div style={{ background: bg }} className="flex flex-wrap items-start gap-5 p-4">{list.map((one, i) => <div key={i} data-cell="" className="min-w-0" style={{ width: one.w }}>{K[one.k](one.p ?? {})}</div>)}</div>
  if (!k) return <p>none</p>
  const it = <div data-it="" style={{ width }} className="min-w-0 flex-1">{K[k](p)}</div>
  const side = at.startsWith('sheet-') ? (at.slice(6) as 'left') : undefined
  if (side) return <GlassSheet open={open} onOpenChange={(o) => set({ ...s, open: o })}><GlassSheetContent side={side}><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{it}</GlassSheetBody></GlassSheetContent></GlassSheet>
  if (at === 'dialog') return <GlassDialog open={open} onOpenChange={(o) => set({ ...s, open: o })}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{it}</GlassDialogContent></GlassDialog>
  if (at === 'popover') return <div className="p-4"><GlassPopover open={open} onOpenChange={(o) => set({ ...s, open: o })}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Title</GlassPopoverTitle>{it}</GlassPopoverContent></GlassPopover></div>
  if (at === 'accordion') return <div className="p-4"><GlassAccordion value={open ? ['a'] : []}><GlassAccordionItem value="a"><GlassAccordionTrigger>One</GlassAccordionTrigger><GlassAccordionContent>{it}</GlassAccordionContent></GlassAccordionItem></GlassAccordion></div>
  if (at === 'collapsible') return <div className="p-4"><GlassCollapsible open={open}><GlassCollapsibleTrigger>One</GlassCollapsibleTrigger><GlassCollapsibleContent>{it}</GlassCollapsibleContent></GlassCollapsible></div>
  if (at === 'hidden') return <div className="p-4" hidden={!open}>{it}</div>
  if (at === 'carousel') return <div className="p-4"><GlassCarousel aria-label="C" slideSize="380px"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}>{i === 1 ? it : <div className="h-40 bg-neutral-300">{i}</div>}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div>
  if (at === 'fixed') return open ? <div className="fixed inset-x-4 bottom-4 max-h-80 overflow-auto rounded-3xl bg-white p-3 dark:bg-neutral-900">{it}</div> : null
  return <div className="p-4">{it}</div>
}
