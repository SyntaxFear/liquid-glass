import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)

const saved: Record<string, Partial<GlassAddress>> = { home: { country: 'GB', line1: '10 Downing Street', city: 'London', postalCode: 'SW1A 2AA' }, work: { country: 'US', line1: '1 Main Street', city: 'Boston', region: 'MA', postalCode: '02108' } }
let asked = 0
const find = (q: string, signal: AbortSignal): Promise<GlassAddressOption[]> => new Promise((y, n) => { const t = setTimeout(() => (++asked % 3 === 2 ? n(new Error('no')) : y([{ value: 'a', label: q + ' Road', address: { line1: q + ' Road', city: 'Bath', postalCode: 'BA1 1AA' } }, { value: 'b', label: q + ' Lane', address: async () => { await new Promise((d) => setTimeout(d, 300)); return { line1: q + ' Lane', city: 'York', postalCode: 'YO1 7HH' } } }])), 200); signal.addEventListener('abort', () => clearTimeout(t)) })
/** Where it goes: an address that is known, or a new one; it is mended in a sheet, whose sending fails once. */
export function Ship() {
  const [which, setWhich] = useState<string | null>('home'); const [book, setBook] = useState(saved); const [a, setA] = useState<Partial<GlassAddress> | null>(saved.home); const [open, setOpen] = useState(false); const n = useRef(0)
  const take = (v: string | null) => { log('which', v); setWhich(v); setA(v && v !== 'new' ? book[v] : null); if (v === 'new') setOpen(true) }
  return <div className="w-full max-w-lg"><GlassChoiceCardGroup aria-label="Where to" value={which} onValueChange={take}>
    {Object.entries(book).map(([k, v]) => <GlassChoiceCard key={k} value={k} title={k} description={`${v.line1}, ${v.city}`} />)}<GlassChoiceCard value="new" title="Somewhere else" />
  </GlassChoiceCardGroup>
  <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Edit</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Address</GlassSheetTitle><GlassSheetBody>
    <GlassForm onSubmit={async (s: Record<string, string>) => { log('sent', s); await new Promise((d) => setTimeout(d, 300)); if (++n.current % 2) return { 'to.city': 'We do not go there.' }; const k = which === 'new' ? 'new' + n.current : which!; setBook((b) => ({ ...b, [k]: { ...a } })); setWhich(k); setOpen(false) }}>
      <GlassAddressInput name="to" required legend="Where to" value={a} loadOptions={find} onValueChange={(v, { option }) => { log('a', [v.country, v.line1, v.city, v.postalCode].join('|'), option?.value); setA(v) }} />
      <GlassFormMessage sent="Saved." /><GlassFormSubmit>Save</GlassFormSubmit>
    </GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
const photo = (c: string, n: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="${c}"/>${Array.from({ length: 54 }, (_, i) => `<text x="${(i % 9) * 100 + 20}" y="${Math.floor(i / 9) * 100 + 60}" font-size="40" fill="white">${n}${i}</text>`).join('')}</svg>`)}`
const colors = { red: '#b91c1c', blue: '#1d4ed8', green: '#15803d' }
/** A shoe: its colour changes the photo under the lens; the same large in a dialog; its label on the back of a card. */
export function Shoe() {
  const [c, setC] = useState<keyof typeof colors | null>('red'); const k = c ?? 'red'
  const lens = <GlassMagnifier zoom={2.5} detail={photo(colors[k], k[0].toUpperCase())} className="aspect-[3/2]"><img src={photo(colors[k], k[0])} alt={'The shoe in ' + k} /></GlassMagnifier>
  const pick = <GlassToggleGroup aria-label="Colour" deselectable={false} value={c} onValueChange={(v) => setC(v as any)}>{Object.keys(colors).map((x) => <GlassToggleGroupItem key={x} value={x}>{x}</GlassToggleGroupItem>)}</GlassToggleGroup>
  return <div className="flex w-full max-w-md flex-col gap-4">{lens}{pick}
    <GlassDialog><GlassDialogTrigger>Larger</GlassDialogTrigger><GlassDialogContent className="max-w-xl"><GlassDialogTitle>{k}</GlassDialogTitle>{lens}{pick}</GlassDialogContent></GlassDialog>
    <GlassFlipCard className="h-80" onFlippedChange={(f) => log('flip', f)} front={<p>Label</p>} back={lens} />
  </div>
}
/** A mix in a window: two settings to compare, a menu that sets it flat, undo. */
export function Mix() {
  const [ab, setAb] = useState<'a' | 'b'>('a'); const [v, setV] = useState({ a: [0, 0, 0, 0, 0, 0], b: [6, 3, 0, 0, 3, 6] }); const [past, setPast] = useState<(typeof v)[]>([]); const start = useRef(v)
  const set = (x: number[]) => { setPast((p) => [...p, v]); setV({ ...v, [ab]: x }) }
  return <div className="h-[36rem] w-full"><GlassFloatingWindow inline title="Sound" width={360} height={420}><div className="flex flex-col gap-3 p-3">
    <GlassTabs aria-label="Setting" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={ab} onValueChange={(x) => { log('ab', x); setAb(x) }} />
    <GlassContextMenu><GlassContextMenuTrigger><GlassEqualizer aria-label="Bands" className="w-full" value={v[ab]} onValueChange={(x) => { log('v', x.join()); setV((o) => ({ ...o, [ab]: x })) }} onValueCommit={(x) => { log('commit', x.join()); setPast((p) => [...p, start.current]); start.current = { ...v, [ab]: x } }} /></GlassContextMenuTrigger>
      <GlassContextMenuContent><GlassMenuItem onSelect={() => { set([0, 0, 0, 0, 0, 0]) }}>Flat</GlassMenuItem><GlassMenuItem onSelect={() => setV({ a: v.b, b: v.b })}>Same as B</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
    <div className="flex gap-2"><GlassButton disabled={!past.length} onClick={() => { const p = past.at(-1)!; setPast(past.slice(0, -1)); setV(p); start.current = p }}>Undo</GlassButton></div>
    <output data-v="">{v[ab].join()}</output></div></GlassFloatingWindow></div>
}
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const files = [{ value: 'g', label: 'Guide', src: '/guide.pdf' }, { value: 'h', label: 'Harbour', src: '/guide.pdf?2' }, { value: 'x', label: 'Lost', src: '/no-such.pdf' }]
/** A desk: a tab for each file, each where it was left; notes that lead to their page; the file saved. */
export function Desk() {
  const [tabs, setTabs] = useState(files); const [on, setOn] = useState<string | null>('g'); const [page, setPage] = useState<Record<string, number>>({}); const [notes, setNotes] = useState<GlassComment[]>([{ id: '1', author: 'Ana', body: 'See the map', time: '2026-10-16T09:00Z' } as any])
  const f = tabs.find((t) => t.value === on)
  return <div className="flex w-full flex-col gap-3">
    <GlassBrowserTabs aria-label="Files" items={tabs} onItemsChange={(t) => setTabs(t as any)} value={on} onValueChange={(v) => { log('tab', v); setOn(v) }} />
    <div className="flex gap-2"><GlassButton onClick={() => setTabs(files)}>All files</GlassButton><GlassButton onClick={() => setPage((p) => ({ ...p, [on!]: 3 }))}>To page 3</GlassButton></div>
    <GlassPdfViewer src={f?.src ?? null} load={openPdf} aria-label={f?.label ?? 'No file'} page={page[on ?? ''] ?? 1} onPageChange={(n) => { log('page', on, n); setPage((p) => ({ ...p, [on ?? '']: n })) }} onError={() => log('error', on)} actions={<GlassDownloadButton iconOnly href={f?.src} label={'Save ' + f?.label} />} className="h-[28rem] max-w-lg" />
    <GlassCommentThread comments={notes} onSend={(t) => { log('note', t); setNotes((n) => [...n, { id: String(n.length + 1), author: 'You', mine: true, body: `Page ${page[on!] ?? 1}: ${t}`, time: '2026-10-16T10:00Z' } as any]) }} />
  </div>
}
