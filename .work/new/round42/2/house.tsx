import { useEffect, useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const wait = <T,>(v: T, ms = 1000) => new Promise<T>((d) => setTimeout(() => d(v), ms))
const block = (b: string, rows: string[], n: number) => rows.map((label, r) => ({ label, gap: r === 3, seats: Array.from({ length: n + 1 }, (_, i) => (i === n / 2 ? null : { id: `${b}${label}${i < n / 2 ? i + 1 : i}`, label: String(i < n / 2 ? i + 1 : i), tier: r < 2 ? 'front' : 'back' })) }))
const BLOCKS = { stalls: block('S-', ['A', 'B', 'C', 'D', 'E'], 10), balcony: block('B-', ['A', 'B'], 14) }
const PRICE = { front: 48, back: 32 }

export function Theatre() {
  const [where, setWhere] = useState<'stalls' | 'balcony'>('stalls')
  const [seats, setSeats] = useState<string[]>([])
  const [taken, setTaken] = useState<string[]>(['S-A3', 'S-A4', 'S-C5'])
  const [log, setLog] = useState('')
  const [tries, setTries] = useState(0)
  const [done, setDone] = useState<string[] | null>(null)
  ;(window as any).take = (id: string) => setTaken((t) => [...t, id])
  const total = seats.reduce((sum, id) => sum + (Object.values(BLOCKS).flat().flatMap((r) => r.seats).find((s) => s?.id === id)?.tier === 'front' ? PRICE.front : PRICE.back), 0)
  return (
    <div className="mx-auto max-w-3xl pb-16 text-neutral-900 dark:text-white">
      <GlassPageHeader title="The Tempest" description="Friday, 20:00" />
      <p data-out="" className="text-xs break-all">{JSON.stringify({ seats, log, tries })}</p>
      <GlassForm className="mt-4" summary={false} onSubmit={async (v: any) => { await wait(0, 700); setTries(tries + 1); if (!tries) { setTaken((t) => [...t, seats[0]]); return { seats: 'One of these seats has just been sold.' } } setDone(seats); setTaken((t) => [...t, ...seats]); setSeats([]); setLog(JSON.stringify(v)) }}>
        <GlassPanel className="p-4">
          <GlassTabs aria-label="Where" options={[{ value: 'stalls', label: 'Stalls' }, { value: 'balcony', label: 'Balcony' }]} value={where} onValueChange={setWhere} />
          <GlassField name="seats" className="mt-4">
            <GlassFieldLabel>Your seats</GlassFieldLabel>
            <GlassSeatPicker rows={BLOCKS[where]} taken={taken} max={4} value={seats} onValueChange={setSeats} tiers={[{ id: 'front', label: 'Front', price: '$48', tone: 'orange' }, { id: 'back', label: 'Back', price: '$32', tone: 'green' }]} />
            <GlassFieldHint>Four at most. {seats.length ? `${seats.length} picked, $${total}` : ''}</GlassFieldHint>
            <GlassFieldError />
          </GlassField>
        </GlassPanel>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /><GlassFieldError match="valueMissing">Who is it for?</GlassFieldError></GlassField>
        <GlassFormMessage />
        <div className="flex gap-2"><GlassFormReset>Start again</GlassFormReset><GlassFormSubmit disabled={!seats.length} pendingLabel="Booking" successLabel="Booked">Book {seats.length ? `for $${total}` : ''}</GlassFormSubmit></div>
      </GlassForm>
      <GlassDialog open={!!done} onOpenChange={(o) => !o && setDone(null)}><GlassDialogContent><GlassDialogTitle>See you on Friday</GlassDialogTitle><GlassDialogDescription>{done?.join(', ')}</GlassDialogDescription><GlassSeatPicker aria-label="Booked seats" size="sm" readOnly legend={false} rows={BLOCKS.stalls} value={done ?? []} taken={taken} /><GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}

const RIGHTS = ['Read bookings', 'Change bookings', 'Refund', 'See guests', 'Write to guests', 'Change prices', 'See the books', 'Add people'].map((label, i) => ({ value: `r${i}`, label, group: i < 3 ? 'Bookings' : i < 5 ? 'Guests' : 'House', disabled: i === 7 }))
type Req = { id: string; name: string; ask: string }
export function Settings() {
  const [rights, setRights] = useState<string[]>([])
  const [options, setOptions] = useState<typeof RIGHTS>([])
  const [keys, setKeys] = useState<Record<string, string>>({ Search: 'mod+k', Refund: 'alt+r', Close: '' })
  const [rec, setRec] = useState(false)
  const [hits, setHits] = useState(0)
  const [reqs, setReqs] = useState<Req[]>([{ id: 'a', name: 'Nino', ask: 'Two nights, in October' }, { id: 'b', name: 'Tom', ask: 'One night' }, { id: 'c', name: 'Aylin', ask: 'Four nights and a dog' }])
  const [busy, setBusy] = useState('')
  const [answer, setAnswer] = useState<unknown>({ status: 'none yet' })
  const [laps, setLaps] = useState<number[]>([])
  const [open, setOpen] = useState(false)
  useEffect(() => { if (open && !options.length) void wait(RIGHTS).then((o) => { setOptions(o); setRights(['r0']) }) }, [open])
  useShortcut(rec ? '' : keys.Search, () => setHits((n) => n + 1))
  ;(window as any).come = (r: Req) => setReqs((now) => [r, ...now])
  const reply = async (r: Req, yes: boolean) => { setBusy(r.id); await wait(0, 600); setBusy(''); setReqs((now) => now.filter((x) => x.id !== r.id)); setAnswer({ request: r, accepted: yes, at: new Date(0).toISOString(), rights, laps }) }
  return (
    <div className="mx-auto max-w-3xl pb-16 text-neutral-900 dark:text-white">
      <GlassPageHeader title="Desk" actions={
        <GlassSheet side="right" open={open} onOpenChange={setOpen}>
          <GlassSheetTrigger asChild><GlassSoftButton size="lg">Settings</GlassSoftButton></GlassSheetTrigger>
          <GlassSheetContent>
            <GlassSheetTitle>Settings</GlassSheetTitle>
            <GlassSheetBody>
              <h3 className="pt-2 pb-2 font-semibold">What Mateo may do</h3>
              <GlassTransferList aria-label="Rights" options={options} value={rights} onValueChange={setRights} filterable toLabel="May" fromLabel="May not" empty={options.length ? undefined : 'Loading'} />
              <h3 className="pt-6 pb-2 font-semibold">Shortcuts</h3>
              <ul className="grid gap-3">{Object.keys(keys).map((k) => <li key={k} className="flex items-center justify-between gap-3"><span className="min-w-0">{k}</span><GlassShortcutRecorder aria-label={k} className="w-44 shrink-0" placeholder="None" value={keys[k]} onValueChange={(v) => setKeys((w) => ({ ...w, [k]: v }))} onRecordingChange={setRec} refuse={(v) => { const o = Object.keys(keys).find((x) => x !== k && keys[x] === v); return o ? `Used by ${o}` : null }} /></li>)}</ul>
            </GlassSheetBody>
            <GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter>
          </GlassSheetContent>
        </GlassSheet>} />
      <p data-out="" className="text-xs break-all">{JSON.stringify({ rights, keys, hits, rec, reqs: reqs.map((r) => r.id).join(''), laps: laps.length })}</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <GlassCardStack aria-label="Requests" className="min-h-60" empty="All answered">
          {reqs.map((r) => <article key={r.id} className="flex h-full flex-col gap-1"><h3 className="text-[17px] font-semibold">{r.name}</h3><p className="text-sm">{r.ask}</p><div className="mt-auto flex gap-2 pt-4"><GlassSoftButton size="lg" variant="solid" className="flex-1" aria-disabled={busy === r.id} onClick={() => reply(r, true)}>Accept</GlassSoftButton><GlassSoftButton size="lg" className="flex-1" aria-disabled={busy === r.id} onClick={() => reply(r, false)}>Decline</GlassSoftButton></div></article>)}
        </GlassCardStack>
        <GlassStopwatch aria-label="Call" onLapsChange={setLaps} size="sm" />
      </div>
      <GlassJsonViewer className="mt-6 max-h-80" title="Last answer" data={answer} search="Search it" defaultExpanded={2} />
    </div>
  )
}
