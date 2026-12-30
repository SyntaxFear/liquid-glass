import { useEffect, useRef, useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import Checkbox from '@/components/liquid-glass/controls/Checkbox'
const w = window as any
const tell = (k: string) => (...v: any) => { (w.told ??= []).push([k, ...v]) }
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="${c}" d="M0 0h900v600H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l900 600M900 0L0 600"/></svg>`)}`
export const Cards = () => {
  const [n, setN] = useState(0); w.next = () => setN((x) => x + 1); const [out, setOut] = useState(false); w.setOut = setOut
  const [code, setCode] = useState('ONE'); w.setCode = setCode; const [on, setOn] = useState(false); w.setOn = setOn
  const [st, setSt] = useState<any>('valid'); w.setSt = setSt; const [there, setThere] = useState(true); w.setThere = setThere
  const p = [{ title: 'Mug', price: 24, href: '#mug' }, { title: 'Lamp', price: 1289.5, href: '#lamp', originalPrice: 1500 }][n % 2]
  return <main className="grid max-w-3xl grid-cols-1 gap-4 p-4 sm:grid-cols-2">
    {there && <GlassProductCard data-testid="p1" {...p} ratio="4 / 5" media={<img src={pic('#2b7a99')} alt="It" />} soldOut={out} onAdd={() => { tell('add')(p.title); return wait(700) }} rating={4.26} ratingCount={1200} badge="−25%" locale="de-DE" currency="EUR" />}
    <div className="space-y-4">
      <GlassProductCard data-testid="p2" title="Two" href="#two" actions={<><GlassButton onClick={() => tell('buy')()}>Buy</GlassButton><GlassButton onClick={() => tell('later')()}>Later</GlassButton></>} price="19.9" {...{} as any} description={<>Ships <a href="#ship">today</a></>} />
      <GlassCoupon data-testid="c1" offer="20% off" title="Yours" code={code} expires="2027-01-31" onApply={(c) => { tell('take')(c); return wait(500) }} onAppliedChange={tell('applied')} />
      <GlassCoupon data-testid="c2" offer="Free delivery" title="Member" onApply={() => { tell('two')(); setOn(true) }} applied={on} onAppliedChange={tell('applied2')} locale="de" expiresLabel={(d) => `Gültig bis ${d}`} expires="2027-01-31" />
      <GlassCoupon data-testid="c3" offer="$5" title="Old" code="OLD" expires="2026-11-30" onApply={tell('never')} />
      <GlassTicket data-testid="t1" title="Night" details={[{ label: 'Seat', value: 'C 12' }]} code="https://a.example/1" number="N-1" status={st} labels={{ used: 'Benutzt' }} /><GlassTicket title="No stub" details={[]}>Bring this</GlassTicket>
    </div></main>
}
export const Address = () => {
  const [a, setA] = useState<Partial<GlassAddress> | null>(null); const [same, setSame] = useState(true); const [b, setB] = useState<Partial<GlassAddress> | null>({ country: 'DE' }); w.a = a; w.b = b; const [round, setRound] = useState(0); w.setRound = setRound
  useEffect(() => { void wait(1000).then(() => setA({ country: 'us', line1: '1 Main', line2: null as any, city: 'Boston', region: 'MA', postalCode: '02116' })) }, [round])
  return <main className="max-w-xl p-4"><GlassForm onSubmit={async (s: any) => { w.sent = s; await wait(300) }}>
    <GlassAddressInput legend="Shipping" name="ship" required value={a} onValueChange={(v) => setA(v)} countries={['US', 'GB', 'JP', 'HK']} autoComplete="shipping" loadOptions={async (q, s, c) => { await wait(200); if (q.length < 5) throw new Error('x'); return [{ value: '1', label: 'Slow Street 1', address: async () => { await wait(400); if (q.includes('bad')) throw new Error('y'); return { country: c!, city: 'Slowtown', postalCode: '99999', region: 'CA' } } }, { value: '2', label: 'No address 2' }] }} />
    <Checkbox label="Bill goes there too" checked={same} onChange={setSame} />
    {!same && <GlassAddressInput legend="Billing" name="bill" required value={b} onValueChange={(v) => setB(v)} locale="de" labels={{ country: 'Land', street: 'Straße', city: 'Ort', postalCode: 'PLZ' }} optionalLabel="freiwillig" />}
    <GlassAddressInput aria-label="Gift" name="gift" defaultValue={{ country: 'JP', line1: 'M 1' }} disabled={same} size="sm" />
    <div className="flex gap-3"><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit><GlassFormMessage sent="Sent." /></div></GlassForm></main>
}
export const Look = () => { const [n, setN] = useState(0); const [z, setZ] = useState(2); const [off, setOff] = useState(false); const [dlg, setDlg] = useState(false); Object.assign(w, { setZ, setOff }); const c = ['#2b7a99', '#e4573d', '#2f7d5f']
  return <main className="p-6"><div className="flex max-w-2xl flex-col gap-3 md:flex-row"><fieldset disabled={off} className="flex-1"><GlassMagnifier data-testid="m1" zoom={z} rest={{ x: 20, y: 20 }} size="lg" className="aspect-[3/2] rounded-none"><img src={pic(c[n])} alt={'Side ' + n} /></GlassMagnifier></fieldset><div className="flex gap-2 md:flex-col">{c.map((_, i) => <GlassButton key={i} onClick={() => setN(i)}>{'Side ' + i}</GlassButton>)}<GlassButton onClick={() => setDlg(true)}>Large</GlassButton></div></div>
  <GlassCard className="mt-4 w-80 p-4"><GlassMagnifier size="sm" label="Label larger"><div className="p-3 text-[10px]">Wash by hand in cold water. Dry flat, away from the sun.</div></GlassMagnifier></GlassCard>
  <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent className="max-w-lg"><GlassDialogTitle>Large</GlassDialogTitle><GlassMagnifier data-testid="m2" zoom={6} className="aspect-[3/2]"><img src={pic(c[n])} alt="Large" /></GlassMagnifier></GlassDialogContent></GlassDialog><div style={{ height: 1200 }} /></main> }
