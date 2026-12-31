import { useState } from 'react'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const ROWS = [1, 2, 3].map((n) => ({ label: String(n), seats: [`${n}A`, `${n}B`, null, `${n}C`] }))
const later = (ms: number) => new Promise((r) => setTimeout(r, ms))
const make = (how: 'before' | 'after' | 'only', yours: boolean) => function S() {
  const [taken, setTaken] = useState(['2A']); const [mine, setMine] = useState<string[]>([])
  return <GlassForm onInput={() => { (window as any).inputs = ((window as any).inputs ?? 0) + 1 }} className="max-w-sm" onSubmit={async (v: any) => {
    await later(300); if (v.seat === '1A') { if (how === 'before') setTaken((t) => [...t, '1A']); if (how === 'after') setTimeout(() => setTaken((t) => [...t, '1A']), 400); return { seat: 'Somebody was quicker. Take another.' } }
    if (how === 'before') setTaken((t) => [...t, String(v.seat)])
  }}><GlassField name="seat"><GlassFieldLabel>Seat</GlassFieldLabel><GlassSeatPicker name="seat" rows={ROWS} max={1} taken={taken} {...(yours ? { value: mine, onValueChange: setMine } : {})} /></GlassField><GlassFormMessage sent="The seat is yours" /><GlassFormSubmit>Take it</GlassFormSubmit></GlassForm>
}
export const Before = make('before', false), After = make('after', false), Only = make('only', false), BeforeYours = make('before', true), AfterYours = make('after', true)
