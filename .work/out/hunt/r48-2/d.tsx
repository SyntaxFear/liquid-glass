import { useMemo, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))

const DISK = [{ label: 'Home', children: [{ label: 'Photos', value: 214 }, { label: 'Films', value: 168 }, { label: 'Notes', value: 2 }] }, { label: 'Work', children: [{ label: 'Mail', value: 21 }, { label: 'Slides', value: 88 }, { label: 'Backups', value: 130 }] }]
/** What fills a disk: small things left out by a slider, one read in the drawing or the table, thrown away, put back. */
export function Disk() {
  const [least, setLeast] = useState(0); const [gone, setGone] = useState<string[]>([]); const [active, setActive] = useState<number | null>(null); const [picked, setPicked] = useState<string | null>(null)
  const data = useMemo(() => DISK.map((g) => ({ ...g, children: g.children.filter((c) => c.value >= least && !gone.includes(c.label)) })).filter((g) => g.children.length), [least, gone]); const flat = data.flatMap((g) => g.children)
  return <div className="flex w-full max-w-2xl flex-col gap-4 p-3"><RangeSlider label="At least" min={0} max={250} step={10} value={least} onChange={setLeast} />
    <GlassTreemap aria-label="Disk" data={data} height={260} active={active} onActiveChange={(a) => { log('active', a, a === null ? null : flat[a]?.label); setActive(a); if (a !== null) setPicked(flat[a]?.label ?? null) }} format={{ style: 'unit', unit: 'gigabyte' }} />
    <div className="flex items-center gap-3"><p data-p="">{picked ?? 'none'}</p>{picked && <GlassPopconfirm title={`Throw ${picked} away?`} confirmLabel="Throw away" tone="red" onConfirm={async () => { await wait(300); const was = picked; setGone((g) => [...g, was]); setPicked(null); setActive(null); toast(`${was} is gone`, { action: { label: 'Undo', onAction: () => setGone((g) => g.filter((x) => x !== was)) } }) }}>Throw away</GlassPopconfirm>}</div>
    <GlassDataTable aria-label="Things" columns={[{ accessor: 'label', header: 'Name', sortable: true, cell: (c: any) => <GlassSoftButton size="sm" variant="bare" onClick={() => { setActive(flat.findIndex((f) => f.label === c.label)); setPicked(c.label) }}>Show {c.label}</GlassSoftButton> }, { accessor: 'value', header: 'GB', sortable: true, align: 'end' }]} data={flat} rowId={(c: any) => c.label} /><GlassToaster /></div>
}

const WORDS = [['Saudade', 'A longing'], ['Fika', 'A coffee together'], ['Komorebi', 'Sun through leaves']]
/** Words to learn on a stack of cards that turn; a bank card that shows its back while the code is written; a note on the back of a picture, sent from there. */
export function Cards() {
  const [top, setTop] = useState(0); const [side, setSide] = useState(false); const [card, setCard] = useState<any>(null); const [note, setNote] = useState(false)
  return <div className="flex w-full max-w-md flex-col gap-8 p-4"><GlassCardStack aria-label="Words" value={top} onValueChange={(i: number) => { log('top', i); setTop(i) }} className="max-w-72">{WORDS.map(([w, m]) => <GlassFlipCard key={w} variant="bare" aria-label={w} className="h-40 w-full" onFlippedChange={(f) => log('flip', w, f)} front={<div className="size-full p-5"><h3>{w}</h3></div>} back={<div className="size-full p-5"><p>{m}</p></div>} />)}</GlassCardStack>
    <GlassFlipCard aria-label="Bank card" className="h-40 w-full p-5" flipped={side} onFlippedChange={(f) => { log('side', f); setSide(f) }} pressable={false} front={<p>•••• {card?.number?.slice(-4) ?? ''}</p>} back={<p>Code</p>} /><div onFocus={(e) => setSide(/code|cvc|security/i.test((e.target as any).getAttribute('aria-label') ?? '') || /csc/.test((e.target as any).autocomplete ?? ''))} onBlur={() => setSide(false)}><GlassCardInput aria-label="Card" className="w-full" onValueChange={(c) => setCard(c)} /></div>
    <GlassFlipCard aria-label="Postcard" className="h-72 w-full p-5" flipped={note} onFlippedChange={(f) => { log('post', f); setNote(f) }} pressable={false} toggleLabel="Write" front={<div className="h-full"><h3 className="pe-8">Batumi</h3><GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Look</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Batumi</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>} back={<form className="grid gap-3 pe-8" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))); setNote(false) }}><GlassTextarea aria-label="Note" name="note" required rows={2} /><GlassSelect label="To" name="to" defaultValue="nino" options={[{ value: 'nino', label: 'Nino' }, { value: 'mateo', label: 'Mateo' }]} /><GlassSoftButton type="submit">Send</GlassSoftButton></form>} />
    <GlassFlipCard aria-label="Account" className="h-40 w-full p-5" pressable={false} toggleLabel="More" front={<p>Account</p>} back={<GlassHoldButton onConfirm={async () => { log('deleted'); await wait(200) }}>Hold to delete</GlassHoldButton>} /></div>
}

const FIRST = { Search: 'mod+k', Note: 'alt+n', Share: '' } as Record<string, string>
/** Shortcuts in a dialog of settings: recorded, refused, cleared, all put back with an Undo, turned off by a switch; the menu writes them down, the page runs them. */
export function Keys() {
  const [keys, setKeys] = useState(FIRST); const [on, setOn] = useState(true); const [open, setOpen] = useState(false); const run = (n: string) => () => log('run', n)
  useShortcut(on ? keys.Search : '', run('Search')); useShortcut(on ? keys.Note : '', run('Note')); useShortcut(on ? keys.Share : '', run('Share'))
  return <div className="flex gap-3 p-4"><GlassDropdownMenu><GlassDropdownMenuTrigger>File</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{Object.entries(keys).map(([n, k]) => <GlassMenuItem key={n} shortcut={k || undefined} onSelect={run(`menu ${n}`)}>{n}</GlassMenuItem>)}<GlassMenuItem onSelect={() => setOpen(true)}>Shortcuts…</GlassMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassDialog open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }}><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle><div className="mt-3 grid gap-3"><Switch label="On" checked={on} onChange={setOn} />{Object.keys(keys).map((n) => <div key={n} className="flex items-center justify-between gap-3"><span>{n}</span><GlassShortcutRecorder aria-label={n} className="w-52" disabled={!on} placeholder="None" value={keys[n]} onRecordingChange={(r) => log('hears', n, r)} onValueChange={(k) => { log('keys', n, k); setKeys((w) => ({ ...w, [n]: k })) }} refuse={(k) => { const o = Object.keys(keys).find((x) => x !== n && keys[x] === k); return o ? `Used by ${o}` : null }} /></div>)}
      <GlassSoftButton onClick={() => { const was = keys; setKeys(FIRST); toast('Put back', { action: { label: 'Undo', onAction: () => setKeys(was) } }) }}>Put back</GlassSoftButton></div><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster /></div>
}

const photo = (i: number, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><path fill="#d8e6f0" d="M0 0h400v400H0z"/><circle cx="${200 + 120 * Math.sin((i / n) * 6.283)}" cy="200" r="60" fill="#2f5d46"/></svg>`)}`
const VIEWS = Array.from({ length: 24 }, (_, i) => photo(i, 24))
/** A camera: a stick in a sheet from below turns a thing, a slider says how fast, a switch turns the stick off; another stick in a window that is moved and folded. */
export function Cam() {
  const [side, setSide] = useState(0); const [speed, setSpeed] = useState(90); const [on, setOn] = useState(true); const [at, setAt] = useState({ x: 0, y: 0 }); const quick = useRef(speed); quick.current = speed; const [win, setWin] = useState(true)
  return <div className="flex min-h-[700px] w-full flex-col gap-4 p-4"><GlassViewer360 alt="A chair" images={VIEWS} value={side} onValueChange={setSide} className="max-w-60" /><p data-s="">{Math.round(side)} | {at.x.toFixed(0)} {at.y.toFixed(0)}</p>
    <GlassSheet side="bottom"><GlassSheetTrigger>Camera</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Camera</GlassSheetTitle><GlassSheetBody><div className="grid justify-items-center gap-4 p-2"><GlassJoystick label="Turn" disabled={!on} onHold={(v, s) => setSide((a) => (((a + v.x * quick.current * s) % 360) + 360) % 360)} onValueChange={(v) => log('v', +v.x.toFixed(1), +v.y.toFixed(1))} /><RangeSlider label="Speed" min={10} max={200} value={speed} onChange={setSpeed} /><Switch label="Stick" checked={on} onChange={setOn} /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassFloatingWindow title="Move" corner="bottom-end" open={win} onOpenChange={setWin}><div className="p-4"><GlassJoystick size="sm" aria-label="Move" onHold={(v, s) => setAt((a) => ({ x: a.x + v.x * 100 * s, y: a.y + v.y * 100 * s }))} /></div></GlassFloatingWindow></div>
}
