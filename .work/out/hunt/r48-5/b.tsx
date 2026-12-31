import { useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = (c: string, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${h}"><rect width="400" height="${h}" fill="${c}"/><circle cx="200" cy="${h / 2}" r="60" fill="#fff"/></svg>`)}`
function Marks({ of }: { of: string }) { const [d, setD] = useState<GlassDrawing | null>(null); return <GlassDrawingCanvas aria-label={`Marks on ${of}`} value={d} onValueChange={(v) => { log('ink', v?.strokes.length ?? 0); setD(v) }} className="m-auto w-4/5"><img src={pic('#8ab', 260)} alt="" className="w-full" /></GlassDrawingCanvas> }
const FIRST: GlassQuickLookFile[] = [
  { name: 'Sea.svg', size: 900, src: pic('#28c', 300) }, { name: 'Hill.svg', size: 800, src: pic('#3a5', 200) }, { name: 'Sun.svg', size: 700, src: pic('#e93', 420) },
  { name: 'Door.scan', size: 10, content: <Marks of="Door" /> },
  { name: 'Hall.seats', size: 10, content: <GlassSeatPicker className="m-auto" aria-label="Seats" defaultValue={['A2']} onValueChange={(v) => log('seats', v)} rows={[{ label: 'A', seats: ['A1', 'A2', 'A3'] }, { label: 'B', seats: ['B1', 'B2', 'B3'] }]} /> },
  { name: 'Party.funnel', size: 10, content: <GlassFunnelChart className="m-auto w-4/5" aria-label="Party" data={[{ label: 'Invited', value: 9 }, { label: 'Came', value: 4 }]} onActiveChange={(i) => log('funnel', i)} /> },
  { name: 'Guests.words', size: 10, content: <GlassWordCloud className="m-auto w-4/5" aria-label="Words" data={[{ label: 'quiet', value: 9 }, { label: 'garden', value: 5 }]} onActiveChange={(i) => log('word', i)} /> },
  { name: 'Runs.scatter', size: 10, content: <GlassScatterPlot className="m-auto w-4/5" aria-label="Runs" data={[{ x: 1, y: 2 }, { x: 3, y: 5 }]} x="x" y="y" onActiveChange={(i) => log('point', i)} /> },
  { name: 'Lunch.poll', size: 10, content: <GlassPoll className="m-auto w-72" question="Where?" options={[{ value: 'a', label: 'Lake', votes: 3 }, { value: 'b', label: 'Park', votes: 2 }]} onValueChange={(v) => log('vote', v)} /> },
  { name: 'Light.pad', size: 10, content: <GlassXYPad className="m-auto h-48 w-64" aria-label="Light" x={{ label: 'Across', max: 10 }} y={{ label: 'Up', max: 10 }} defaultValue={{ x: 5, y: 5 }} onValueChange={(v) => log('pad', v.x, v.y)} /> },
]
/** A folder looked through: hearts, a download, a file taken away and back; views of the page's own that have keys. */
export function Folder() {
  const [files, setFiles] = useState(FIRST); const [liked, setLiked] = useState<string[]>([])
  return <div className="w-full max-w-3xl p-3"><GlassToaster /><GlassQuickLook files={files} onIndexChange={(i) => log('index', i)} onOpenChange={(o) => log('open', o)} actions={(f) => <>
    <GlassLikeButton variant="soft" size="lg" label="Like" count={liked.includes(f.name) ? 3 : 2} pressed={liked.includes(f.name)} onPressedChange={(on) => setLiked((l) => (on ? [...l, f.name] : l.filter((x) => x !== f.name)))} />
    <GlassDownloadButton key={f.name} variant="soft" size="lg" iconOnly label={`Download ${f.name}`} onDownload={async ({ progress }) => { for (let i = 1; i < 5; i++) { progress(i / 5); await wait(120) } log('got', f.name) }} />
    <GlassSoftButton size="lg" variant="bare" iconOnly aria-label="Delete" onClick={() => { const at = files.indexOf(f as any); setFiles(files.filter((x) => x !== f)); toast(`${f.name} deleted`, { action: { label: 'Undo', onAction: () => setFiles((l) => [...l.slice(0, at), f as any, ...l.slice(at)]) } }) }}><Glyph name="trash" /></GlassSoftButton></>}>
    <GlassMasonryGrid columnWidth={160}>{files.map((f, i) => f.src ? <GlassQuickLookItem key={f.name} index={i} aria-label={f.name} className="overflow-hidden rounded-2xl"><img src={f.src} alt="" className="block w-full" /></GlassQuickLookItem> : <GlassQuickLookItem key={f.name} index={i} />)}</GlassMasonryGrid></GlassQuickLook></div>
}
const png = async (d: GlassDrawing) => (await fetch(drawingToPng(d))).blob()
/** A book of sketches: a tab a page, one canvas for all, saved as a picture; a name under it. */
export function Book() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'p1', label: 'Porch' }, { value: 'p2', label: 'Boat' }]); const [tab, setTab] = useState<string | null>('p1'); const [pages, setPages] = useState<Record<string, GlassDrawing | null>>({}); const d = (tab && pages[tab]) || null
  const [own, setOwn] = useState(false); const [sent, setSent] = useState('')
  return <form className="flex w-full max-w-xl flex-col gap-3 p-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setSent([...f].map(([k, v]) => `${k}:${String(v).length}`).join(' ')) }} onReset={() => setPages({})}>
    <GlassBrowserTabs aria-label="Pages" items={tabs.map((t) => ({ ...t, unsaved: !!pages[t.value] }))} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const v = `p${tabs.length + 1}`; setTabs([...tabs, { value: v, label: `Page ${tabs.length + 1}` }]); setTab(v) }}>
      {own ? tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted><GlassDrawingCanvas aria-label={t.label} name={t.value} defaultValue={null} /></GlassBrowserTabsPanel>) : tab && <GlassBrowserTabsPanel value={tab}><GlassDrawingCanvas aria-label="Page" name="page" value={d} onValueChange={(v) => { log('ink', tab, v?.strokes.length ?? 0); setPages((p) => ({ ...p, [tab]: v })) }} /></GlassBrowserTabsPanel>}</GlassBrowserTabs>
    <div className="flex flex-wrap gap-2"><GlassDownloadButton disabled={!d} filename={`${tab}.png`} label="Save" successLabel="Saved" onDownload={() => png(d!)} onDownloaded={() => log('saved', tab)} /><GlassButton onClick={() => setOwn(!own)}>{own ? 'One sheet' : 'Own sheets'}</GlassButton><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
    <GlassSignaturePad name="sign" /><p data-sent="">{sent}</p><p data-in="">{Object.entries(pages).map(([k, v]) => `${k}=${v?.strokes.length ?? 0}`).join()}</p>
    <GlassFloatingWindow title="Notes" corner="bottom-end" width={260} height={260} defaultMinimized><GlassDrawingCanvas aria-label="Notes" size="sm" className="h-full" onValueChange={(v) => log('note', v?.strokes.length ?? 0)} /></GlassFloatingWindow></form>
}
