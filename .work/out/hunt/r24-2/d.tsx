import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const people = ['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair', 'Luca Ferri']
/** Photos in a grid, one share sheet for all of them. */
export function Share() {
  const [photo, setPhoto] = useState<string | null>(null), [last, setLast] = useState('Harbour'), [log, setLog] = useState<string[]>([])
  const say = (s: string) => setLog((l) => [...l, s])
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {['Harbour', 'Hill', 'Market'].map((n) => <GlassCard key={n} className="p-3"><p>{n}</p><GlassSoftButton aria-label={`Share ${n}`} onClick={() => { setPhoto(n); setLast(n) }}>Share</GlassSoftButton></GlassCard>)}
      <GlassShareSheet open={!!photo} onOpenChange={(o: boolean) => { say(`open ${o}`); if (!o) setPhoto(null) }}>
        <GlassShareSheetContent title={last} url={`/p/${last}`}>
          <GlassShareSheetRow label="People">{people.map((p, i) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={async () => { say(`send ${p}`); await wait(i === 1 ? 1200 : 200); if (i === 2) throw new Error('x'); say(`sent ${p}`); toast(`${last} sent to ${p}`) }} />)}</GlassShareSheetRow>
          <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say(`copied ${t}`)} /><GlassShareSheetAction label="Save" onSelect={() => { say('save'); toast('Saved') }} /><GlassShareSheetAction label="Open page" href="#there" /></GlassShareSheetActions>
        </GlassShareSheetContent>
      </GlassShareSheet>
      <output id="n">{log.join(', ')}</output><GlassToaster />
    </div>
  )
}
const PRE: Record<string, number[]> = { flat: [0, 0, 0, 0, 0, 0], bass: [8, 6, 2, 0, 0, 0], voice: [-4, -2, 3, 5, 3, 0] }
/** Presets, and "own" as soon as one moves a band; saved as it is let go. */
export function Eq() {
  const [pre, setPre] = useState('flat'), [v, setV] = useState(PRE.flat), [saved, setSaved] = useState<string[]>([]), [on, setOn] = useState(true)
  return (
    <GlassDialog defaultOpen><GlassDialogTrigger asChild><GlassButton>Sound</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sound</GlassDialogTitle>
      <GlassSelect aria-label="Preset" value={pre} onValueChange={(p: any) => { setPre(p); if (PRE[p]) setV(PRE[p]) }} options={['flat', 'bass', 'voice', 'own'].map((x) => ({ value: x, label: x }))} />
      <GlassEqualizer aria-label="Equalizer" className="w-full" disabled={!on} value={v} onValueChange={(n) => { setV(n); setPre('own') }} onValueCommit={async (n) => { await wait(200); setSaved((s) => [...s, n.join('/')]) }} />
      <GlassSoftButton onClick={() => setOn(!on)}>{on ? 'Bypass' : 'Use'}</GlassSoftButton><output id="n">{v.join('/')} | {saved.join(' ')}</output>
    </GlassDialogContent></GlassDialog>
  )
}
/** Attachments in a card: picked from the computer, looked at, deleted after a question. */
export function Files() {
  const [files, setFiles] = useState<any[]>([{ name: 'a.txt', src: 'data:text/plain,Hello', size: 5 }, { name: 'b.csv', src: 'data:text/csv,x,y', size: 4 }, { name: 'c.png', src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="orange"/></svg>'.replace('#', '%23'), size: 9 }])
  const [log, setLog] = useState<string[]>([])
  return (
    <GlassCard className="flex flex-col gap-3 p-4">
      <input aria-label="Add" type="file" multiple onChange={(e) => { const l = [...e.target.files!]; setFiles((f) => [...f, ...l]) }} />
      <GlassQuickLook files={files} onIndexChange={(i) => setLog((l) => [...l, String(i)])} onOpenChange={(o) => setLog((l) => [...l, o ? 'open' : 'shut'])} actions={(file) => (
        <GlassDialog alert><GlassDialogTrigger asChild><GlassSoftButton size="lg" variant="bare">Delete</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete {file.name}?</GlassDialogTitle>
          <GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose onClick={async () => { await wait(200); setFiles((f) => f.filter((x) => x !== file)) }}>Yes, delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      )}>
        <div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div>
      </GlassQuickLook><output id="n">{log.join()}</output>
    </GlassCard>
  )
}
const ROWS = 'ABCDE'.split('').map((label) => ({ label, seats: [1, 2, 3, null, 4, 5, 6].map((n) => (n ? `${label}${n}` : null)) }))
/** Seats held on a server that answers in 200 ms; how many is asked first; others take seats meanwhile. */
export function Seats() {
  const [many, setMany] = useState<number | null>(2), [seats, setSeats] = useState<string[]>([]), [taken, setTaken] = useState(['A1', 'C3']), [log, setLog] = useState<string[]>([])
  const last = useRef(0)
  useEffect(() => { if (!seats.length) return; const n = ++last.current; void wait(200).then(() => n === last.current && setLog((l) => [...l, seats.join('+')])) }, [seats])
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard className="flex flex-col gap-4 p-4">
        <GlassNumberInput aria-label="How many" min={1} max={6} value={many} onValueChange={(n: any) => { setMany(n); setSeats((s) => s.slice(0, n ?? 1)) }} />
        <form onSubmit={(e) => { e.preventDefault(); const got = new FormData(e.currentTarget).getAll('seat').join('+'); setLog((l) => [...l, 'sent ' + got]); setTaken((t) => [...t, ...seats]); setSeats([]); toast('Booked') }}>
          <GlassSeatPicker aria-label="Seats" name="seat" rows={ROWS} taken={taken} max={many ?? 1} value={seats} onValueChange={setSeats} />
          <GlassButton type="submit" disabled={seats.length !== many}>Book {seats.join(', ')}</GlassButton>
        </form>
        <GlassSoftButton onClick={() => setTaken((t) => [...t, 'B2'])}>Somebody takes B2</GlassSoftButton>
      </GlassCard><output id="n">{log.join(' ')}</output><GlassToaster />
    </div>
  )
}
