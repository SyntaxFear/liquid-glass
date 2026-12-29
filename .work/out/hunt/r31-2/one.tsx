import { useEffect, useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

const RIGHTS = ['Read', 'Comment', 'Edit', 'Publish', 'Delete', 'Invite', 'Billing', 'Export'].map((label) => ({ value: label.toLowerCase(), label }))
const ROLES: Record<string, string[]> = { editor: ['read', 'comment', 'edit'], viewer: ['read'], owner: RIGHTS.map((r) => r.value) }
// The developer: rights of a role, the role chosen by a Select over it; saved to a server a moment later.
export const Rights = () => {
  const [role, setRole] = useState<string>('editor')
  const [all, setAll] = useState(ROLES)
  const [sent, setSent] = useState('')
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <GlassSelect label="Role" value={role} onValueChange={(v: any) => setRole(v)} options={Object.keys(ROLES).map((r) => ({ value: r, label: r }))} />
      <form onSubmit={(e) => { e.preventDefault(); setSent(new FormData(e.currentTarget).getAll('rights').join()) }}>
        <GlassTransferList aria-label="Rights" name="rights" filterable options={RIGHTS} value={all[role]} onValueChange={(v) => setAll((a) => ({ ...a, [role]: v }))} fromLabel="Not allowed" toLabel="Allowed" />
        <GlassButton type="submit" className="mt-4">Save</GlassButton>
      </form>
      <output data-out="">{sent}</output>
    </div>
  )
}
// The visitor on a phone: volunteers for a shift, in a sheet, whose list comes late, and who types a new one in.
export const Shift = () => {
  const [people, setPeople] = useState<{ value: string; label: string; description?: string }[]>([])
  const [on, setOn] = useState<string[]>(['2', '5'])
  const [text, setText] = useState('')
  useEffect(() => { const t = setTimeout(() => setPeople(Array.from({ length: 14 }, (_, i) => ({ value: String(i), label: ['Nino', 'Luka', 'Maria', 'Tom', 'Elif', 'Can', 'Olga'][i % 7]! + ' ' + i, description: i % 2 ? 'Bar' : 'Gate' }))), 700); return () => clearTimeout(t) }, [])
  return (
    <GlassSheet>
      <GlassSheetTrigger>Saturday</GlassSheetTrigger>
      <GlassSheetContent>
        <GlassSheetTitle>Saturday, late shift</GlassSheetTitle>
        <GlassTransferList aria-label="Shift" options={people} value={on} onValueChange={setOn} fromLabel="Free" toLabel="On" />
        <GlassInput aria-label="New" value={text} onValueChange={setText} />
        <GlassButton onClick={() => { setPeople((p) => [{ value: 'n' + p.length, label: text }, ...p]); setText('') }}>Add person</GlassButton>
        <output data-out="">{on.join()}</output>
      </GlassSheetContent>
    </GlassSheet>
  )
}
// Battery: a car, whose kilometres and percent are switched; a table of sensors sorted; the page's status bar.
export const Car = () => {
  const [km, setKm] = useState(false), [v, setV] = useState(64), [c, setC] = useState(false)
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <GlassPanel className="flex items-center justify-between p-5"><div><p className="font-semibold">Volt 3</p><p>Garage</p></div>
        <GlassBattery size="lg" value={v} charging={c} label={km ? 'Range' : 'Charge'} format={km ? (x) => `${Math.round(x * 4.1)} km` : undefined} /></GlassPanel>
      <GlassTabs aria-label="Unit" value={km ? 'km' : 'p'} onValueChange={(x: any) => setKm(x === 'km')} options={[{ value: "p", label: 'Percent' }, { value: 'km', label: 'Range' }] as any} />
      <GlassButton onClick={() => { setC(!c); setV(c ? 9 : 100) }}>Plug</GlassButton>
      <p>The key has <GlassBattery value={v} aria-label="Key" className="inline-flex align-middle" /> left.</p>
      <table className="w-full"><tbody>{[7, 45, null, 100].map((x, i) => <tr key={i}><td>Sensor {i}</td><td><GlassBattery size="md" value={x} label="Cell" /></td><td><GlassBattery value={x} showValue={false} aria-label={'s' + i} /></td></tr>)}</tbody></table>
    </div>
  )
}
// Bento: a landing page: features, one tile appearing with a Tab, one with an input, one lazily filled.
export const Landing = () => {
  const [pro, setPro] = useState(false), [mail, setMail] = useState('')
  return (
    <main className="mx-auto max-w-4xl"><h2 className="mb-6 text-3xl font-semibold">Everything in one place</h2>
      <GlassButton onClick={() => setPro(!pro)}>Pro</GlassButton>
      <GlassBentoGrid className="mt-4">
        <GlassBentoTile across={2} down={2} title={<h3>Invoices that write themselves</h3>} description="From your calendar" media={<svg viewBox="0 0 400 300" className="size-full"><rect width="400" height="300" fill="#ffd60a" /></svg>} />
        <GlassBentoTile title={<h3>Paid on time</h3>}><GlassProgressCircle aria-label="Paid" value={92} tube={false} /></GlassBentoTile>
        {pro && <GlassBentoTile title={<h3>Team</h3>} description="Up to fifty people, each with rights of their own"><p>12 online</p></GlassBentoTile>}
        <GlassBentoTile across={2} title={<h3>Stay in touch</h3>}><form className="flex gap-2"><GlassInput aria-label="Mail" value={mail} onValueChange={setMail} className="min-w-0 flex-1" /><GlassButton type="button">Join</GlassButton></form></GlassBentoTile>
        <GlassBentoTile across={4} title={<h3>Income</h3>}><GlassSparkline aria-label="Income" area data={[1, 3, 2, 5, 4, 8]} className="h-12 w-full" /></GlassBentoTile>
      </GlassBentoGrid>
    </main>
  )
}
const cats = [{ id: 'necessary', label: 'Necessary', required: true }, { id: 'stats', label: 'Statistics', description: 'Pages read' }, { id: 'ads', label: 'Adverts', description: 'Shown by others' }]
// Cookies: a shop where the video waits; the developer keeps the answer at a server, answered slowly.
export const Shop = () => {
  const { choice, ask, forget } = useCookieConsent()
  return (
    <div className="flex flex-col gap-4"><a href="#main">Shop</a>
      <GlassInput aria-label="Search the shop" />
      {choice?.ads ? <div data-film="">film</div> : <GlassButton onClick={ask}>Allow the film</GlassButton>}
      <GlassButton onClick={forget}>Forget</GlassButton>
      <GlassCookieConsent categories={cats} policy={<a href="#p">Read more</a>} align="end" />
      <div style={{ height: 1600 }} /><footer><button onClick={ask}>Cookies</button></footer><output data-out="">{JSON.stringify(choice)}</output>
    </div>
  )
}
export const Server = () => {
  const [choice, setChoice] = useState<any>(null), [n, setN] = useState(0)
  return <div><button onClick={() => setN(n + 1)}>r{n}</button><GlassCookieConsent categories={cats} choice={choice} onConsent={(c) => { setN((x) => x + 1); setTimeout(() => setChoice(c), 900) }} /><output data-out="">{JSON.stringify(choice)}</output></div>
}
// Receipt: orders in a list, shown one at a time by a press; a restaurant split; a refund.
const orders = [
  { id: 'A1', items: [{ id: 'x', title: 'Phone case', price: 19.99, quantity: 3 }, { id: 'y', title: 'Cable', price: 0.1 }, { id: 'z', title: 'Film', price: 0.2 }], adj: [{ label: 'Spring sale', amount: -6 }, { label: 'Delivery', amount: 'Free' }] },
  { id: 'B2', items: [{ id: 'x', title: 'Returned: lamp', price: -89.5 }, { id: 'w', title: 'Fabric, by the metre', price: 12.4, quantity: 2.35 }], adj: [{ label: 'VAT 20%, included', amount: null }] },
]
export const Orders = () => {
  const [at, setAt] = useState(0), o = orders[at]!
  return (
    <div className="flex flex-wrap gap-6"><div>{orders.map((x, i) => <GlassButton key={x.id} onClick={() => setAt(i)}>{'Order ' + x.id}</GlassButton>)}<GlassButton onClick={() => window.print()}>Print</GlassButton></div>
      <GlassReceipt key={o.id} title="Tin & Thread" description={'12 Harbour St\nOpen till six'} details={[{ label: 'Order', value: o.id, copy: true }, { label: 'Paid', value: '3 May 2026, 14:20' }]} items={o.items} adjustments={o.adj} payments={[{ label: 'Card', amount: 54.27 }]} code={'https://t.example/' + o.id}>Keep it. <a href="#r">Bring something back</a></GlassReceipt>
    </div>
  )
}
