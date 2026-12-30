import { useState } from 'react'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const rows = [{ label: 'A', seats: ['A1', 'A2', null, 'A3'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3'] }]
export const Seat = () => <GlassField><GlassFieldLabel>Your seats</GlassFieldLabel><GlassSeatPicker rows={rows} /></GlassField>
export function Stack() {
  const [all, setAll] = useState(['d', 'a', 'b', 'c'])
  const [late, setLate] = useState(false)
  const out = (id: string) => (late ? setTimeout(() => setAll((n) => n.filter((x) => x !== id)), 600) : setAll((n) => n.filter((x) => x !== id)))
  return <div className="max-w-80"><GlassCardStack aria-label="Requests">{all.map((id) => <article key={id}><h3>{id}</h3><GlassSoftButton onClick={() => out(id)}>Answer {id}</GlassSoftButton></article>)}</GlassCardStack><button onClick={() => setLate(true)}>late</button><button onClick={() => setAll((n) => ['z', ...n])}>come</button></div>
}
