import { useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const w = () => window as any
/** Delivery and bill, the same or not. */
export function Two() {
  const [ship, setShip] = useState<Partial<GlassAddress>>({ country: 'GB' })
  const [same, setSame] = useState(true)
  const [n, setN] = useState(0)
  return <main className="mx-auto max-w-xl"><GlassForm onSubmit={async (sent: Record<string, string>) => { await wait(300); w().sent = sent; setN((x) => x + 1); if (sent['bill.city'] === 'Atlantis') return { 'bill.city': 'No letter gets there.' } }}>
    <GlassAddressInput legend="Deliver to" name="ship" autoComplete="shipping" required value={ship} onValueChange={setShip} />
    <Switch checked={same} onChange={setSame} label="The bill goes there too" />
    {!same && <GlassAddressInput legend="Bill to" name="bill" autoComplete="billing" required defaultValue={ship} />}
    <div className="flex gap-3"><GlassButton type="reset">Reset</GlassButton><GlassFormMessage sent="Saved." /><GlassFormSubmit successLabel="Saved">Save</GlassFormSubmit></div><p id="n">{n}</p>
  </GlassForm></main>
}
/** Kept on the server: each change is stored 150 ms later. */
export function Read() { const [on, set] = useState(true); return <main className="mx-auto max-w-xl"><GlassAddressInput legend="Kept" readOnly={on} defaultValue={{ country: 'JP', line1: 'Marunouchi 1-9', city: 'Chiyoda', region: 'Tokyo', postalCode: '100-0005' }} /><GlassButton onClick={() => set(!on)}>Change</GlassButton></main> }
