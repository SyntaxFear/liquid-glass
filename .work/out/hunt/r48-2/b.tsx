import { useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const photo = (hue: number, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><path fill="hsl(${hue} 60% 70%)" d="M0 0h600v400H0z"/><circle cx="200" cy="200" r="90" fill="hsl(${hue} 70% 40%)"/><text x="20" y="70" font-size="60">${n}</text></svg>`)}`

/** A board: tiles that are worked in, shown and hidden by switches; a wide or a narrow board. */
export function Board() {
  const [show, setShow] = useState({ clock: true, word: true, disk: true, crane: true }); const [narrow, setNarrow] = useState(false); const [at, setAt] = useState({ x: 0, y: 0 }); const [read, setRead] = useState<number | null>(null)
  const disk = useMemo(() => [{ label: 'Photos', value: 214 }, { label: 'Films', value: 168 }, { label: 'Apps', value: 96 }, { label: 'Mail', value: 21 }], [])
  return <div className={`flex w-full flex-col gap-4 ${narrow ? 'max-w-md' : 'max-w-4xl'}`}><div className="flex flex-wrap gap-4">{Object.keys(show).map((k) => <Switch key={k} label={k} checked={(show as any)[k]} onChange={(v: boolean) => setShow((s) => ({ ...s, [k]: v }))} />)}<Switch label="narrow" checked={narrow} onChange={setNarrow} /></div>
    <GlassBentoGrid columns={4}>
      {show.clock && <GlassBentoTile across={2} title={<h3>Run</h3>}><GlassStopwatch variant="plain" size="sm" aria-label="Run" onLapsChange={(l) => log('laps', l.length)} className="w-full" /></GlassBentoTile>}
      {show.word && <GlassBentoTile className="p-0!"><GlassFlipCard variant="bare" aria-label="Word" className="h-full min-h-44 w-full" onFlippedChange={(f) => log('flip', f)} front={<div className="size-full p-5"><h3 className="pe-8">Saudade</h3></div>} back={<div className="size-full p-5"><p className="pe-8">A longing</p><GlassSoftButton size="sm" onClick={() => log('more')}>More</GlassSoftButton></div>} /></GlassBentoTile>}
      {show.crane && <GlassBentoTile title={<h3>Crane</h3>}><GlassJoystick size="sm" aria-label="Crane" onHold={(v, s) => setAt((a) => ({ x: a.x + v.x * s * 10, y: a.y + v.y * s * 10 }))} /><p data-at="">{at.x.toFixed(0)} {at.y.toFixed(0)}</p></GlassBentoTile>}
      {show.disk && <GlassBentoTile across={4} down={2} title={<h3>Disk</h3>} description={read === null ? 'Point at a tile' : disk[read].label}><GlassTreemap aria-label="Disk" data={disk} height={240} active={read} onActiveChange={(a) => { log('tile', a); setRead(a) }} /></GlassBentoTile>}
    </GlassBentoGrid></div>
}

/** Cards that lean, with a heart, a link to copy, a button with a tip, a picture that opens large, and a closer look in a dialog, where it leans too. */
export function Shelf() {
  const [size, setSize] = useState<string | null>('m')
  const card = (n: number) => <GlassTiltCard key={n} data-card={n} className="w-64 p-4"><GlassTiltLayer depth={40}><h3 className="font-semibold">Print {n}</h3></GlassTiltLayer>
    <GlassLightbox><GlassLightboxImage src={photo(n * 90, n)} thumbnail={photo(n * 90, n)} width={600} height={400} alt={`Print ${n}`} className="mt-2 aspect-video w-full" /></GlassLightbox>
    <GlassTiltLayer depth={24}><div className="mt-3 flex items-center gap-2"><GlassLikeButton count={n * 10} onPressedChange={(v: boolean) => log('like', n, v)} /><GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton iconOnly aria-label={`Hide ${n}`} onClick={() => log('hide', n)}>H</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>Hide it</GlassTooltipContent></GlassTooltip><GlassCopyButton variant="soft" size="sm" value={`print-${n}`} /></div></GlassTiltLayer>
    <div className="mt-3 flex gap-2"><GlassSelect label="Size" size="sm" value={size} onValueChange={(v) => { log('size', v); setSize(v) }} options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Middle' }, { value: 'l', label: 'Large' }]} />
      {n < 9 && <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Closer {n}</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Print {n}</GlassDialogTitle><GlassTiltCard variant="bare" data-inner={n} className="mt-3 h-40 w-full bg-[#8ec5e8]"><p className="p-4">Leans</p></GlassTiltCard><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>}</div></GlassTiltCard>
  return <div className="flex flex-wrap gap-6 p-4">{[1, 2, 3].map(card)}</div>
}

const LANDS: Record<string, string[]> = { Georgia: ['Tbilisi', 'Batumi', 'Kutaisi'], Portugal: ['Lisbon', 'Porto', 'Faro', 'Braga', 'Coimbra'], Japan: ['Kyoto', 'Tokyo'] }
/** Where a parcel goes, in a dialog: a land and its towns side by side, a time in an accordion whose row says it; refused once, sent, opened again. */
export function Parcel() {
  const [land, setLand] = useState('Georgia'); const [town, setTown] = useState<string | null>('Tbilisi'); const [hour, setHour] = useState(9); const [part, setPart] = useState<string | null>(null); const [tries, setTries] = useState(0); const [open, setOpen] = useState(false)
  return <div className="p-4"><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Send a parcel</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Send a parcel</GlassDialogTitle>
    <GlassForm onSubmit={async (v: any) => { log('sent', v); setTries(tries + 1); await wait(400); if (tries === 0) return { place: 'No car goes there today.' } }}>
      <GlassWheelPicker aria-label="Where" className="w-full"><GlassWheel aria-label="Land" name="land" options={Object.keys(LANDS)} value={land} onValueChange={(v: any) => { log('land', v); setLand(v); setTown(LANDS[v][0]) }} /><GlassWheel aria-label="Town" name="town" options={LANDS[land]} value={town} onValueChange={(v: any) => { log('town', v); setTown(v) }} /></GlassWheelPicker>
      <GlassAccordion variant="tiles"><GlassAccordionItem value="when"><GlassAccordionTrigger>At {hour}:00</GlassAccordionTrigger><GlassAccordionContent><GlassWheelPicker aria-label="Hour" options={Array.from({ length: 24 }, (_, i) => i)} value={hour} onValueChange={(v: any) => { log('hour', v); setHour(v) }} loop unit="h" /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
      <GlassField name="part"><GlassFieldLabel>Part of the day</GlassFieldLabel><GlassWheelPicker options={['Morning', 'Noon', 'Evening']} value={part} onValueChange={(v: any) => { log('part', v); setPart(v) }} required className="w-full" /><GlassFieldError match="valueMissing">Choose a part.</GlassFieldError></GlassField>
      <GlassFormMessage sent="On its way" /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog></div>
}

/** A run: the watch in a window over the page, Space starts and stops it, saved by a dialog into a table, taken out again and run anew. */
export function Run() {
  const [on, setOn] = useState(false); const [laps, setLaps] = useState<number[]>([]); const [runs, setRuns] = useState<{ id: number; laps: number; ms: number }[]>([]); const [spent, setSpent] = useState(0); const [key, setKey] = useState(0); const [win, setWin] = useState(true); const [ask, setAsk] = useState(false)
  useShortcut('alt+s', () => setOn((o) => !o))
  const save = () => { setRuns((r) => [...r, { id: r.length + 1, laps: laps.length, ms: spent }]); setLaps([]); setSpent(0); setKey(key + 1); log('saved', laps.length, spent > 0) }
  return <div className="flex min-h-[600px] w-full flex-col gap-4 p-4"><div className="flex gap-2"><GlassButton onClick={() => setOn(!on)}>{on ? 'Pause' : 'Go'}</GlassButton><GlassButton onClick={() => setWin(!win)}>Watch</GlassButton><GlassButton disabled={!spent || on} onClick={() => setAsk(true)}>Save</GlassButton><GlassProgressCircle value={laps.length} max={4} label={`${laps.length} of 4 laps`} /></div>
    <GlassDataTable aria-label="Runs" columns={[{ accessor: 'id', header: 'Run', sortable: true }, { accessor: 'laps', header: 'Laps' }, { accessor: 'ms', header: 'Time', cell: (r: any) => `${Math.round(r.ms / 100) / 10} s` }]} data={runs} rowId={(r: any) => String(r.id)} empty="No runs" />
    <GlassFloatingWindow title="Watch" open={win} onOpenChange={setWin} corner="bottom-end"><GlassStopwatch key={key} variant="plain" aria-label="Run" running={on} laps={laps} onLapsChange={(l) => { log('laps', l.length); setLaps(l) }} onRunningChange={(r, ms) => { log('run', r, Math.round(ms / 100)); setOn(r); if (!r) setSpent(ms) }} onReset={() => { log('reset'); setSpent(0) }} className="w-full p-4" /></GlassFloatingWindow>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Save this run?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={save}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
