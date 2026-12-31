import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCarousel } from '@/components/liquid-glass/glass-carousel'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const L = ((window as any).L ??= []) as any[]
const log = (...a: any[]) => void L.push(a.join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const none: GlassCardValue = { number: '', expiry: '', cvc: '' }

/** The payment page: the card drawn beside its field, turned as the code is written; another way under a tab. */
export function Card() {
  const [card, setCard] = useState<GlassCardValue>(none); const [way, setWay] = useState('card'); const [back, setBack] = useState(false); const [tries, setTries] = useState(0)
  return <div className="flex max-w-md flex-col gap-4">
    <GlassTabs aria-label="Way" value={way} onValueChange={setWay} options={[{ value: 'card', label: 'Card' }, { value: 'bill', label: 'Invoice' }]} />
    {way === 'card' ? <>
      <GlassFlipCard aria-label="Your card" flipped={back} onFlippedChange={setBack} className="h-48 w-80 p-5" front={<p data-front="">{card.number.replace(/(.{4})/g, '$1 ') || 'xxxx'} {card.expiry}</p>} back={<p data-back="">{card.cvc}</p>} />
      <GlassForm onSubmit={async () => { log('pay', card.number, card.expiry, card.cvc); await wait(200); setTries((n) => n + 1); if (!tries) throw new Error('declined') }}>
        <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel>
          <div onFocus={(e) => setBack((e.target as HTMLInputElement).autocomplete === 'cc-csc')} onBlur={() => setBack(false)}><GlassCardInput required value={card} onValueChange={(c, d) => { log('card', d.brand, d.complete); setCard(c) }} className="w-full" /></div>
          <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassFormMessage sent="Paid." /><GlassFormSubmit>Pay</GlassFormSubmit>
      </GlassForm></> : <GlassField name="mail"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput /></GlassField>}
  </div>
}
const GOODS = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }, { id: 'book', title: 'Field notebook', price: 6.8 }]
const COUPONS = [{ id: 'a', offer: '10% off', title: 'First order', code: 'HELLO10' }, { id: 'b', offer: 'Free delivery', title: 'Over $50', code: 'SHIP' }, { id: 'c', offer: '$5 off', title: 'Autumn days', code: 'LEAVES5' }]
/** The bag, its codes in a row one leafs through and in a field; paying is a dialog, and then the receipt; ordered again. */
export function Bag() {
  const [items, setItems] = useState<any[]>(GOODS); const [code, setCode] = useState<string | null>(null); const [typed, setTyped] = useState(''); const [pays, setPays] = useState(false); const [paid, setPaid] = useState<any>(null); const [n, setN] = useState(0); const [gone, setGone] = useState<any[]>([])
  const sum = items.reduce((s, i) => s + i.price * (i.quantity ?? 1), 0), off = code === 'HELLO10' ? [{ id: 'off', label: 'HELLO10', amount: -sum / 10 }] : code ? [{ id: 'off', label: code, amount: -5 }] : []
  return <div className="flex max-w-lg flex-col gap-4">
    <div className="flex gap-2"><GlassLanguageSwitcher languages={['en', 'de', 'ar']} onValueChange={(l) => { document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr' }} />
      <GlassButton onClick={() => setItems(GOODS)}>Fill again</GlassButton><GlassButton disabled={!gone.length} onClick={() => { setItems((a) => [...a, gone[gone.length - 1]]); setGone((g) => g.slice(0, -1)) }}>Undo</GlassButton></div>
    <GlassShoppingCart items={items} onQuantityChange={(id, q) => { log('n', id, q); setItems((a) => a.map((i) => (i.id === id ? { ...i, quantity: q } : i))) }} onRemove={(id) => { log('rm', id); setGone((g) => [...g, items.find((i) => i.id === id)]); setItems((a) => a.filter((i) => i.id !== id)) }} adjustments={off} onCheckout={() => { log('checkout'); setPays(true) }}>
      <form onSubmit={(e) => { e.preventDefault(); const c = typed.trim().toUpperCase(); if (COUPONS.some((x) => x.code === c)) setCode(c) }}><GlassInputGroup variant="soft" className="w-full"><GlassInputGroupInput aria-label="Code" value={typed} onValueChange={setTyped} /><GlassInputGroupButton type="submit">Apply code</GlassInputGroupButton></GlassInputGroup></form>
    </GlassShoppingCart>
    <GlassCarousel aria-label="Codes" slideSize="22rem">{COUPONS.map((c) => <GlassCoupon key={c.id} {...c} applied={code === c.code} onApply={async () => { log('ask', c.code, n); await wait(250); if (c.code === 'SHIP' && sum < 50) return false }} onAppliedChange={(on) => { log('taken', c.code, on); if (on) setCode(c.code) }} />)}</GlassCarousel>
    {code && <GlassButton onClick={() => setCode(null)}>Without a code</GlassButton>}
    <GlassDialog open={pays} onOpenChange={setPays}><GlassDialogContent><GlassDialogTitle>Pay</GlassDialogTitle>
      <GlassForm onSubmit={async () => { await wait(200); if (!n) { setN(1); throw new Error('declined') } setPaid({ items, off }); setPays(false); setItems([]); setCode(null) }}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" /><GlassFieldError /></GlassField><GlassFormMessage sent="Paid." /><GlassFormSubmit>Pay now</GlassFormSubmit></GlassForm><GlassDialogClose>Back to the bag</GlassDialogClose></GlassDialogContent></GlassDialog>
    {paid && <GlassReceipt title="Lumen" details={[{ label: 'Order', value: 'A-1', copy: true }]} items={paid.items} adjustments={paid.off} payments={[{ label: 'Visa', amount: 100 }]} code="https://x.y/1"><button onClick={() => { setItems(paid.items); setPaid(null) }}>Order again</button></GlassReceipt>}
  </div>
}
/** Codes as a pile of cards one throws away. */
export function Pile() {
  const [on, setOn] = useState<string[]>([])
  return <GlassCardStack aria-label="Codes" variant="bare" loop className="w-80">{COUPONS.map((c) => <GlassCoupon key={c.id} {...c} applied={on.includes(c.code)} onApply={() => { log('ask', c.code); setOn((o) => [...o, c.code]) }} />)}</GlassCardStack>
}
