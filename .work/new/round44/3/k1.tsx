import { memo, useEffect, useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
const w = () => window as any
const Burn = memo(function Burn({ v }: { v: unknown }) { const end = performance.now() + 4; while (performance.now() < end); return <i hidden>{String(v)}</i> })
/** Something on the page that counts: a clock of a held order, prices. */
const useTick = (ms: number) => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t) }, [ms]); return n }
const Mine = ({ ms, late }: { ms: number; late?: boolean }) => {
  const n = useTick(ms), [card, setCard] = useState({ number: '', expiry: '', cvc: '' }), [phone, setPhone] = useState('')
  const put = (f: () => void) => (late ? requestAnimationFrame(f) : f())
  useEffect(() => void (w().is = [card.number + card.expiry + card.cvc, phone]))
  return <div className="flex flex-col gap-4"><p>Held for {n}</p><Burn v={n} /><GlassCardInput value={card} onValueChange={(c) => put(() => setCard(c))} /><GlassMaskedInput aria-label="Phone" mask="(###) ###-####" value={phone} onValueChange={(v) => put(() => setPhone(v))} /></div>
}
const Own = ({ ms }: { ms: number }) => { const n = useTick(ms); return <div className="flex flex-col gap-4"><p>Held for {n}</p><Burn v={n} /><GlassCardInput /><GlassMaskedInput aria-label="Phone" mask="(###) ###-####" /></div> }
export const Second = () => <Mine ms={1000} />
export const Tenth = () => <Mine ms={100} />
export const TenthOwn = () => <Own ms={100} />
export const TenthLate = () => <Mine ms={100} late />
export const SecondLate = () => <Mine ms={1000} late />
