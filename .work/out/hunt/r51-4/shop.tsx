import { useState } from 'react'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const PLANS = [{ id: 'lamp', name: 'Reading lamp', price: 89.5, text: 'For long evenings.' }, { id: 'mug', name: 'Enamel mug', price: 24, text: 'Falls and lives.' }, { id: 'rug', name: 'Wool rug', price: 310, text: 'Two by three.' }]
const FOUND = [
  { value: '1', label: '12 Harbour Street', description: 'Whitstable, CT5 1AQ', address: { line1: '12 Harbour Street', city: 'Whitstable', postalCode: 'CT5 1AQ' } },
  { value: '2', label: '12 Harbour Lane', description: 'Padstow (second step)', address: async () => { await wait(900); return { line1: '12 Harbour Lane', city: 'Padstow', postalCode: 'PL28 8BY' } } },
  { value: '3', label: '12 Harbour Gone', description: 'fails', address: async () => { await wait(400); throw new Error('x') } },
]
const SAVED: Record<string, Partial<GlassAddress>> = { home: { country: 'US', line1: '4 Elm Street', city: 'Portland', region: 'OR', postalCode: '97201' }, work: { country: 'DE', line1: 'Torstraße 9', city: 'Berlin', postalCode: '10119' }, new: { country: 'GB' } }
const REGIONS = { US: [{ value: 'OR', label: 'Oregon' }, { value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }
const ICONS = ['heart', 'star', 'leaf', 'sun', 'moon', 'fish'].map((name, i) => ({ name, icon: G(`M4 4h${8 + i}v${16 - i}h-${8 + i}z`) }))
export function App() {
  const [me, setMe] = useState<string | null>(null), [signing, setSigning] = useState(false), [want, setWant] = useState<(typeof PLANS)[0] | null>(null), [checkout, setCheckout] = useState(false)
  const [saved, setSaved] = useState<string | null>('new'), [address, setAddress] = useState<Partial<GlassAddress>>(SAVED.new), [tip, setTip] = useState<number | null>(0), [mark, setMark] = useState<string | null>(null)
  const [orders, setOrders] = useState<any[]>([]), [tab, setTab] = useState('shop'), [list, setList] = useState<any[]>([])
  ;(window as any).address = address
  const buy = (p: (typeof PLANS)[0]) => { setWant(p); if (me) setCheckout(true); else setSigning(true) }
  return (
    <div className="min-h-dvh pb-20 text-neutral-900 dark:text-white"><GlassToaster />
      <GlassNavbar><GlassNavbarBrand href="#">North</GlassNavbarBrand><GlassNavbarActions><span>{me ?? 'Guest'}</span>{me && <GlassSoftButton size="sm" onClick={() => setMe(null)}>Sign out</GlassSoftButton>}</GlassNavbarActions></GlassNavbar>
      <main className="mx-auto grid max-w-4xl grid-cols-1 gap-6 p-4 pt-24">
        <GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'shop', label: 'Shop' }, { value: 'orders', label: 'Orders' }, { value: 'settings', label: 'Settings' }]} />
        {tab === 'shop' && <><GlassSpotlightGroup className="grid grid-cols-1 gap-3 sm:grid-cols-3">{PLANS.map((p) => <GlassSpotlightCard key={p.id} className="grid gap-2 p-5"><h2 className="font-semibold">{p.name}</h2><p className="text-sm opacity-70">{p.text}</p><GlassSoftButton onClick={() => buy(p)} aria-label={`Buy ${p.name}`}>${p.price}</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup>
          <GlassCommentThread aria-label="Questions" comments={toCommentTree(list)} onSend={me ? async (body, to) => { await wait(500); setList((l) => [...l, { id: 'q' + l.length, parentId: to?.id, author: me, time: Date.now(), body, mine: true }]) } : undefined} onEdit={async (c, body) => { await wait(400); if (body === 'fail') throw new Error('x'); setList((l) => l.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x))) }} onRemove={(c) => setList((l) => l.filter((x) => x.id !== c.id))} /></>}
        {tab === 'orders' && <div className="flex flex-wrap gap-4">{orders.length ? orders.map((o) => <GlassReceipt key={o.id} title="North" details={[{ label: 'Order', value: o.id, copy: true }, { label: 'To', value: o.to }]} items={[{ id: 'a', title: o.name, price: o.price }]} adjustments={[{ label: 'Tip', amount: o.tip }]} code={`https://n.example/${o.id}`} />) : <p>No orders yet</p>}</div>}
        {tab === 'settings' && <GlassPanel className="grid grid-cols-1 gap-4 p-5"><GlassThemeSwitcher variant="plain" showLabel /><GlassIconPanel icons={ICONS} value={mark} onValueChange={setMark} /></GlassPanel>}
      </main>
      <GlassDialog open={signing} onOpenChange={setSigning}><GlassDialogContent><GlassDialogTitle>Sign in to buy</GlassDialogTitle><GlassDialogDescription>{want?.name}</GlassDialogDescription>
        <GlassSignInButtons last="mail" onSignIn={async (way) => { await wait(way === 'mail' ? 700 : 1500); if (way === 'key') throw new Error('x'); setMe('Mina'); setSigning(false); setCheckout(true) }}><GlassSignInButton value="mail" icon={G('M4 6h16v12H4z')}>Continue with email</GlassSignInButton><GlassSignInButton value="key" icon={G('M4 6h16v12H4z')}>Continue with a passkey</GlassSignInButton></GlassSignInButtons>
        <GlassDialogClose>Not now</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassSheet open={checkout} onOpenChange={setCheckout} side="right"><GlassSheetContent><GlassSheetTitle>{want?.name}</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (sent: any) => { (window as any).sent = sent; await wait(700); if (sent['ship.city'] === 'Atlantis') return { 'ship.city': 'No letter gets there.' }; setOrders((l) => [{ id: 'N-' + (l.length + 1), name: want!.name, price: want!.price, tip: tip ?? 0, to: `${address.line1}, ${address.city}` }, ...l]); setCheckout(false); setTab('orders'); toast.success('Ordered') }}>
          <GlassSelect label="Address" value={saved} onValueChange={(v) => { setSaved(v); setAddress(SAVED[v!]) }} options={[{ value: 'new', label: 'A new one' }, { value: 'home', label: 'Home' }, { value: 'work', label: 'Work' }]} />
          <GlassAddressInput legend="Ship to" name="ship" required value={address} onValueChange={setAddress} regions={REGIONS} suggested={['GB', 'US', 'DE']} loadOptions={async (q, signal) => { await wait(300); if (q.startsWith('err')) throw new Error('x'); return FOUND.filter((f) => f.label.toLowerCase().includes(q.toLowerCase())) }} />
          <GlassField name="tip"><GlassFieldLabel>Tip</GlassFieldLabel><GlassNumberInput value={tip} onValueChange={setTip} min={0} /></GlassField>
          <details><summary>Work it out</summary><GlassCalculator size="sm" defaultValue={want?.price} onResult={(r) => setTip(Math.round(r))} /></details>
          <GlassFormMessage /><GlassFormSubmit pendingLabel="Ordering">Order</GlassFormSubmit>
        </GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    </div>
  )
}
