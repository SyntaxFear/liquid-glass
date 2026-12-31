import { useEffect, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const w = globalThis as any; w.L = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Cover = { id: number; name: string; ground: string; ink: GlassDrawing | null; likes: number }
const line = (n: number): GlassDrawing => ({ width: 320, height: 288, strokes: [{ tool: 'pen', color: '#ffffff', thickness: 6, points: Array.from({ length: 12 }, (_, i) => ({ x: 30 + i * 22, y: 140 + Math.sin(i + n) * 60 })) } as any] })
const FIRST: Cover[] = [['Sea', 'linear-gradient(135deg, #00c3d0, #0088ff)'], ['Dusk', 'linear-gradient(90deg, #ff2d55, #6155f5)'], ['Field', 'linear-gradient(45deg, #34c759, #00c3d0)']].map(([name, ground], i) => ({ id: i + 1, name, ground, ink: null, likes: i * 3 }))
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
export function Studio() {
  const [tab, setTab] = useState('all'); const [all, setAll] = useState<Cover[] | null>(null); const [edit, setEdit] = useState<Cover | null>(null); const [open, setOpen] = useState(false); const [ask, setAsk] = useState(false)
  const [mode, setMode] = useState('draw'); const [dark, setDark] = useState(false); const [n, setN] = useState(0); const [zoom, setZoom] = useState<Cover | null>(null); const [fails, setFails] = useState(true)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { const t = setTimeout(() => setAll(FIRST), 500); return () => clearTimeout(t) }, [])
  w.edit = edit; const saved = all?.find((c) => c.id === edit?.id)
  const dirty = !!edit && JSON.stringify(edit) !== JSON.stringify(saved ?? { id: edit.id, name: '', ground: FIRST[1].ground, ink: null, likes: 0 })
  const start = (c?: Cover) => { setEdit(c ?? { id: 10 + n, name: '', ground: FIRST[1].ground, ink: null, likes: 0 }); setN(n + 1); setMode('draw'); setOpen(true) }
  const art = (c: Cover, h?: number) => <div className="overflow-hidden rounded-xl" style={{ background: c.ground, height: h }}>{c.ink ? <img alt={c.name} className="block h-full w-full object-contain" src={`data:image/svg+xml,${encodeURIComponent(drawingToSvg(c.ink))}`} /> : <div style={{ height: 80 + c.id * 20 }} />}</div>
  const drop = (c: Cover) => { const at = all!.indexOf(c); setAll((a) => a!.filter((x) => x !== c)); toast(`${c.name} deleted`, { action: { label: 'Undo', onAction: () => setAll((a) => [...a!.slice(0, at), c, ...a!.slice(at)]) } }) }
  return <div className="min-h-dvh text-neutral-900 dark:text-white"><GlassToaster />
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'all', label: 'Covers', icon: dot }, { value: 'set', label: 'Theme', icon: dot }]} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" />
    <main className="mx-auto max-w-4xl px-4 pt-6 pb-32">
      <div className="mb-4 flex items-center gap-2"><h1 className="flex-1 text-2xl font-semibold">Covers</h1><GlassButton onClick={() => setDark((d) => !d)}>Theme</GlassButton><GlassButton onClick={() => start()}>New</GlassButton></div>
      {tab === 'all' && <GlassMasonryGrid columnWidth={150} className="gap-4">{(all ?? []).map((c) => <GlassPanel key={c.id} className="p-3" data-c={c.name}>
        <button className="block w-full" aria-label={`See ${c.name}`} onClick={() => setZoom(c)}>{art(c)}</button>
        <div className="mt-2 flex items-center justify-between gap-1"><b>{c.name}</b><GlassLikeButton variant="soft" size="sm" label={`Like ${c.name}`} count={c.likes} onPressedChange={async () => { await wait(200) }} /></div>
        <div className="mt-2 flex items-center justify-between gap-1"><GlassDownloadButton variant="soft" size="sm" iconOnly disabled={!c.ink} label={`Get ${c.name}`} filename={`${c.name}.png`} onDownload={async () => (await fetch(drawingToPng(c.ink))).blob()} onDownloaded={() => w.L.push('got ' + c.name)} />
          <GlassMenu><GlassMenuTrigger size="sm" aria-label={`More about ${c.name}`}>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => start(c)}>Change</GlassMenuItem><GlassMenuItem onSelect={() => setAll((a) => [...a!, { ...c, id: 50 + n, name: c.name + ' copy' }]) || setN(n + 1)}>Copy</GlassMenuItem><GlassMenuItem onSelect={() => drop(c)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu></div></GlassPanel>)}</GlassMasonryGrid>}
      {tab === 'set' && <div className="flex flex-wrap items-start gap-8"><GlassForm className="w-72" onSubmit={async (v: any) => { w.L.push(JSON.stringify(v)); await wait(300) }}><GlassField name="base"><GlassFieldLabel>Base</GlassFieldLabel><GlassGradientPicker defaultValue="linear-gradient(90deg, #34c759, #0088ff)" className="w-full" /></GlassField><GlassFormMessage sent="Set." /><div className="flex gap-2"><GlassButton type="reset">Reset</GlassButton><GlassFormSubmit>Set</GlassFormSubmit></div></GlassForm>
        <GlassHotspots aria-label="Preview" className="w-72"><div className="h-60 rounded-2xl" style={{ background: FIRST[0].ground }} /><GlassHotspot x={50} y={40} label="Title"><GlassPopoverTitle>Title</GlassPopoverTitle><GlassPopoverDescription>Set in white.</GlassPopoverDescription></GlassHotspot></GlassHotspots></div>}
    </main>
    <GlassBackToTop className="bottom-28" after={200} />
    <GlassSheet side="right" open={open} dismissible={!dirty} onDismissAttempt={() => setAsk(true)} onOpenChange={(o) => { if (!o) setOpen(false) }}><GlassSheetContent><GlassSheetTitle>{saved ? `Change ${saved.name}` : 'New cover'}</GlassSheetTitle><GlassSheetBody>
      {edit && <GlassForm key={edit.id} className="flex flex-col gap-4" onSubmit={async (v: any) => { w.L.push(Object.keys(v).join() + ' ' + String(v.sketch).slice(0, 14)); await wait(400); if (fails) { setFails(false); return { name: 'That name is taken.' } } setAll((a) => a!.some((c) => c.id === edit.id) ? a!.map((c) => c.id === edit.id ? edit : c) : [edit, ...a!]); setOpen(false); toast.success(`${edit.name} kept`) }}>
        <GlassTabs aria-label="What" value={mode} onValueChange={setMode} options={[{ value: 'draw', label: 'Drawing' }, { value: 'ground', label: 'Ground' }]} />
        {mode === 'draw' ? <GlassField name="sketch"><GlassFieldLabel>Sketch</GlassFieldLabel><GlassDrawingCanvas required value={edit.ink} onValueChange={(ink) => setEdit((e) => e && { ...e, ink })} colors={['#ffffff', '#000000', '#ffcc00']}><div className="h-56" style={{ background: edit.ground }} /></GlassDrawingCanvas><GlassFieldError match="valueMissing">Draw something.</GlassFieldError></GlassField>
          : <GlassGradientPanel aria-label="Ground" value={edit.ground} onValueChange={(ground) => setEdit((e) => e && { ...e, ground })} presets={FIRST.map((f) => ({ value: f.ground, label: f.name }))} />}
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={edit.name} onChange={(e) => { const name = e.target.value; setEdit((x) => x && { ...x, name }) }} className="w-full" /><GlassFieldError match="valueMissing">Name it.</GlassFieldError></GlassField>
        <GlassFormMessage /><GlassFormSubmit>Keep it</GlassFormSubmit></GlassForm>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={ask} onOpenChange={setAsk} alert><GlassDialogContent><GlassDialogTitle>Leave it?</GlassDialogTitle><GlassDialogDescription>What you drew is lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Go on</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setOpen(false)}>Leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={!!zoom} onOpenChange={(o) => !o && setZoom(null)}><GlassDialogContent><GlassDialogTitle>{zoom?.name}</GlassDialogTitle>{zoom && art(zoom, 260)}<GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => start(zoom!)}>Change</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
