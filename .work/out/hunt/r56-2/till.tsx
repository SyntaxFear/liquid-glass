// A hardware shop's till: every customer is a tab, an article is found by its shelf, a length is worked out on the calculator; it is paid, given back, brought home; what the card machine said is looked at.
import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const SHELVES: GlassCascaderOption[] = [
  { value: 'fix', label: 'Fixings', children: [] },
  { value: 'wood', label: 'Timber', children: [] },
  { value: 'paint', label: 'Paint', children: [{ value: 'matt', label: 'Matt white, 5 l' }, { value: 'oil', label: 'Linseed oil, 1 l' }] },
  { value: 'yard', label: 'Yard', disabled: true },
]
const PRICE: Record<string, { price: number; by?: string }> = { screw: { price: 0.08 }, plug: { price: 0.05 }, batten: { price: 2.35, by: 'metre' }, board: { price: 7.9, by: 'metre' }, matt: { price: 41.5 }, oil: { price: 12 } }
let tries = 0
const load = async (o: GlassCascaderOption) => { await wait(600); if (o.value === 'wood' && tries++ < 1) throw new Error('shelf'); return o.value === 'fix' ? [{ value: 'screw', label: 'Screw 4 × 40' }, { value: 'plug', label: 'Wall plug 8 mm' }] : [{ value: 'batten', label: 'Roof batten' }, { value: 'board', label: 'Spruce board' }] }
type Line = { id: string; title: string; price: number; quantity: number; by?: string }
type Bill = { value: string; label: string; lines: Line[]; paid?: { no: string; answer: unknown }; home?: Partial<GlassAddress> }
const STREETS: [string, string, string][] = [['14 Ropewalk', 'BS1 6ST', 'Bristol'], ['3 Rope Street', 'SE16 7TE', 'London'], ['88 Station Road', 'CB1 2JW', 'Cambridge']]
const find = async (q: string, s: AbortSignal): Promise<GlassAddressOption[]> => { await wait(400); s.throwIfAborted(); return STREETS.filter((x) => x.join(' ').toLowerCase().includes(q.toLowerCase())).map(([line1, postalCode, city]) => ({ value: line1, label: line1, description: city, address: async () => { await wait(500); return { country: 'GB', line1, postalCode, city } } })) }
export function App() {
  const [bills, setBills] = useState<Bill[]>([{ value: 'b1', label: 'Customer 1', lines: [] }]), [at, setAt] = useState<string | null>('b1'), count = useRef(1)
  const [dark, setDark] = useState(false), [home, setHome] = useState(false), [pay, setPay] = useState(false), [ask] = useState(() => createConfirm()), [view, setView] = useState('paper'), paying = useRef(0), sends = useRef(0)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const bill = bills.find((b) => b.value === at), edit = (v: string, f: (b: Bill) => Partial<Bill>) => setBills((all) => all.map((b) => (b.value === v ? { ...b, ...f(b) } : b)))
  const sum = (b: Bill) => b.lines.reduce((a, l) => a + l.price * l.quantity, 0) + (b.home ? 15 : 0)
  const add = () => { const v = `b${++count.current}`; setBills((b) => [...b, { value: v, label: `Customer ${count.current}`, lines: [] }]); setAt(v) }
  const card = async () => { const b = bill!; await wait(900); if (paying.current++ < 1) { toast.error('The card machine did not answer', { description: 'Nothing was taken.' }); throw new Error('machine') }
    edit(b.value, () => ({ paid: { no: `T-${200 + paying.current}`, answer: { approved: true, amount: sum(b), card: { brand: 'Visa', last4: '4242', present: true }, lines: b.lines, at: new Date('2027-01-01T10:12:00Z'), merchant: null } } })); setPay(false); toast.success('Paid') }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">Nail &amp; Oak</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-4xl flex-col gap-5 px-4 pt-4 pb-16">
      <GlassBrowserTabs aria-label="Customers" items={bills.map((b): GlassBrowserTab => ({ value: b.value, label: b.label, unsaved: !!b.lines.length && !b.paid }))} onItemsChange={(items) => { say('items', items.map((i) => i.value)); setBills((all) => items.map((i) => all.find((b) => b.value === i.value)!)) }} value={at} onValueChange={(v) => { say('tab', v); setAt(v) }} onAdd={add} onClose={(i) => (i.unsaved ? ask() : true)} labels={{ add: 'Next customer' }}>
        {bills.map((b) => <GlassBrowserTabsPanel key={b.value} value={b.value} className="pt-5">{b.paid ? <div className="flex flex-col items-start gap-5">
          <GlassTabs aria-label="What to see" value={view} onValueChange={setView} options={[{ value: 'paper', label: 'Receipt' }, { value: 'machine', label: 'Card machine' }]} />
          {view === 'paper' ? <GlassReceipt title="Nail & Oak" description="3 Mill Lane" details={[{ label: 'Receipt', value: b.paid.no, copy: true }]} items={b.lines} adjustments={b.home ? [{ label: 'Brought to you', amount: 15 }] : undefined} payments={[{ label: 'Visa ending 4242', amount: sum(b) }]} currency="GBP" code={`https://nail.example/${b.paid.no}`}>{b.home?.line1 ? `To ${b.home.line1}, ${b.home.city}` : 'Thank you.'}</GlassReceipt> : <GlassJsonViewer title="answer.json" data={b.paid.answer} className="w-full max-w-lg" />}
          <div className="flex flex-wrap gap-3"><GlassHoldButton pendingLabel="Giving back" successLabel="Given back" errorLabel="Not given back" onConfirm={async () => { await wait(700); edit(b.value, () => ({ paid: undefined })); toast('Given back', { action: { label: 'Undo', onAction: () => edit(b.value, () => ({ paid: b.paid })) } }) }}>Hold to give it back</GlassHoldButton></div>
        </div> : <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_18rem]">
          <Entry onLine={(l) => edit(b.value, (x) => ({ lines: [...x.lines.filter((y) => y.id !== l.id), l] }))} />
          <GlassPanel className="flex flex-col gap-4 p-5"><h2 className="text-[17px] leading-6 font-semibold">{b.label}</h2>
            {b.lines.length ? <GlassReceipt variant="bare" title="So far" items={b.lines} adjustments={[{ label: 'Brought home', amount: b.home ? 15 : 'No' }]} currency="GBP" className="w-full" /> : <GlassEmptyState size="sm" title="Nothing yet" />}
            {b.lines.length > 0 && <><div className="flex flex-wrap gap-2"><GlassButton variant="soft" size="sm" onClick={() => setHome(true)}>Bring it home</GlassButton><GlassButton size="sm" onClick={() => setPay(true)}>Pay</GlassButton></div>
              <GlassHoldButton variant="soft" size="sm" onConfirm={() => edit(b.value, () => ({ lines: [], home: undefined }))}>Hold to empty</GlassHoldButton></>}
          </GlassPanel></div>}</GlassBrowserTabsPanel>)}
        {!bills.length && <GlassPanel className="mt-5 p-6"><GlassEmptyState title="Nobody at the till"><GlassButton onClick={add}>Next customer</GlassButton></GlassEmptyState></GlassPanel>}
      </GlassBrowserTabs>
    </main>
    <GlassSheet side="right" open={home} onOpenChange={setHome}><GlassSheetContent><GlassSheetTitle>Where to</GlassSheetTitle><GlassSheetBody>
      <GlassForm onSubmit={async (v: any) => { say('home', v); await wait(600); if (sends.current++ < 1) return { 'to.postalCode': 'We do not drive there. Another code?' }; edit(at!, () => ({ home: { line1: v['to.line1'], city: v['to.city'] } })); setHome(false) }} className="flex flex-col gap-4">
        <GlassAddressInput name="to" legend="Address" required loadOptions={find} defaultValue={{ country: 'GB' }} countries={['GB', 'IE']} /><GlassFormMessage sent="Noted." /><GlassFormSubmit pendingLabel="Asking the driver">Bring it there</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={pay} onOpenChange={setPay}><GlassDialogContent><GlassDialogTitle>Take the card</GlassDialogTitle><GlassDialogDescription>{bill ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(sum(bill)) : ''}</GlassDialogDescription><div className="flex justify-center"><GlassHoldButton variant="soft" tone="blue" size="lg" duration={800} pendingLabel="Asking the bank" errorLabel="Not paid. Hold again" onConfirm={card}>Hold to take it</GlassHoldButton></div><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close a bill that is not paid?</GlassDialogTitle><GlassDialogDescription>Its lines are lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
function Entry({ onLine }: { onLine: (l: Line) => void }) {
  const [way, setWay] = useState<string[] | null>(null), [name, setName] = useState(''), [n, setN] = useState<number | null>(1), what = way && PRICE[way.at(-1)!]
  return <GlassPanel className="flex flex-col gap-5 p-5">
    <GlassField name="article"><GlassFieldLabel>Article</GlassFieldLabel><GlassCascader className="w-full" options={SHELVES} loadChildren={load} search="Search the shelves" value={way} onValueChange={(v, o) => { say('way', v); setWay(v); setName(o?.at(-1)?.label as string ?? '') }} /></GlassField>
    <GlassField name="n"><GlassFieldLabel>{what?.by ? 'Metres' : 'Pieces'}</GlassFieldLabel><div className="flex items-center gap-2"><GlassNumberInput className="min-w-0 flex-1" value={n} onValueChange={setN} min={0} step={what?.by ? 0.1 : 1} />
      <GlassPopover><GlassPopoverTrigger>Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work it out"><GlassCalculator size="sm" className="w-full" defaultValue={n ?? 0} onResult={(r, s) => { say('result', r, s); setN(Math.max(0, r)) }} /></GlassPopoverContent></GlassPopover></div></GlassField>
    <GlassButton disabled={!what || !n} onClick={() => { onLine({ id: way!.at(-1)!, title: name, price: what!.price, quantity: n!, by: what!.by }); setWay(null); setN(1) }}>Put it on the bill</GlassButton>
  </GlassPanel>
}
