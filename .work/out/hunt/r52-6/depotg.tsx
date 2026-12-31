// A parcel depot's terminal: sign in with a PIN, take a parcel in by its number, give it a shelf, see how full the shelves are, read what the record says.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const APPS = [{ value: 'in', label: 'Take in', color: '#1e6ef4' }, { value: 'shelves', label: 'Shelves', color: '#168529' }, { value: 'records', label: 'Records', color: '#7c3aed' }, { value: 'till', label: 'Till', color: '#b45309' }]
const HALLS: GlassCascaderOption[] = [{ value: 'a', label: 'Hall A', children: [] }, { value: 'b', label: 'Hall B', children: [] }, { value: 'cold', label: 'Cold room', children: [{ value: 'c1', label: 'Shelf 1' }, { value: 'c2', label: 'Shelf 2', disabled: true }] }, { value: 'yard', label: 'Yard' }]
type Parcel = { number: string; place: string[]; size: number; weight?: number; taken: Date; note: string }
let tries = 0
const load = async ({ value }: GlassCascaderOption, { signal }: { signal: AbortSignal }) => { await wait(600); if (signal.aborted) say('left ' + value); if (value === 'b' && ++tries === 1) throw new Error('no'); say('loaded ' + value); return value.length === 1 ? [1, 2, 3].map((n) => ({ value: value + n, label: `Aisle ${n}`, children: [] })) : [1, 2, 3, 4].map((n) => ({ value: `${value}-${n}`, label: `Shelf ${n}` })) }
export function App() {
  const [me, setMe] = useState<string | null>(null)
  const [pin, setPin] = useState(''), [wrong, setWrong] = useState(false)
  const [app, setApp] = useState('in')
  const [number, setNumber] = useState('')
  const [open, setOpen] = useState(false)
  const [parcels, setParcels] = useState<Parcel[]>([])
  const [hall, setHall] = useState<string>('a')
  const [pick, setPick] = useState<string[] | null>(['a', 'a2', 'a2-3'])
  const [rows, setRows] = useState<string[]>(['/parcels'])
  const [pay, setPay] = useState('')
  const [ask, setAsk] = useState(false)
  const [raw, setRaw] = useState<any>(null)
  useEffect(() => { const t = setTimeout(() => setParcels([{ number: '10021', place: ['a', 'a1', 'a1-1'], size: 40, taken: new Date(2026, 11, 30, 9), note: 'Left at the gate' }, { number: '10022', place: ['b', 'b2', 'b2-2'], size: 22, taken: new Date(2026, 11, 30, 10), note: '' }]), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { setRaw({ depot: 'Harbour', open: true, parcels }) }, [parcels])
  const data = useMemo(() => HALLS.map((h) => ({ label: String(h.label), value: parcels.filter((p) => p.place[0] === h.value).reduce((a, p) => a + p.size, 0) })), [parcels])
  if (!me) return (
    <div className="grid min-h-dvh place-items-center p-4"><div className="grid w-full max-w-72 justify-items-center gap-5">
      <h1 className="text-xl font-semibold text-neutral-900 dark:text-white">Harbour depot</h1>
      <GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} onValueChange={(v) => { setPin(v); setWrong(false) }} invalid={wrong} onComplete={(v) => say('otp ' + v)} />
      <GlassNumberKeypad value={pin} onValueChange={(v) => { setPin(v); setWrong(false) }} maxLength={4} onComplete={async (v) => { say('pin ' + v); await wait(400); if (v === '2580') { setMe('Nino'); setPin('') } else { setWrong(true); await wait(700); setPin('') } }} corner={<GlassSoftButton variant="bare" onClick={() => toast('Ask Omar')}>Help</GlassSoftButton>} />
    </div><GlassToaster /></div>
  )
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 p-4 text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#">Depot</GlassNavbarBrand><GlassNavbarActions><span className="px-3 text-sm">{me}</span><GlassAppSwitcher variant="plain" align="end" apps={APPS} value={app} onValueChange={(v) => { say('app ' + v); setApp(v) }} columns={2}><GlassSoftButton onClick={() => setAsk(true)}>Sign out</GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar>
      {app === 'in' && <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        <GlassPanel className="flex flex-col gap-4 p-5"><h2 className="font-semibold">Take a parcel in</h2><output className="h-9 text-center text-3xl leading-9 tabular-nums">{number || 'Its number'}</output><GlassNumberKeypad className="w-full" value={number} onValueChange={setNumber} maxLength={5} labels={{ pad: 'Number of the parcel' }} onComplete={(v) => say('number ' + v)} /><GlassButton size="lg" disabled={number.length < 5} onClick={() => setOpen(true)}>Give it a place</GlassButton></GlassPanel>
        <GlassPanel className="p-5"><h2 className="mb-3 font-semibold">Room</h2><GlassStorageMeter size="lg" label="All halls" max={160} data={data} format={(v) => `${v} l`} />
          <ul className="mt-4 text-sm">{parcels.map((p) => <li key={p.number} className="flex items-center justify-between py-1">{p.number}<GlassSoftButton size="sm" onClick={() => { const was = parcels; setParcels(was.filter((x) => x !== p)); toast(`${p.number} is out`, { action: { label: 'Undo', onAction: () => setParcels(was) } }) }}>Hand out</GlassSoftButton></li>)}</ul></GlassPanel>
      </div>}
      {app === 'shelves' && <GlassPanel className="flex max-w-md flex-col gap-5 p-5"><GlassField><GlassFieldLabel>Look at</GlassFieldLabel><GlassCascader options={HALLS} loadChildren={load} anyLevel search="Search shelves" value={pick} onValueChange={(v, o) => { say('look ' + v + ' ' + o?.map((x) => x.label)); setPick(v) }} className="w-full" /></GlassField>
        <p className="text-sm">{pick ? pick.join(' / ') : 'Everything'}: {parcels.filter((p) => !pick || pick.every((x, i) => p.place[i] === x)).length} parcels</p>
        <GlassStorageMeter label={pick ? String(HALLS.find((h) => h.value === pick[0])?.label) : 'All'} max={pick ? 60 : 160} data={parcels.filter((p) => !pick || pick.every((x, i) => p.place[i] === x)).map((p) => ({ label: p.number, value: p.size }))} format={(v) => `${v} l`} /></GlassPanel>}
      {app === 'records' && <div className="flex flex-col gap-3"><GlassTabs aria-label="Which" size="sm" value={hall} onValueChange={setHall} options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'The last one' }]} /><GlassJsonViewer title="depot.json" search="Search the record" data={hall === 'a' ? raw : parcels.at(-1)} expanded={rows} onExpandedChange={setRows} className="max-w-xl" /></div>}
      {app === 'till' && <GlassPanel className="mx-auto flex w-full max-w-xs flex-col gap-4 p-5"><output className="text-center text-4xl font-semibold tabular-nums">€{pay || '0'}</output><GlassNumberKeypad type="decimal" maxLength={4} className="w-full" value={pay} onValueChange={setPay} labels={{ pad: 'Amount' }} /><GlassButton disabled={!Number(pay)} onClick={async () => { await wait(500); if (Number(pay) > 100) { toast.error('Too much'); return } say('paid ' + pay); setPay(''); toast.success('Paid') }}>Take the money</GlassButton></GlassPanel>}
      <GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>{number}</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); if ([v.place].flat()[0] === 'yard') return { place: 'It rains. Not the yard.' }; setParcels((a) => [...a, { number, place: [v.place].flat(), size: Number(v.size), taken: new Date(), note: v.note }]); setOpen(false); setNumber(''); toast.success('It has its place') }}>
          <GlassField name="place"><GlassFieldLabel>Where to</GlassFieldLabel><GlassCascader required options={HALLS} loadChildren={load} placeholder="Choose a shelf" className="w-full" /><GlassFieldError match="valueMissing">It needs a shelf.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassSelect defaultValue="20" options={[{ value: '20', label: '20 l' }, { value: '60', label: '60 l' }, { value: '120', label: '120 l' }]} className="w-full" /></GlassField>
          <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormMessage /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Put it there</GlassFormSubmit></div>
        </GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={ask} onOpenChange={setAsk} alert><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogDescription>The next one needs a PIN.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setMe(null)}>Sign out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
