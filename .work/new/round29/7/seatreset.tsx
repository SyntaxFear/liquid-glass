import { useState } from 'react'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const rows = ['A', 'B'].map((r) => ({ label: r, seats: [`${r}1`, `${r}2`, `${r}3`] })), G = ['linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)', 'linear-gradient(90deg, #00c3d0 0%, #0088ff 100%)']
const Form = ({ both }: { both: boolean }) => {
  const [seats, set] = useState(['A1']), [grad, setGrad] = useState(G[0]), [own, setOwn] = useState<string[]>([])
  return <GlassForm onSubmit={() => {}}><GlassField name="seats"><GlassFieldLabel>Seats, {seats.length * 12} euros</GlassFieldLabel><GlassSeatPicker rows={rows} value={seats} {...(both ? { defaultValue: ['A1'] } : {})} onValueChange={set} /></GlassField>
    {both && <GlassField name="grad"><GlassFieldLabel>Cover</GlassFieldLabel><GlassGradientPicker value={grad} defaultValue={G[0]} onValueChange={setGrad} /></GlassField>}
    <GlassSeatPicker aria-label="own" rows={rows.map((r) => ({ ...r, seats: r.seats.map((s) => 'x' + s) }))} defaultValue={['xA1']} onValueChange={setOwn} />
    <button type="button" id="g" onClick={() => setGrad(G[1])}>grad</button><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit><output>{JSON.stringify({ seats, grad: grad === G[0] ? 'first' : 'other', own })}</output></GlassForm>
}
export const Both = () => <main className="max-w-md p-6"><Form both /></main>
export const Alone = () => <main className="max-w-md p-6"><Form both={false} /></main>
