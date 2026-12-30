import { useEffect, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { later, pic, seed } from './kit'

type C = { code: string; offer: string; title: string; off: number; expires?: string }
const COUPONS: C[] = [
  { code: 'HELLO20', offer: '20% off', title: 'Your first order', off: 20, expires: '2099-01-31' },
  { code: 'SPRING5', offer: '$5 off', title: 'Spring', off: 5, expires: '2099-03-31' },
  { code: 'OLD', offer: '$9 off', title: 'Autumn', off: 9, expires: '2020-03-31' },
]
const KNOWN: Partial<GlassAddress>[] = [
  { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' },
  { country: 'US', line1: '12 Market Street', city: 'Boston', region: 'MA', postalCode: '02116' },
]
const find = async (q: string): Promise<GlassAddressOption[]> => later(KNOWN.filter((a) => a.line1!.toLowerCase().includes(q.toLowerCase())).map((address, i) => ({ value: `${i}`, label: address.line1!, description: address.city, address })), 300)

export function Checkout() {
  const [coupons, setCoupons] = useState<C[]>(seed.coupons ? COUPONS.slice(0, seed.coupons) : [])
  const [taken, take] = useState<string | null>(seed.taken ?? null)
  const [address, setAddress] = useState<GlassAddress | null>(seed.address ?? null)
  const [month, setMonth] = useState<string | null>(seed.month ?? null)
  const [done, setDone] = useState<boolean>(seed.done ?? false)
  useEffect(() => { if (!seed.coupons) void later(0).then(() => setCoupons(COUPONS)) }, [])
  const total = 80 - (coupons.find((c) => c.code === taken)?.off ?? 0)
  return (
    <main className="min-h-dvh bg-white pb-16 text-neutral-900 dark:bg-[#111214] dark:text-white">
      <header data-hero className="grid h-72 place-items-center bg-cover px-5" style={{ backgroundImage: `url("${pic('#f2c14e', '#e4573d', '#2b7a99')}")` }}>
        <GlassCoupon variant="glass" offer="Free delivery" title="All of this week" description="On every order over $50" className="max-w-md" />
      </header>
      <form className="mx-auto mt-8 grid max-w-4xl gap-8 px-5 md:grid-cols-2" onSubmit={async (e) => { e.preventDefault(); ;(window as any).sent = [...new FormData(e.currentTarget)]; await later(0, 300); setDone(true) }} onReset={() => { setAddress(null); setMonth(null); take(null); setDone(false) }}>
        <GlassPanel className="grid h-fit gap-6 p-5">
          <GlassAddressInput legend="Ship to" name="ship" autoComplete="shipping" required loadOptions={find} value={address} onValueChange={setAddress} />
          <GlassField name="month">
            <GlassFieldLabel>Delivery month</GlassFieldLabel>
            <GlassMonthPicker className="w-full" required today="2026-10-16" min="2026-10" value={month} onValueChange={setMonth} />
            <GlassFieldError match="valueMissing">Choose a month.</GlassFieldError>
          </GlassField>
        </GlassPanel>
        <div className="grid h-fit gap-4">
          {coupons.map((c) => (
            <GlassCoupon key={c.code} offer={c.offer} title={c.title} code={c.code} expires={c.expires} applied={taken === c.code} onApply={async () => { await later(0, 400); if (c.code === 'SPRING5' && !(window as any).ok5) return false; return true }} onAppliedChange={(on) => take(on ? c.code : null)} />
          ))}
          <div className="flex items-center justify-between text-lg font-semibold"><span>Total</span><span data-total>$<GlassCounter value={total} /></span></div>
          <div className="flex flex-wrap items-center gap-3">
            <GlassConfetti active={done}><GlassButton type="submit" size="lg" disabled={done}>{done ? 'Ordered' : 'Place order'}</GlassButton></GlassConfetti>
            <GlassButton type="reset">Start over</GlassButton>
            {taken && <GlassButton type="button" onClick={() => take(null)}>Remove coupon</GlassButton>}
          </div>
          {done && <GlassPanel className="flex items-center justify-between gap-3 p-4"><span>Invoice 1042</span><GlassDownloadButton variant="soft" filename="invoice.txt" onDownload={async ({ progress, signal }) => { for (let i = 0; i <= 10; i++) { signal.throwIfAborted(); progress(i / 10); await later(0, 90) } return new Blob(['x']) }} /></GlassPanel>}
        </div>
      </form>
    </main>
  )
}
