import { useState } from 'react'
import { GlassWheelPicker, GlassWheel } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = window as any
export const Held = () => { const [v, set] = useState<any>(3), [o, opts] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]), [d, dis] = useState(false); Object.assign(w, { set, opts, dis, v })
  return <div className="p-6"><GlassWheelPicker aria-label="n" unit="kg" options={o} disabled={d} value={v} onValueChange={(x) => { (w.told ??= []).push(x); set(x) }} /></div> }
export const Pop = () => { const [v, set] = useState<string | null>('FR'), [l, loc] = useState<string>(), [c, cs] = useState<string[]>(); Object.assign(w, { loc, cs, v })
  return <div className="relative min-h-[600px] p-6"><div className="absolute top-20 left-10 h-60 w-56 rounded-full bg-orange-400" /><GlassCountryPicker suggested={['GE', 'TR']} aria-label="C" value={v} onValueChange={set} locale={l} countries={c} /></div> }
export const DlgO = () => { const [o, set] = useState(false); w.show = set; return <div className="p-6"><GlassButton>Hi</GlassButton><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Pick</GlassDialogTitle><div className="flex justify-center"><GlassWheelPicker aria-label="x"><GlassWheel aria-label="h" unit="hours" options={[1, 2, 3, 4, 5]} defaultValue={3} /><GlassWheel aria-label="m" unit="min" loop options={[0, 15, 30, 45]} defaultValue={30} /></GlassWheelPicker></div><GlassCountryPicker aria-label="C" defaultValue="GE" className="w-full" /><GlassNumberKeypad size="sm" defaultValue="1" className="mx-auto" /></GlassDialogContent></GlassDialog></div> }
