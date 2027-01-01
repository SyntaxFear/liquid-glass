import { useEffect, useRef, useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { createDialogController, GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogClose, GlassDialogFooter, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h16M12 4v16" /></svg>
const text = (w: string) => `data:text/plain,${encodeURIComponent(w)}`
function wav(sec: number, hz: number) { const r = 8000, n = sec * r, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128 + 20 * Math.sin((i * hz * 6.28) / r)); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
// A beekeeper's apiaries: make one, rename it, sell it.
export function Spaces() {
  const [all, setAll] = useState([{ value: 'a', name: 'Lime wood', detail: '12 hives' }, { value: 'b', name: 'Mill', detail: '3 hives' }]), [at, setAt] = useState<string | null>('a'), [add, setAdd] = useState(false)
  return <main className="flex flex-col items-start gap-4 p-6 text-neutral-900 dark:text-white">
    <GlassWorkspaceSwitcher workspaces={all} value={at} onValueChange={async (v) => { await wait(v === 'b' ? 900 : 200); say('at ' + v); setAt(v) }} onAdd={() => setAdd(true)} addLabel="New apiary"><GlassMenuItem onSelect={() => { const rest = all.filter((o) => o.value !== at); setAll(rest); setAt(rest[0]?.value ?? null) }}>Sell this one</GlassMenuItem></GlassWorkspaceSwitcher>
    <p>{all.find((o) => o.value === at)?.detail ?? 'None'}</p><GlassSoftButton onClick={() => setAll((l) => l.map((o) => o.value === at ? { ...o, name: 'Lime wood by the old railway bridge' } : o))}>Rename</GlassSoftButton>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>New apiary</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { await wait(300); setAll((l) => [...l, { value: v.name, name: v.name, detail: 'No hives yet' }]); setAt(v.name); setAdd(false) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /></GlassField><GlassFormSubmit>Make</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog></main>
}
// Files of a case: a question before one is deleted, a menu beside the arrows, a dialog the list stands in.
const FILES: GlassQuickLookFile[] = ['One', 'Two', 'Three', 'Four'].map((n) => ({ name: n + '.txt', size: 2000, src: text('This is ' + n) }))
export function Look() {
  const [files, setFiles] = useState(FILES), [ask, setAsk] = useState(false), [notes, setNotes] = useState<Record<string, string>>({}), [i, setI] = useState(0), [side, setSide] = useState('text')
  const shown = files.map((f) => side === 'note' ? { ...f, content: <div className="p-5"><textarea aria-label="Note" className="h-40 w-full bg-transparent" value={notes[f.name] ?? ''} onChange={(e) => setNotes({ ...notes, [f.name]: e.target.value })} /></div> } : f)
  return <main className="p-6 text-neutral-900 dark:text-white"><GlassDialog><GlassDialogTrigger>Papers</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Papers of the case</GlassDialogTitle>
    <GlassQuickLook files={shown} index={i} onIndexChange={(n) => { say('index ' + n); setI(n) }} actions={(f, n) => <>
      <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="More"><Glyph name="more" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setSide(side === 'note' ? 'text' : 'note')}>{side === 'note' ? 'The text' : 'My note'}</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Move to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('moved ' + f.name)}>Archive</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassMenuContent></GlassMenu>
      <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="Delete"><Glyph name="trash" /></GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete {f.name}?</GlassDialogTitle><GlassInput aria-label="Why" /><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setFiles((l) => l.filter((_, k) => k !== n))}>Delete it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>}>
      <div className="flex flex-wrap gap-4">{files.map((f, k) => <GlassQuickLookItem key={f.name} index={k} />)}</div></GlassQuickLook></GlassDialogContent></GlassDialog></main>
}
// A phone's sheet of a greenhouse: sliders pulled up and down in it, in a form.
export function House() {
  const [v, setV] = useState(40), [log, setLog] = useState('')
  return <main className="p-6 text-neutral-900 dark:text-white"><GlassSheet><GlassSheetTrigger>Greenhouse {v}%</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Greenhouse</GlassSheetTitle><GlassSheetBody><form onSubmit={(e) => { e.preventDefault(); setLog(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}><GlassControlCenter variant="bare" aria-label="Greenhouse" className="w-full">
    <GlassControlSlider name="vent" label="Vent" icon={<I />} value={v} onValueChange={setV} onValueCommit={(n) => say('vent ' + n)} /><GlassControlSlider name="shade" label="Shade" icon={<I />} defaultValue={20} onValueCommit={(n) => say('shade ' + n)} /><GlassControlGroup label="Water"><GlassControlToggle label="Mist" icon={<I />} /><GlassControlToggle label="Drip" icon={<I />} defaultPressed /></GlassControlGroup>
    <GlassControlToggle columns={4} label="Night" description={log || 'Nothing sent'} icon={<I />} /><GlassControlSlider name="heat" orientation="horizontal" label="Heat" icon={<I />} min={5} max={30} step={0.5} defaultValue={18} format={(n) => `${n} degrees`} onValueCommit={(n) => say('heat ' + n)} /><GlassControlTile label="Water tank" rows={2}><div className="p-4"><GlassStorageMeter label="Tank" size="sm" max={900} format={(n) => `${Math.round(n)} l`} freeLabel={null} data={[{ label: 'Rain', value: 9 * v }, { label: 'Mains', value: v > 50 ? 0 : 200 }]} /></div></GlassControlTile></GlassControlCenter><div className="mt-4 flex gap-2"><GlassSoftButton type="reset">Reset</GlassSoftButton><GlassSoftButton type="submit" variant="solid">Send</GlassSoftButton></div></form></GlassSheetBody></GlassSheetContent></GlassSheet></main>
}
// An audio guide: two languages, the song that plays is taken off, the list changes.
export function Guide() {
  const [lang, setLang] = useState('en'), [files, setFiles] = useState<string[]>([]), [gone, setGone] = useState<string[]>([])
  useEffect(() => setFiles([wav(4, 200), wav(3, 300), wav(4, 350)]), [])
  const t = { en: ['The gate', 'The well', 'The tower'], ka: ['კარიბჭე', 'ჭა', 'კოშკი'] }[lang as 'en']
  const list = ['gate', 'well', 'tower'].map((id, i) => ({ id, title: t[i], src: files[i] ?? '', duration: [4, 3, 4][i] })).filter((s) => !gone.includes(s.id))
  return <main className="flex flex-col items-start gap-4 p-6 text-neutral-900 dark:text-white"><GlassTabs aria-label="Language" value={lang} onValueChange={setLang} options={[{ value: 'en', label: 'English' }, { value: 'ka', label: 'ქართული' }]} />
    <GlassPlaylist title={lang === 'en' ? 'Castle' : 'ციხე'} tracks={list} speeds={[1, 1.5, 2]} onValueChange={(v) => say('on ' + v)} onRepeatChange={(r) => say('repeat ' + r)} trackActions={(s) => [{ label: 'Skip it', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setGone((g) => [...g, s.id]) }]} className="w-80" /><GlassSoftButton onClick={() => setGone([])}>All again</GlassSoftButton></main>
}
// A call in a room: somebody speaks ten times a second, the screen button comes once allowed.
export function Call() {
  const [l, setL] = useState(0), [ok, setOk] = useState(false), [st, setSt] = useState<string | undefined>('Connecting'), [at, setAt] = useState<Date | null>(null), [cam, setCam] = useState(false)
  useEffect(() => { const t = setInterval(() => setL(Math.random()), 100), u = setTimeout(() => { setSt(undefined); setAt(new Date()) }, 1500), w = setTimeout(() => setOk(true), 2500); return () => { clearInterval(t); clearTimeout(u); clearTimeout(w) } }, [])
  return <main className="relative h-[500px] bg-[#264653] text-white"><p className="p-4">{cam ? 'No picture' : 'Picture'}</p><GlassCallControls status={st} startedAt={at} className="absolute inset-x-0 bottom-6"><GlassCallControl kind="microphone" level={l} /><GlassCallControl kind="camera" pressed={cam} onPressedChange={(p) => { say('cam ' + p); setCam(p) }} />{ok && <GlassCallControl kind="screen" />}<GlassCallControl kind="captions" disabled={!ok} /><GlassCallAction kind="leave" onAction={async () => { await wait(400); throw new Error('line') }} onActionError={() => setSt('Could not leave')} /></GlassCallControls></main>
}
// The teams of a school: apps that come late, one that opens a dialog.
export function Apps() {
  const [apps, setApps] = useState<{ value: string; label: string; color?: string; href?: string }[]>([]), [all, setAll] = useState(false), [open, setOpen] = useState(false)
  return <main className="flex justify-end p-6 text-neutral-900 dark:text-white"><GlassAppSwitcher align="end" open={open} onOpenChange={(o) => { setOpen(o); if (o && !apps.length) setTimeout(() => setApps(['Marks', 'Register', 'Canteen', 'Library', 'Buses'].map((n) => ({ value: n, label: n, href: '#' + n }))), 900) }} value="Canteen" apps={apps} empty="Looking for your apps"><GlassSoftButton onClick={() => { setOpen(false); setAll(true) }}>More apps</GlassSoftButton></GlassAppSwitcher><GlassDialog open={all} onOpenChange={setAll}><GlassDialogContent><GlassDialogTitle>More apps</GlassDialogTitle><GlassDialogDescription>Ask the office.</GlassDialogDescription><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
// A vet's drawing: where it hurts, by animal; a colour of one's own; saved late, in a dialog.
export function Vet() {
  const [who, setWho] = useState('cat'), [d, setD] = useState<Record<string, GlassDrawing | null>>({}), [broad, setBroad] = useState(4), [wide, setWide] = useState(false)
  return <main className="p-6 text-neutral-900 dark:text-white"><GlassDialog><GlassDialogTrigger>Where it hurts</GlassDialogTrigger><GlassDialogContent className={wide ? 'max-w-2xl!' : ''}><GlassDialogTitle>Where it hurts</GlassDialogTitle><GlassSelect label="Animal" value={who} onValueChange={(v: any) => setWho(v)} options={[{ value: 'cat', label: 'Cat' }, { value: 'dog', label: 'Dog' }]} />
    <GlassDrawingCanvas aria-label={who} brush={{ thickness: broad }} onBrushChange={(b) => setBroad(b.thickness)} value={d[who] ?? null} onValueChange={(n) => { say(who + ' ' + (n?.strokes.length ?? 0)); setTimeout(() => setD((o) => ({ ...o, [who]: n })), 150) }} className="h-72 w-full" /><div className="flex gap-2"><GlassSoftButton onClick={() => setWide(!wide)}>Wider</GlassSoftButton><GlassDialogClose>Done</GlassDialogClose></div></GlassDialogContent></GlassDialog></main>
}
