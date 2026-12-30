import { useEffect, useMemo, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const dot = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ICONS = [
  { name: 'file', icon: dot('M6 3h8l4 4v14H6z'), group: 'Files' }, { name: 'braces', icon: dot('M9 4c-4 0 0 8-4 8 4 0 0 8 4 8M15 4c4 0 0 8 4 8-4 0 0 8-4 8'), group: 'Files', keywords: ['json'] },
  { name: 'PencilLine', icon: dot('M4 20l4-1L20 7l-3-3L5 16z'), group: 'Tools' }, { name: 'sun', icon: dot('M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3'), group: 'Weather' },
]
const iconOf = (n: string | null) => ICONS.find((i) => i.name === n)?.icon
type File = { id: string; name: string; icon: string | null; kind: 'json' | 'sketch'; text: string; saved: string; drawing: GlassDrawing | null }
const START: File[] = [
  { id: 'theme', name: 'theme.json', icon: 'braces', kind: 'json', text: '{\n  "radius": 12,\n  "tone": "blue"\n}', saved: '', drawing: null },
  { id: 'sketch', name: 'Sketch of the hall', icon: 'PencilLine', kind: 'sketch', text: '', saved: '', drawing: null },
  { id: 'prices', name: 'prices.json', icon: 'file', kind: 'json', text: '{ "coffee": 3 }', saved: '', drawing: null },
].map((f) => ({ ...f, saved: f.text }) as File)
export function Ide() {
  const [files, setFiles] = useState<File[]>([])
  const [tab, setTab] = useState<string | null>(null)
  const [gone, setGone] = useState<File[]>([])
  const [ask, setAsk] = useState<{ file: File; answer: (v: boolean) => void } | null>(null)
  const [saving, setSaving] = useState<string | null>(null)
  useEffect(() => { const t = setTimeout(() => { setFiles(START); setTab('theme') }, 400); return () => clearTimeout(t) }, [])
  const patch = (id: string, p: Partial<File>) => setFiles((all) => all.map((f) => (f.id === id ? { ...f, ...p } : f)))
  const file = files.find((f) => f.id === tab)
  const items: GlassBrowserTab[] = files.map((f) => ({ value: f.id, label: f.name, icon: <>{iconOf(f.icon)}</>, unsaved: f.text !== f.saved, loading: saving === f.id }))
  const problems = useMemo(() => { if (!file || file.kind !== 'json') return []; try { JSON.parse(file.text); return [] } catch (e: any) { const at = Number(/position (\d+)/.exec(e.message)?.[1] ?? file.text.length); return [{ line: file.text.slice(0, at).split('\n').length, message: e.message }] } }, [file])
  w.state = { files, tab }
  const save = () => { const f = file!; setSaving(f.id); setTimeout(() => { setSaving(null); setFiles((all) => all.map((x) => x.id === f.id ? { ...x, saved: f.text } : x)); say('saved ' + f.id) }, 700) }
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      <GlassPageHeader title="Workshop" sticky={false} actions={<div className="flex items-center gap-3"><GlassBattery value={17} label="Tablet" /><GlassButton size="sm" onClick={save} disabled={!file}>Save</GlassButton></div>} />
      <GlassBrowserTabs
        aria-label="Open files" items={items} value={tab} onValueChange={setTab}
        onItemsChange={(next) => setFiles((all) => { const left = next.map((n) => all.find((f) => f.id === n.value)!); setGone((g) => [...g, ...all.filter((f) => !left.includes(f))]); return left })}
        onAdd={() => { const id = crypto.randomUUID?.() ?? String(Math.random()); setFiles((all) => [...all, { id, name: 'Untitled', icon: null, kind: 'json', text: '', saved: '', drawing: null }]); setTab(id) }}
        onClose={(item) => (item.unsaved ? new Promise<boolean>((answer) => setAsk({ file: files.find((f) => f.id === item.value)!, answer })) : undefined)}
      >
        {files.map((f) => (
          <GlassBrowserTabsPanel key={f.id} value={f.id} className="flex flex-col gap-4">
            <div className="flex items-end gap-3">
              <GlassIconPicker aria-label="Icon of the file" icons={ICONS} value={f.icon} onValueChange={(icon) => { say('icon ' + icon); patch(f.id, { icon }) }} />
              <GlassInput aria-label="Name" value={f.name} onChange={(e: any) => patch(f.id, { name: e.target.value })} className="min-w-0 flex-1" />
              <GlassMenu><GlassMenuTrigger aria-label="More">More</GlassMenuTrigger><GlassMenuContent>
                <GlassMenuItem onSelect={() => patch(f.id, { kind: f.kind === 'json' ? 'sketch' : 'json' })}>Turn into the other kind</GlassMenuItem>
                <GlassMenuItem disabled={!gone.length} onSelect={() => { const last = gone[gone.length - 1]; setGone(gone.slice(0, -1)); setFiles([...files, last]); setTab(last.id) }}>Open the last closed</GlassMenuItem>
              </GlassMenuContent></GlassMenu>
            </div>
            {f.kind === 'json' ? <GlassCodeEditor title={f.name} lang="json" value={f.text} onValueChange={(text) => patch(f.id, { text })} problems={problems} rows={8} /> : <GlassDrawingCanvas aria-label={f.name} value={f.drawing} onValueChange={(drawing) => { say('draw ' + (drawing?.strokes.length ?? 0)); patch(f.id, { drawing }) }} />}
          </GlassBrowserTabsPanel>
        ))}
      </GlassBrowserTabs>
      <GlassDialog open={!!ask} onOpenChange={(open) => { if (!open && ask) { ask.answer(false); setAsk(null) } }}>
        <GlassDialogContent><GlassDialogTitle>Close without saving?</GlassDialogTitle><GlassDialogDescription>{ask?.file.name}</GlassDialogDescription>
          <GlassDialogFooter><GlassButton onClick={() => { ask!.answer(false); setAsk(null) }}>Keep</GlassButton><GlassButton onClick={() => { ask!.answer(true); setAsk(null) }}>Discard</GlassButton></GlassDialogFooter></GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
/** A report of damage: a photograph, a mark on it, an icon and a note, in a form in a dialog over a page that has one too. */
export function Damage() {
  const [sent, setSent] = useState<any>(null)
  const [photo, setPhoto] = useState(false)
  w.photo = setPhoto; w.sent = sent
  const form = (n: string) => (
    <form id={n} className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSent(Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v).slice(0, 40)]))) }}>
      <GlassField name="mark"><GlassFieldLabel>Where is it?</GlassFieldLabel>
        <GlassDrawingCanvas required defaultBrush={{ tool: 'marker' }}>{photo ? <svg viewBox="0 0 400 220" width={400} height={220} className="block h-auto w-full"><rect width="400" height="220" fill="#7ab" /><rect x="90" y="60" width="200" height="90" rx="12" fill="#346" /></svg> : null}</GlassDrawingCanvas>
        <GlassFieldError match="valueMissing">Mark the place.</GlassFieldError></GlassField>
      <GlassField name="sort"><GlassFieldLabel>Sort</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
      <GlassField name="data"><GlassFieldLabel>Reading</GlassFieldLabel><GlassCodeEditor lang="json" rows={3} required /><GlassFieldError match="valueMissing">Paste it.</GlassFieldError></GlassField>
      <GlassButton type="submit">Send</GlassButton>
      <button type="reset">Start again</button>
    </form>
  )
  return <div className="mx-auto max-w-lg">{form('page')}<GlassDialog><GlassDialogTrigger>Another</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Another</GlassDialogTitle>{form('dialog')}</GlassDialogContent></GlassDialog><pre data-out="" className="max-w-full overflow-hidden">{JSON.stringify(sent)}</pre></div>
}
export { drawingToPng, drawingToSvg }
