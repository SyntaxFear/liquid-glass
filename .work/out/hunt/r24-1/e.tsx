import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const w = window as any
const say = (...x: unknown[]) => (w.said ??= []).push(x.join(' '))
export const Report = () => {
  const [m, setM] = useState<string | null>('2026-03')
  const [busy, setBusy] = useState(false)
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassToaster />
      <GlassCard className="p-5">
        <form onSubmit={(e) => { e.preventDefault(); say('form', JSON.stringify([...new FormData(e.currentTarget)])) }} onChange={() => say('change')}>
          <GlassField name="month"><GlassFieldLabel>Rechnung</GlassFieldLabel>
            <GlassMonthPicker className="w-full" locale="de" value={m} disabled={busy} today="2026-12-29" min="2025-11" max="2027-02" clearLabel="Leeren" currentLabel="Dieser Monat"
              onOpenChange={(o) => say('open', o)} onValueChange={async (v) => { say('v', v); await wait(); setM(v); toast('Gespeichert') }} /></GlassField>
          <GlassMonthPicker aria-label="Card" name="card" required placeholder="MM / YY" today="2026-12-29" min="2026-12" defaultValue="2028-05" />
          <GlassMonthPicker aria-label="RO" readOnly defaultValue="2028-05" />
          <button>Send</button><button type="reset">Reset</button>
        </form>
      </GlassCard>
      <GlassCard className="p-5"><p data-m="">{String(m)}</p><GlassButton onClick={async () => { setBusy(true); await wait(600); setBusy(false) }}>Busy</GlassButton></GlassCard>
    </div>
  )
}
export const Offers = () => {
  const [mine, setMine] = useState<string[]>([])
  const [n, setN] = useState(0)
  return (
    <div className="flex flex-col gap-4">
      <GlassToaster />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <GlassCoupon offer="20 %" title="Erste Bestellung" description="Auf alles außer Gutscheinkarten und Bücher mit Preisbindung" code="HELLO20" expires="2099-01-31" locale="de" onApply={async () => { say('apply'); await wait(); setMine(['HELLO20']) }} />
        <GlassCoupon offer="Fails" code="BAD" onApply={async () => { say('try', n); await wait(); setN(n + 1); if (n < 1) throw new Error('no') }} />
        <GlassCoupon offer="Yes / no" code="WAHR" onApply={async () => { await wait(); return false }} />
        <GlassCoupon offer="A very long offer of up to seventy per cent off everything" code="A-VERY-LONG-CODE-WITH-MANY-LETTERS-2026" expires="2020-01-01" onApply={wait} />
        <GlassCoupon offer="Now" code="SYNC" onApply={() => { toast('Applied') }} />
      </div>
      <p>{mine.join()}</p>
    </div>
  )
}
