import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
export const Places = () => <Everywhere of={(c, i) => <GlassDurationPicker key={i} aria-label={'t' + i} defaultValue={90 * 60000} className={c} />} />
export const Days = () => <Everywhere of={(c, i) => <GlassDurationPicker key={i} aria-label={'t' + i} units={['days', 'hours', 'minutes']} defaultValue={2 * 86400000 + 90 * 60000} className={c} />} />
export const One = () => <GlassDurationPicker aria-label="Nap" defaultValue={90 * 60000} className="w-full" />
export const Later = () => <LaterTab><GlassDurationPicker aria-label="Nap" defaultValue={90 * 60000} /></LaterTab>
// Parking: pay for so long; the server answers late and says the price; longer than what is allowed is refused by the server
export function Parking() {
  const [ms, setMs] = useState<number | null>(null), [price, setPrice] = useState(''), [log, setLog] = useState<string[]>([]), [long, setLong] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState('')
  return <form className="flex max-w-sm flex-col gap-4 p-4" onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setBusy(true); await new Promise((r) => setTimeout(r, 400)); setBusy(false); const v = Number(f.get('park')); setLog((l) => [...l, String(f.get('park'))]); setErr(v > 3 * 3600000 ? 'Three hours at most today.' : ''); if (v <= 3 * 3600000) setMs(null) }}>
    <GlassField name="park" invalid={!!err}><GlassFieldLabel>Park for</GlassFieldLabel>
      <GlassDurationPicker value={ms} max={(long ? 24 : 4) * 3600000} min={15 * 60000} step={15} required disabled={busy} onValueChange={(v) => { setMs(v); setErr(''); setTimeout(() => setPrice(`${(v / 3600000 * 2).toFixed(2)} €`), 150) }} />
      <GlassFieldHint>{price || 'No price yet'}</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError>{err && <GlassFieldError match>{err}</GlassFieldError>}</GlassField>
    <label><input type="checkbox" checked={long} onChange={(e) => setLong(e.target.checked)} /> Resident</label>
    <GlassButton type="submit">{busy ? 'Paying' : 'Pay'}</GlassButton><output data-log="">{log.join('|')}</output><p data-ms="">{String(ms)}</p></form>
}
