import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const say = (...a: unknown[]) => ((window as any).heard ??= []).push(a.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join(' '))
const ROWS = ['A', 'B', 'C', 'D'].map((l) => ({ label: l, seats: [1, 2, 3, null, 4, 5, 6].map((n) => n && { id: l + n, tier: l === 'A' ? 'front' : 'back' }) }))
export function Boat() {
  const [mine, setMine] = useState<string[]>([]), [sold, setSold] = useState(['B2']), [sent, setSent] = useState('')
  useEffect(() => { (window as any).sell = (id: string) => setSold((s) => [...s, id]) }, [])
  return <form className="mx-auto flex max-w-md flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify(new FormData(e.currentTarget).getAll('seat'))) }}>
    <GlassSeatPicker aria-label="Seats on the boat" name="seat" stage="Bow" max={3} rows={ROWS} taken={sold} tiers={[{ id: 'front', label: 'Front', price: '€30', tone: 'orange' }, { id: 'back', label: 'Back', price: '€18' }]} value={mine} onValueChange={(v) => { say('v', v); setMine(v) }} />
    <p>{mine.length} of 3: {mine.join(', ')}</p><div className="flex gap-2"><GlassButton type="submit">Book</GlassButton><GlassButton type="button" onClick={() => setMine([])}>Clear</GlassButton></div><output>{sent}</output></form>
}
