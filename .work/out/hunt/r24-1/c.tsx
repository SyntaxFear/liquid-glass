import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const w = window as any
const say = (...x: unknown[]) => (w.said ??= []).push(x.join(' '))
export const Alarm = () => {
  const [ms, setMs] = useState<number | null>(45 * 60000)
  const [busy, setBusy] = useState(false)
  const [max, setMax] = useState(4 * 3600000)
  return (
    <div className="flex flex-col gap-3">
      <GlassDialog>
        <GlassDialogTrigger>Edit timer</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Timer</GlassDialogTitle>
          <form onSubmit={async (e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get('len'); setBusy(true); await wait(); setBusy(false); say('sent', v) }}>
            <GlassDurationPicker aria-label="Length" name="len" value={ms} max={max} onValueChange={(v) => { say('v', v); setMs(v) }} disabled={busy} className="w-full" />
            <GlassButton type="submit">Save</GlassButton>
            <GlassButton type="button" onClick={() => setMs(null)}>Clear</GlassButton>
            <GlassButton type="button" onClick={() => setMax(2 * 3600000)}>Max 2 h</GlassButton>
          </form>
        </GlassDialogContent>
      </GlassDialog>
      <p data-ms="">{String(ms)}</p>
      <form onReset={() => say('reset')} onSubmit={(e) => { e.preventDefault(); say('form', JSON.stringify([...new FormData(e.currentTarget)])) }}>
        <GlassField name="rest"><GlassFieldLabel>Rest</GlassFieldLabel><GlassDurationPicker required locale="de" units={['minutes', 'seconds']} step={5} min={30000} max={600000} /><GlassFieldError match="valueMissing">How long?</GlassFieldError></GlassField>
        <button>Send</button><button type="reset">Reset</button>
      </form>
      <GlassDurationPicker aria-label="Read" readOnly defaultValue={90061000} units={['days', 'hours', 'minutes', 'seconds']} />
    </div>
  )
}
const start: GlassShoppingCartItem[] = [{ id: 'a', title: 'Enamel mug with a very long name that wraps', description: 'Sea blue', price: 24, quantity: 2, max: 5 }, { id: 'b', title: 'Lamp', price: 89.5 }, { id: 'c', title: 'Notebook', price: 6.8, quantity: 12 }]
export const Shop = () => {
  const [items, setItems] = useState(start)
  const [off, setOff] = useState(0)
  const sum = items.reduce((s, i) => s + (i.price ?? 0) * (i.quantity ?? 1), 0)
  const cart = (variant: 'bare' | 'panel') => (
    <GlassShoppingCart variant={variant} title={variant === 'bare' ? null : 'Warenkorb'} aria-label="Cart" locale="de" currency="EUR" items={items}
      labels={{ checkout: 'Zur Kasse', total: 'Summe', subtotal: 'Zwischensumme', remove: 'Entfernen', quantity: 'Menge', empty: 'Nichts drin' }}
      countLabel={(n) => `${n} Stück`}
      onQuantityChange={async (id, q) => { say('q', id, q); await wait(); setItems((all) => all.map((i) => (i.id === id ? { ...i, quantity: q } : i))) }}
      onRemove={async (id) => { say('rm', id); await wait(); setItems((all) => all.filter((i) => i.id !== id)); toast('Entfernt', { action: { label: 'Undo', onClick: () => setItems(start) } } as any) }}
      adjustments={off ? [{ label: 'HELLO20', amount: -off * sum }] : []}
      onCheckout={async () => { say('pay'); await wait(600); setItems([]) }}>
      <GlassCoupon offer="20 %" code="HELLO20" onApply={async () => { await wait(); setOff(0.2) }} />
    </GlassShoppingCart>
  )
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <GlassToaster />
      {cart('panel')}
      <div>
        <GlassSheet side="right"><GlassSheetTrigger>Cart</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody>{cart('bare')}</GlassSheetBody></GlassSheetContent></GlassSheet>
        <GlassButton onClick={() => setItems(start)}>Refill</GlassButton>
      </div>
    </div>
  )
}
