import { useEffect, useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => { (w().log ??= []).push(x) }

/** A drawing app: its tools have keys, set in a popover; one that is taken goes over to the new one; the page opens its search by one of them. */
export const Tools = () => {
  const first = { search: 'mod+k', brush: 'mod+b', undo: 'mod+z' }
  const [k, set] = useState<Record<string, string>>(first), [open, setOpen] = useState(false)
  useShortcut(k.search, () => setOpen(true)); useShortcut(k.brush, () => say('brush'))
  return <div className="grid justify-items-start gap-4"><GlassPopover><GlassPopoverTrigger>Keys</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Keys</GlassPopoverTitle><div className="grid gap-3">{Object.keys(first).map((n) => <GlassShortcutRecorder key={n} aria-label={n} className="w-full" value={k[n]} onValueChange={(v) => { say(n, v); set((all) => ({ ...Object.fromEntries(Object.entries(all).map(([m, x]) => [m, x === v && v ? '' : x])), [n]: v })) }} />)}<GlassButton onClick={() => set(first)}>Defaults</GlassButton></div></GlassPopoverContent></GlassPopover>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Search</GlassDialogTitle><input aria-label="q" /></GlassDialogContent></GlassDialog><output id="k">{JSON.stringify(k)}</output></div>
}

/** Rooms by the hour: a day before or after, the cell that is read is booked by a button under it. */
export const Rooms = () => {
  const [day, setDay] = useState(0), [at, setAt] = useState<{ row: number; column: number } | null>(null), [more, setMore] = useState<Record<string, number>>({})
  const rows = day === 2 ? ['Oak'] : ['Oak', 'Elm', 'Room with a very long name'], columns = Array.from({ length: 10 }, (_, i) => `${8 + i}:00`)
  const data = rows.map((_, r) => columns.map((_, c) => (day === 1 && r === 1 ? null : ((r * 3 + c * 5 + day) % 9) + (more[`${day}-${r}-${c}`] ?? 0))))
  return <GlassPanel className="grid w-full max-w-xl gap-4 p-4"><div className="flex gap-2"><GlassButton onClick={() => setDay(Math.max(0, day - 1))}>Before</GlassButton><GlassButton onClick={() => setDay(Math.min(2, day + 1))}>After</GlassButton></div><GlassHeatmap aria-label="Rooms" rows={rows} columns={columns} data={data} active={at} onActiveChange={(x) => { say(x); setAt(x) }} max={12} /><GlassButton disabled={!at || !rows[at.row]} onClick={() => at && setMore((m) => ({ ...m, [`${day}-${at.row}-${at.column}`]: (m[`${day}-${at.row}-${at.column}`] ?? 0) + 1 }))}>{at && rows[at.row] ? `Book ${rows[at.row]} ${columns[at.column]}` : 'Point at an hour'}</GlassButton></GlassPanel>
}
/** Reading days by year; today is counted up; the first day of the week by a select. */
export const Reading = () => {
  const [y, setY] = useState('2026'), [n, setN] = useState(3), [ws, setWs] = useState<string | null>('1')
  const data = useMemo(() => Array.from({ length: y === '2026' ? 120 : 30 }, (_, i) => ({ date: new Date(Date.UTC(+y, 0, 1 + i * 3)).toISOString().slice(0, 10), value: i % 7 })), [y])
  return <div className="grid w-full gap-4"><GlassTabs aria-label="Year" value={y} onValueChange={setY} options={['2024', '2025', '2026'].map((v) => ({ value: v, label: v }))} /><GlassHeatmapDays aria-label="Pages" data={[...data, { date: `${y}-12-29`, value: n }]} from={`${y}-01-01`} to={`${y}-12-31`} missing={0} weekStartsOn={+ws!} format={(v) => `${v} pages`} /><GlassSelect label="Week from" value={ws} onValueChange={setWs} options={[{ value: '1', label: 'Monday' }, { value: '0', label: 'Sunday' }]} /><GlassNumberInput aria-label="Today" value={n} onValueChange={(v) => setN(v ?? 0)} /></div>
}

/** A meeting between two places: a slider moves the hour, a clock stands in each row; then to now. */
export const Meet = () => {
  const [h, setH] = useState(9), [now, setNow] = useState(false), at = now ? undefined : Date.UTC(2026, 9, 25, 0) + h * 3600_000
  return <GlassPanel className="grid w-full max-w-md gap-4 p-4"><div className="flex justify-around gap-3">{[['Lisbon', 'Europe/Lisbon'], ['Kathmandu', 'Asia/Kathmandu'], ['St. John’s', 'America/St_Johns']].map(([n, z]) => <GlassAnalogClock key={n} size="sm" variant="bare" label={n} timeZone={z} at={at} />)}</div><RangeSlider label="Hour" min={0} max={23.5} step={0.5} value={h} onChange={setH} /><Switch label="Now" checked={now} onChange={setNow} /></GlassPanel>
}
/** On a photo, with a second hand, wide as its place; a button puts it away. */
export const Wall = () => { const [on, set] = useState(true); return <div className="w-full max-w-xs"><div className="bg-[#d9694a] p-6">{on && <GlassAnalogClock seconds numerals className="w-full" />}</div><GlassButton onClick={() => set(!on)}>Clock</GlassButton></div> }

const reader = { detect: async () => (w().codes ?? []).map(([rawValue, x, y, width, height]: any) => ({ rawValue, format: 'ean_13', boundingBox: { x, y, width, height } })) }
const room = () => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; let n = 0; const draw = () => { x.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; x.fillRect(0, 0, 640, 480); x.fillStyle = '#111'; for (const [, a, b, wd, h] of w().codes ?? []) for (let i = 0; i < 12; i++) x.fillRect(a + (i * wd) / 12, b, wd / 24, h) }; draw(); setInterval(draw, 50); return c.captureStream(20) }
/** A pantry: scanned one after the other in a sheet that is opened and shut; the same thing counts up; how many is changed by hand meanwhile. */
export const Pantry = () => {
  const [stream, set] = useState<MediaStream>(), [all, setAll] = useState<Record<string, number>>({}); useEffect(() => set(room()), [])
  return <div className="grid gap-3"><GlassSheet side="bottom"><GlassSheetTrigger>Add things</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Add</GlassSheetTitle><GlassSheetBody><GlassBarcodeScanner stream={stream} detector={reader} continuous defaultActive onScan={({ value, typed }) => { say(value, typed); setAll((a) => ({ ...a, [value]: (a[value] ?? 0) + 1 })) }} />{Object.entries(all).map(([v, n]) => <div key={v} className="flex items-center justify-between"><span>{v}</span><GlassNumberInput aria-label={v} size="sm" min={0} value={n} onValueChange={(x) => setAll((a) => ({ ...a, [v]: x ?? 0 }))} /></div>)}</GlassSheetBody></GlassSheetContent></GlassSheet><output id="all">{JSON.stringify(all)}</output></div>
}
/** One code, the camera is the page's by a switch, which goes off with the code. */
export const One = () => { const [stream, set] = useState<MediaStream>(), [on, setOn] = useState(false), [v, setV] = useState(''); useEffect(() => set(room()), []); return <div className="grid max-w-sm gap-3"><Switch label="Camera" checked={on} onChange={setOn} /><GlassBarcodeScanner stream={stream} detector={reader} active={on} onActiveChange={setOn} onScan={(c) => setV(c.value)} /><output id="v">{v}</output></div> }

/** An invitation: a font for the names, the text in it at once; more fonts come later; back to none. */
export const Invite = () => {
  const [font, set] = useState<string | null>('Verdana'), [fonts, setFonts] = useState<{ family: string; category?: string }[]>([]), [recent, setRecent] = useState<string[]>([])
  useEffect(() => { const t = setTimeout(() => setFonts([{ family: 'Georgia', category: 'Serif' }, { family: 'Verdana', category: 'Sans' }, { family: 'Courier New', category: 'Mono' }, ...Array.from({ length: 300 }, (_, i) => ({ family: `Font ${i}`, category: 'Sans' }))]), 900); return () => clearTimeout(t) }, [])
  return <GlassDialog><GlassDialogTrigger>Design</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Design</GlassDialogTitle><p id="txt" style={{ fontFamily: font ?? undefined }} className="text-2xl">Ana and Luka</p><GlassFontPicker aria-label="Font" className="w-full" fonts={fonts} suggested={recent} loadFont={async (f) => { say('load', f); if (f === 'Font 2') throw new Error('no') }} value={font} onValueChange={(f) => { set(f); say(f); if (f) setRecent((r) => [f, ...r.filter((x) => x !== f)].slice(0, 3)) }} /></GlassDialogContent></GlassDialog>
}
export const Glass = () => { const [s, set] = useState<MediaStream>(); useEffect(() => set(room()), []); return <div className="grid grid-cols-2 gap-6"><Rooms /><Meet /><div className="grid gap-4"><GlassShortcutRecorder defaultValue="mod+shift+k" aria-label="a" /><GlassShortcutRecorder aria-label="b" /><GlassFontPicker aria-label="f" defaultValue="Georgia" /><Wall /></div><GlassBarcodeScanner stream={s} detector={reader} defaultActive /></div> }
