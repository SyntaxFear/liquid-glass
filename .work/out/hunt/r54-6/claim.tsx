// An insurance claim after a burst pipe: where and when, what was lost (rooms and things), how the damage is shared out, photos looked through, the offer that comes back and may be refused.
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Thing = { id: string; name: string; value?: number; age?: number; children?: Thing[] }
const ROOMS: Thing[] = [{ id: 'kitchen', name: 'Kitchen', children: [{ id: 'floor', name: 'Oak floor, 14 square metres', value: 1890, age: 6 }, { id: 'fridge', name: 'Fridge', value: 640, age: 3 }] }, { id: 'cellar', name: 'Cellar', children: [{ id: 'bikes', name: 'Two bicycles', value: 980, age: 4 }, { id: 'shelf', name: 'Shelves', value: 120, age: 11 }, { id: 'wine', name: 'Wine', value: 300, age: 9 }] }, { id: 'hall', name: 'Hall', children: [] }]
const leaves = (r: Thing[]): Thing[] => r.flatMap((x) => x.children ? leaves(x.children) : [x])
const worth = (r: Thing): number => r.children ? r.children.reduce((a, c) => a + worth(c), 0) : r.value ?? 0
const eur = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
let sends = 0
export function App() {
  const [step, setStep] = useState(+(location.hash.slice(1) || 0)), [rooms, setRooms] = useState(ROOMS), [lost, setLost] = useState<string[]>([]), [add, setAdd] = useState<string | null>(null), [first, setFirst] = useState<any>({ country: null, since: null })
  const [photos, setPhotos] = useState<string[] | null>(null), [bad, setBad] = useState<string[]>([]), [offer, setOffer] = useState<number | null | undefined>(undefined), [act, setAct] = useState<number | null>(null), [phone, setPhone] = useState(false)
  useEffect(() => { if (step === 3 && !photos) wait(700).then(() => setPhotos(['Kitchen ceiling', 'Oak floor', 'Cellar stairs', 'The pipe'])) }, [step, photos])
  const things = useMemo(() => leaves(rooms), [rooms]), sum = things.filter((t) => lost.includes(t.id)).reduce((a, t) => a + (t.value ?? 0), 0)
  const columns = useMemo<GlassTreeTableColumn<Thing>[]>(() => [{ accessor: 'name', header: 'What' }, { accessor: 'value', header: 'Worth', align: 'end', width: 80, cell: (r) => eur.format(worth(r)) }, { id: 'more', accessor: 'id', header: '', align: 'end', width: 60, cell: (r) => r.children ? <GlassSoftButton size="sm" aria-label={`Add to ${r.name}`} onClick={() => setAdd(r.id)}>Add</GlassSoftButton> : <GlassSoftButton size="sm" aria-label={`Remove ${r.name}`} onClick={() => { const was = rooms; setRooms((x) => x.map((k) => ({ ...k, children: k.children?.filter((c) => c.id !== r.id) }))); toast(`${r.name} removed`, { action: { label: 'Undo', onAction: () => setRooms(was) } }) }}>×</GlassSoftButton> }], [rooms])
  const NAMES = ['Where and when', 'What was lost', 'Shares', 'Photos', 'Offer']
  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 pb-24 text-neutral-900 dark:text-white">
      <GlassCookieConsent align="end" categories={[{ id: 'necessary', label: 'Necessary', required: true }]} onConsent={(c) => say('ok ' + JSON.stringify(c))} />
      <GlassPageHeader title={NAMES[step]} description={`Claim 40127${first.country ? `, ${first.country}` : ''}`} back={step > 0 ? <GlassPageHeaderBack asChild><button type="button" onClick={() => setStep(step - 1)}>{NAMES[step - 1]}</button></GlassPageHeaderBack> : undefined}
        actions={<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setPhone(true)}>Call us</GlassMenuItem><GlassMenuItem onSelect={() => { setLost([]); setStep(0); toast('Begun again') }}>Begin again</GlassMenuItem></GlassMenuContent></GlassMenu>}><p className="text-sm">Step {step + 1} of 5</p></GlassPageHeader>
      {phone && <GlassDynamicIsland className="fixed inset-x-0 top-16 z-40" activities={[{ id: 'q', label: 'You are third in the line', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: '3rd', content: <div className="flex justify-between"><p>About four minutes.</p><GlassSoftButton onClick={() => setPhone(false)}>Hang up</GlassSoftButton></div> }]} />}
      <main className="mt-6">
        {step === 0 && <GlassPanel className="p-5"><GlassForm summary="Not yet" className="flex flex-col gap-4" onSubmit={async (v: any, e: any) => { say(JSON.stringify(v)); await wait(400); if (v.country === 'FR') return { country: 'We do not insure in France.' }; setFirst(v); setStep(1) }}>
          <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required countries={['GE', 'FR', 'DE', 'GB', 'CI', 'TT', 'NL']} className="w-full" defaultValue={first.country} /><GlassFieldError match="valueMissing">Say which country.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="since"><GlassFieldLabel>Insured since</GlassFieldLabel><GlassMonthPicker required max="2026-12" className="w-full" defaultValue={first.since} /><GlassFieldError match="valueMissing">Say since when.</GlassFieldError></GlassField>
          <GlassField name="story"><GlassFieldLabel>What happened?</GlassFieldLabel><GlassTextarea className="w-full" required rows={2} defaultValue={first.story} /><GlassFieldError match="valueMissing">A few words.</GlassFieldError></GlassField>
          <GlassFormMessage /><div className="flex gap-2"><GlassFormSubmit>Go on</GlassFormSubmit><GlassFormReset>Empty it</GlassFormReset></div></GlassForm><GlassVirtualKeyboard className="mt-4 w-full" layout={{ rows: ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю'] }} /></GlassPanel>}
        {step === 1 && <><GlassTreeTable aria-label="Things" stickyColumn selectable columns={columns} data={rooms} defaultExpanded={['kitchen', 'cellar']} selected={lost} onSelectedChange={(s) => { say('lost ' + s); setLost(s) }} />
          <p className="my-4" data-sum>{eur.format(sum)} in all</p><GlassPanel className="p-4"><GlassScatterPlot aria-label="Things by age and worth" height={220} data={things} x="age" xLabel="Years" y="value" yLabel="Worth" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} label="name" group={(t) => lost.includes(t.id) ? 'Lost' : 'Saved'} groups={[{ key: 'Lost' }, { key: 'Saved' }]} active={act} onActiveChange={setAct} /></GlassPanel>
          <GlassButton className="mt-4" disabled={!lost.length} onClick={() => setStep(2)}>To the shares</GlassButton></>}
        {step === 2 && <GlassPanel className="p-5"><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(300); if (++sends === 1) return { share: 'They have to make more than 100 together.' }; setStep(3) }}><GlassField name="share"><GlassFieldLabel>How much of each is water?</GlassFieldLabel><GlassEqualizer className="h-64 w-full" bands={['Kitchen', 'Cellar', 'Hall']} min={0} max={100} step={5} format={(v) => `${v}%`} curve={false} defaultValue={[50, 50, 0]} /><GlassFieldError match="customError" /></GlassField><GlassFormMessage /><div className="flex gap-2"><GlassFormSubmit>Go on</GlassFormSubmit><GlassFormReset>As before</GlassFormReset></div></GlassForm></GlassPanel>}
        {step === 3 && (photos ? <div className="grid justify-items-center gap-4"><GlassCardStack aria-label="Photos" variant="bare" controls={false} className="h-72 w-64" onValueChange={(v) => say('photo ' + v)}>{photos.map((f, i) => <div key={f} className="flex h-full flex-col justify-end rounded-[28px] p-4 text-white" style={{ background: ['#355c7d', '#6c5b7b', '#c06c84', '#2a9d8f'][i % 4] }}><p>{f}</p><GlassSoftButton onClick={() => setBad((b) => b.includes(f) ? b.filter((x) => x !== f) : [...b, f])}>{bad.includes(f) ? 'Left out' : 'Leave out'}</GlassSoftButton></div>)}</GlassCardStack><p>{bad.length} left out</p><GlassButton onClick={() => { setStep(4); setOffer(undefined); wait(900).then(() => setOffer(Math.round(sum * 0.7))) }}>Send it all</GlassButton></div> : <p role="status">Fetching the photos</p>)}
        {step === 4 && (offer === undefined ? <p role="status">We are looking at it</p> : <div className="grid gap-5 sm:grid-cols-2"><GlassTiltCard className="p-5" tilt={14}><GlassTiltLayer depth={30}><p className="text-3xl font-semibold" data-offer>{offer === null ? 'Refused' : eur.format(offer)}</p></GlassTiltLayer><p className="mt-2">Our offer</p><div className="mt-4 flex gap-2"><GlassSoftButton variant="solid" onClick={() => toast.success('The money is on its way')}>Take it</GlassSoftButton><GlassSoftButton onClick={() => { setOffer((o) => (o ?? 0) + 200); toast('They went up') }}>Too little</GlassSoftButton></div></GlassTiltCard>
          <GlassCoupon offer="−10%" title="On your next year" code="DRYFEET" expires="2026-12-30" onApply={() => true} /><GlassProductCard title="A water alarm" description="Rings before the floor is wet" price={null} currency="EUR" onAdd={() => {}} ratio="3 / 2" media={<div className="bg-linear-to-br from-sky-400 to-indigo-600" />} />
          <GlassLeaderboard aria-label="Fastest paid" goodWhen="down" format={(v) => `${v} days`} items={[{ id: 'a', name: 'Fire', score: 12 }, { id: 'b', name: 'Water', score: 9, me: true }, { id: 'c', name: 'Theft', score: 31 }]} /></div>)}
      </main>
      <GlassSheet open={!!add} onOpenChange={(o) => { if (!o) setAdd(null) }}><GlassSheetContent><GlassSheetTitle>Add to {rooms.find((r) => r.id === add)?.name}</GlassSheetTitle><GlassSheetBody><GlassForm className="flex flex-col gap-4" onSubmit={(v: any) => { const id = 'n' + Date.now(); setRooms((x) => x.map((r) => r.id === add ? { ...r, children: [...r.children!, { id, name: v.what, value: +v.worth, age: 1 }] } : r)); setLost((l) => [...l, id]); setAdd(null) }}><GlassField name="what"><GlassFieldLabel>What</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError /></GlassField><GlassField name="worth"><GlassFieldLabel>Worth</GlassFieldLabel><GlassNumberInput required min={1} className="w-full" /><GlassFieldError /></GlassField><GlassFormSubmit>Add it</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
