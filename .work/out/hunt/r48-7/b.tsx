import { useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)

/** A till in a dialog: the sum, and the sums before it in another tab; one of them is taken up again. Right button: copy, paste, start anew. */
export function Till() {
  const [tab, setTab] = useState<'sum' | 'tape'>('sum'); const [n, setN] = useState<number | null>(0); const [tape, setTape] = useState<{ id: number; sum: string; total: number }[]>([]); const [open, setOpen] = useState(false)
  return <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>{'Total ' + n}</GlassDialogTrigger><GlassDialogContent>
    <GlassDialogTitle>Till</GlassDialogTitle>
    <GlassTabs aria-label="View" options={[{ value: 'sum', label: 'Sum' }, { value: 'tape', label: 'Tape' }]} value={tab} onValueChange={setTab} />
    {tab === 'sum' ? <GlassContextMenu><GlassContextMenuTrigger><GlassCalculator size="sm" value={n} onValueChange={(v) => { log('n', v); setN(v) }} onResult={(total, sum) => { log('result', total, sum); setTape((t) => [{ id: t.length, sum, total }, ...t]) }} /></GlassContextMenuTrigger>
      <GlassContextMenuContent><GlassMenuItem onSelect={() => setN((v) => (v ?? 0) * 2)}>Twice as much</GlassMenuItem><GlassMenuItem onSelect={() => setN(0)}>Start anew</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
      : <GlassItemGroup variant="bare">{tape.map((t) => <GlassItem key={t.id} title={t.sum} description={String(t.total)} onClick={() => { log('take', t.total); setN(t.total); setTab('sum') }} />)}</GlassItemGroup>}
    <GlassDialogFooter><GlassDialogClose>Take it</GlassDialogClose></GlassDialogFooter>
  </GlassDialogContent></GlassDialog>
}
const zones: Record<string, GlassWorldClockCity> = { JP: { timeZone: 'Asia/Tokyo' }, GE: { timeZone: 'Asia/Tbilisi' }, IN: { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, GB: { timeZone: 'Europe/London' }, NP: { timeZone: 'Asia/Kathmandu' } }
/** A team's places in a sheet from below: a country brings its clock, the slider moves the hour, the dial shows the last one, a swipe takes one off. */
export function Places() {
  const [cities, setCities] = useState<GlassWorldClockCity[]>([zones.JP, zones.GE]); const [land, setLand] = useState<string | null>(null); const [hour, setHour] = useState(12); const [now, setNow] = useState(false); const [secs, setSecs] = useState(false)
  const at = Date.UTC(2026, 9, 16, hour); const last = cities.at(-1)
  return <GlassSheet><GlassSheetTrigger>Places</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Places</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-3">
    <GlassCountryPicker aria-label="Add a country" countries={Object.keys(zones)} suggested={['GE']} clearable value={land} onValueChange={(c) => { log('land', c); setLand(c); if (c) setCities((s) => (s.includes(zones[c]) ? s : [...s, zones[c]])) }} />
    <RangeSlider label="Hour" min={0} max={23} step={1} value={hour} onChange={setHour} />
    <div className="flex gap-3"><Switch label="Now" checked={now} onChange={setNow} /><Switch label="Seconds" checked={secs} onChange={setSecs} /></div>
    <GlassWorldClock variant="bare" home="Europe/London" seconds={secs} cities={cities} {...(now ? {} : { at })} onRemove={(c) => { log('off', c.timeZone); setCities((s) => s.filter((x) => x !== c)); setLand(null) }} />
    {last && <GlassAnalogClock size="md" timeZone={last.timeZone} {...(now ? {} : { at })} />}
  </GlassSheetBody></GlassSheetContent></GlassSheet>
}
const people = [{ id: 'a', name: 'Ana', score: 90, land: 'GE' }, { id: 'b', name: 'Beka', score: 80, land: 'GE' }, { id: 'c', name: 'Chie', score: 85, land: 'JP' }, { id: 'd', name: 'Dan', score: 70, land: 'GB' }, { id: 'e', name: 'You', score: 60, land: 'GB', me: true }, { id: 'f', name: 'Fay', score: 75, land: 'GB' }]
/** A club: who leads, in one country or all; a press on a name opens their card, where the score is mended or, held, wiped out. */
export function Club() {
  const [all, setAll] = useState(people); const [land, setLand] = useState<string | null>(null); const [who, setWho] = useState<string | null>(null); const [q, setQ] = useState(''); const one = all.find((p) => p.id === who)
  const items = useMemo(() => all.filter((p) => (!land || p.land === land) && p.name.toLowerCase().includes(q.toLowerCase())).map(({ land, ...p }) => ({ ...p, onSelect: () => setWho(p.id) })), [all, land, q])
  return <div className="flex w-full max-w-md flex-col gap-3">
    <GlassToaster />
    <form className="flex flex-col gap-3" onReset={() => log('reset')} onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget) as any)) }}>
      <GlassField name="land" required><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker name="land" required clearable value={land} onValueChange={(c) => { log('land', c); setLand(c) }} /><GlassFieldError>Which one?</GlassFieldError></GlassField>
      <GlassInput aria-label="Find" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex gap-2"><GlassButton type="submit">Follow it</GlassButton><GlassButton type="reset">Clear</GlassButton></div>
    </form>
    <GlassLeaderboard podium max={4} items={items} />
    <GlassDialog open={who !== null} onOpenChange={(o) => !o && setWho(null)}><GlassDialogContent><GlassDialogTitle>{one?.name ?? '-'}</GlassDialogTitle>
      <GlassSoftButton size="lg" onClick={() => setAll((s) => s.map((p) => (p.id === who ? { ...p, score: p.score + 20 } : p)))}>20 more</GlassSoftButton>
      <GlassHoldButton variant="soft" duration={500} onConfirm={() => { const was = all; log('wiped', who); setAll((s) => s.map((p) => (p.id === who ? { ...p, score: 0 } : p))); setWho(null); toast({ title: 'Wiped out', action: { label: 'Undo', onAction: () => { log('undo'); setAll(was) } } } as any) }}>Wipe out</GlassHoldButton>
      <GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
const GB = 1e9
/** A disk by kind and by folder; a folder swiped off gives its room back, held away for good; two disks. */
export function Disk() {
  const [disk, setDisk] = useState<'mac' | 'usb'>('mac'); const [files, setFiles] = useState([{ id: 'v', disk: 'mac', label: 'Videos', value: 62 * GB }, { id: 'p', disk: 'mac', label: 'Photos', value: 31 * GB }, { id: 'a', disk: 'mac', label: 'Apps', value: 12 * GB }, { id: 'm', disk: 'usb', label: 'Music', value: 5 * GB }, { id: 'o', disk: 'usb', label: 'Old', value: 9 * GB }]); const [active, setActive] = useState<any>(null)
  const here = files.filter((f) => f.disk === disk)
  return <div className="flex w-full max-w-md flex-col gap-4">
    <GlassTabs aria-label="Disk" options={[{ value: 'mac', label: 'Mac' }, { value: 'usb', label: 'Stick' }]} value={disk} onValueChange={setDisk} />
    <GlassStorageMeter label={disk === 'mac' ? 'This Mac' : 'Stick'} max={disk === 'mac' ? 128 * GB : 16 * GB} data={here} />
    <GlassTreemap aria-label="Folders" height={190} data={here.map((f) => ({ label: f.label, value: f.value }))} />
    <GlassItemGroup>{here.map((f) => <GlassItem key={f.id} title={f.label} actions={<GlassHoldButton variant="soft" size="sm" duration={400} onConfirm={() => { log('gone', f.id); setFiles((s) => s.filter((x) => x.id !== f.id)) }}>Delete</GlassHoldButton>} swipeActions={[{ label: 'Archive', onSelect: () => { log('archive', f.id); setFiles((s) => s.map((x) => (x.id === f.id ? { ...x, disk: disk === 'mac' ? 'usb' : 'mac' } : x))) } }]} />)}</GlassItemGroup>
  </div>
}
export function Hold() { return <div className="flex flex-col gap-4">{['plain', 'calc'].map((k) => <GlassContextMenu key={k}><GlassContextMenuTrigger><div data-k={k}>{k === 'plain' ? <p className="h-20 bg-neutral-300 p-5">Some words</p> : <GlassCalculator size="sm" />}</div></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => log('x')}>X</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}</div> }
