import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const say = (...x: unknown[]) => void ((window as any).said ??= []).push(x.map((one) => (typeof one === 'string' ? one : JSON.stringify(one))).join(' '))
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const KNOWN: GlassAddressOption[] = [
  { value: 'a', label: '548 Market Street', description: 'San Francisco, CA', address: { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } },
  { value: 'b', label: '9 Market Road', description: 'Boston, MA', address: async (signal) => { await wait(400); signal.throwIfAborted(); return { country: 'US', line1: '9 Market Road', city: 'Boston', region: 'MA', postalCode: '02116' } } },
  { value: 'c', label: '14 rue du Marché', description: 'Lyon', address: { country: 'FR', line1: '14 rue du Marché', city: 'Lyon', postalCode: '69001' } },
]
const find = async (query: string, signal: AbortSignal) => { await wait(200); signal.throwIfAborted(); return KNOWN.filter((one) => one.label!.toLowerCase().includes(query.toLowerCase())) }
const SLOTS = ['2027-01-04T09:00', '2027-01-04T09:30', '2027-01-04T14:00', '2027-01-05T10:00', '2027-02-02T18:00', { value: '2027-01-05T11:00', disabled: true }]

/** A visit is booked: address, time, coupon. */
export function Checkout({ late }: { late?: boolean } = {}) {
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const [slot, setSlot] = useState<string | null>(null)
  const [n, setN] = useState(0)
  void late
  return (
    <GlassForm key={n} className="w-full max-w-xl" onSubmit={async (data: any) => { say('sent', data, address); await wait(200) }} onReset={() => say('reset')}>
      <GlassAddressInput legend="Ship to" name="ship" required loadOptions={find} value={address} onValueChange={(next) => { say('address', next); setAddress(next) }} suggested={['US', 'FR']} />
      <GlassField name="slot">
        <GlassFieldLabel>Delivery</GlassFieldLabel>
        <GlassBookingSlots required today="2027-01-01" slots={SLOTS} value={slot} onValueChange={(next) => { say('slot', next); setSlot(next) }} className="w-full">Times are yours.</GlassBookingSlots>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
      </GlassField>
      <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" expires="2099-01-31" onApply={async (code) => { say('apply', code); await wait(300) }} onAppliedChange={(on) => say('applied', on)} />
      <GlassCoupon offer="5 off" title="Bad one" code="NO5" onApply={async (code) => { say('apply', code); await wait(100); return false }} onAppliedChange={(on) => say('applied', on)} />
      <div className="flex gap-3"><GlassButton type="reset">Clear</GlassButton><GlassButton type="submit">Order</GlassButton><GlassButton type="button" onClick={() => setN(n + 1)}>Anew</GlassButton></div>
    </GlassForm>
  )
}
/** The same, kept by the fields themselves. */
export function Own() {
  return (
    <form className="flex w-full max-w-xl flex-col gap-4" onSubmit={(event) => { event.preventDefault(); say('sent', Object.fromEntries(new FormData(event.currentTarget))) }}>
      <GlassAddressInput aria-label="Address" name="to" loadOptions={find} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'MA', label: 'Massachusetts' }] }} defaultValue={{ country: 'US', city: 'Austin' }} onValueChange={(next) => say('address', next)} />
      <GlassBookingSlots aria-label="Visit" name="slot" today="2027-01-01" slots={SLOTS} defaultValue="2027-01-05T10:00" onValueChange={(next) => say('slot', next)} />
      <div className="flex gap-3"><GlassButton type="reset">Clear</GlassButton><GlassButton type="submit">Order</GlassButton></div>
    </form>
  )
}
export function Plans() {
  const [plan, setPlan] = useState('solo'), [open, setOpen] = useState(false), fail = useRef(true)
  return (
    <div className="w-full max-w-3xl">
      <p>Plan: <b id="plan">{plan}</b></p>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger>Change plan</GlassDialogTrigger>
        <GlassDialogContent className="max-w-3xl">
          <GlassDialogTitle>Plans</GlassDialogTitle>
          <GlassDialogDescription>Change whenever you like.</GlassDialogDescription>
          <GlassPricingTable
            periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]}
            plans={[{ value: 'solo', title: 'Solo', price: 0, features: ['1 seat'] }, { value: 'team', title: 'Team', highlighted: true, price: { month: 15, year: 12 }, originalPrice: { year: 15 }, features: ['10 seats'] }]}
            compare={[{ label: 'Seats', values: { solo: 1, team: 10 } }]}
            currentPlan={plan}
            onChoose={async (next, period) => { say('choose', next, period); await wait(300); if (fail.current) { fail.current = false; throw new Error('card') } setPlan(next); setOpen(false) }}
          />
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
const HUE = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 6},100,200)"/></svg>`)}`
const PHOTOS = Array.from({ length: 36 }, (_, i) => HUE(i))
export function Turn() {
  const [angle, setAngle] = useState(0)
  return (
    <GlassPanel className="flex w-80 flex-col gap-3 p-4">
      <GlassViewer360 alt="A chair" images={PHOTOS} value={angle} onValueChange={(next) => { say('v', next); setAngle(next) }} onValueCommit={(next) => say('commit', next)} />
      <div className="flex gap-2">{[0, 90, 180].map((a) => <GlassSoftButton key={a} onClick={() => setAngle(a)}>{`To ${a}`}</GlassSoftButton>)}<output>{angle}</output></div>
    </GlassPanel>
  )
}
/** The photos and the best side come from the server. */
export function Fetched() {
  const [thing, setThing] = useState<{ images: string[]; angle: number }>({ images: [], angle: 0 })
  useEffect(() => { const t = setTimeout(() => setThing({ images: PHOTOS, angle: 90 }), 300); return () => clearTimeout(t) }, [])
  return <GlassViewer360 className="w-72" alt="A chair" images={thing.images} value={thing.angle} onValueChange={(angle) => { say('v', angle); setThing((was) => ({ ...was, angle })) }} onValueCommit={(next) => say('commit', next)} />
}
export function Sums() {
  const [price, setPrice] = useState<number | null>(20)
  return (
    <div className="flex flex-col gap-4">
      <GlassCalculator value={price} onValueChange={(next) => { say('v', next); setPrice(next) }} onResult={(n, sum) => say('result', n, sum)} />
      <output>{String(price)}</output>
      <GlassInput aria-label="Elsewhere" />
      <GlassCalculator size="sm" locale="de" onResult={(n, sum) => say('own', n, sum)} />
    </div>
  )
}
export function Lock() {
  const [locked, setLocked] = useState(false)
  return (
    <div className="flex flex-col gap-3">
      <GlassButton onClick={() => setLocked(true)}>Lock</GlassButton>
      <GlassInput aria-label="Note" />
      <GlassLockScreen locked={locked} onLockedChange={(next) => { say('locked', next); setLocked(next) }} check={async (code) => { say('code', code); await wait(200); return code === '2468' }}><p>One message</p></GlassLockScreen>
    </div>
  )
}
export function Party() {
  const [done, setDone] = useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <GlassConfetti active={done} onEnd={() => say('end')}><GlassPanel className="p-6">Goal</GlassPanel></GlassConfetti>
      <GlassButton onClick={() => setDone(!done)}>Toggle</GlassButton>
      <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Paid</GlassDialogTitle><GlassSoftButton onClick={(event) => void throwConfetti(event.currentTarget).then(() => say('thrown'))}>Throw</GlassSoftButton></GlassDialogContent></GlassDialog>
    </div>
  )
}
const PEOPLE: GlassLeaderboardEntry[] = ['Ana', 'Ben', 'Cem', 'Dora', 'Eli', 'Fay', 'Gus'].map((name, i) => ({ id: name, name, score: 100 - i * 10, change: (i % 3) - 1, me: i === 6 }))
export function Board() {
  const [items, setItems] = useState(PEOPLE), [open, setOpen] = useState('')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <GlassLeaderboard aria-label="Week" podium max={5} items={items.map((one) => ({ ...one, onSelect: () => { say('open', one.id); setOpen(one.id) } }))} />
      <GlassButton onClick={() => setItems((all) => all.map((one) => (one.id === 'Gus' ? { ...one, score: (one.score ?? 0) + 45 } : one)))}>Gus scores</GlassButton>
      <output>{open}</output>
    </div>
  )
}
export function Disk() {
  const [files, setFiles] = useState([{ label: 'Photos', value: 40e9 }, { label: 'Videos', value: 30e9 }, { label: 'Apps', value: 5e9 }])
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassStorageMeter label="Phone" max={100e9} data={files} />
      {files.map((one) => <GlassSoftButton key={one.label} onClick={() => setFiles(files.filter((other) => other !== one))}>{`Delete ${one.label}`}</GlassSoftButton>)}
      <GlassSoftButton onClick={() => setFiles([...files, { label: `New ${files.length}`, value: 50e9 }])}>Add</GlassSoftButton>
    </div>
  )
}
export function Charts() {
  const [at, setAt] = useState<number | null>(null)
  const data = [{ label: 'Seen', value: 1000 }, { label: 'Asked', value: 400 }, { label: 'Paid', value: 100 }]
  return (
    <div className="flex w-full max-w-xl flex-col gap-8">
      <GlassFunnelChart aria-label="Funnel" data={data} active={at} onActiveChange={(next) => { say('at', next); setAt(next) }} />
      <output>{at === null ? 'none' : data[at].label}</output>
      <GlassFunnelChart aria-label="Other" data={data} onActiveChange={(next) => say('other', next)} />
      <GlassFlowDiagram aria-label="Flow" nodes={[{ id: 'a', label: 'Begin', description: 'First' }, { id: 'b', label: 'Middle', description: 'Second' }, { id: 'c', label: 'End', description: 'Third' }]} data={[{ from: 'a', to: 'b' }, { from: 'b', to: 'c', label: 'Yes' }, { from: 'c', to: 'a', label: 'Again' }]} onActiveChange={(id: unknown) => say('flow', id)} />
    </div>
  )
}
export function Now() {
  const [list, setList] = useState<string[]>(['timer', 'song']), [text, setText] = useState('')
  const all: Record<string, GlassActivity> = {
    timer: { id: 'timer', label: 'Pasta timer', leading: <i>T</i>, trailing: '8 min', content: <><p>Pasta</p><GlassInput aria-label="Name" value={text} onValueChange={setText} /><GlassSoftButton onClick={() => { say('stop timer'); setList((was) => was.filter((one) => one !== 'timer')) }}>Stop it</GlassSoftButton></> },
    song: { id: 'song', label: 'Now playing', leading: <i>S</i>, trailing: 'Side B', content: <><p>Song</p><GlassSoftButton onClick={() => { say('stop song'); setList((was) => was.filter((one) => one !== 'song')) }}>Stop song</GlassSoftButton></> },
  }
  return (
    <div className="flex h-96 w-full flex-col justify-between">
      <GlassDynamicIsland activities={list.map((id) => all[id])} onExpandedChange={(id) => say('open', id)} />
      <GlassButton onClick={() => setList(['timer', 'song'])}>Both</GlassButton>
    </div>
  )
}
export function End() {
  return (
    <GlassFooter>
      <GlassFooterBrand href="#top" description="Slow travel.">Wayfare</GlassFooterBrand>
      <GlassFooterLinks>{['Trips', 'Company'].map((title) => <GlassFooterGroup key={title} title={title}>{['One', 'Two'].map((one) => <GlassFooterLink key={one} href={`#${title}-${one}`}>{`${title} ${one}`}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
      <GlassFooterEnd>© 2026 <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassSoftButton variant="bare">Mail</GlassSoftButton></GlassFooterActions></GlassFooterEnd>
    </GlassFooter>
  )
}
