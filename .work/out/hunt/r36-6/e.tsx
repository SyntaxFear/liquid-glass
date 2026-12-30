import { useState } from 'react'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import * as C from '@/components/liquid-glass/glass-confetti'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSheet, GlassSheetContent } from '@/components/liquid-glass/glass-sheet'
// text-3xl text-right scale-90 rotate-2 blur-0 backdrop-blur-sm
const w = window as any
const log = (n: string) => (...v: any[]) => void (w['_' + n] = [...(w['_' + n] ?? []), v.length > 1 ? v : v[0]])
const M = 60000
export const Conf = () => { const [on, show] = useState(true); w.show = show; w.toss = (C as any).throwConfetti; return <main className="grid justify-items-start gap-4 p-20 scale-90">{on && <button id="b" onClick={(e) => void C.throwConfetti(e.currentTarget, { count: 20 }).then(() => log('end')(1))}>go</button>}</main> }
export const Country = () => { const [v, set] = useState<string | null>('DE'); const [on, show] = useState(true); const [cs, only] = useState<string[] | undefined>(['DE', 'FR', 'JP', 'GE']); const [loc, lang] = useState('en'); Object.assign(w, { set, show, only, lang })
  return <main className="p-6 scale-95"><form id="f" className="grid max-w-80 gap-4">{on && <GlassCountryPicker aria-label="A" name="a" countries={cs} locale={loc} value={v} onValueChange={(x) => { log('a')(x); set(x) }} />}{on && <GlassCountryPicker aria-label="B" name="b" suggested={['JP', 'GE']} locale={loc} defaultValue="JP" onValueChange={log('b')} />}<button type="reset">reset</button></form></main> }
export const Dur = () => { const [v, set] = useState<number | null>(90 * M); const [on, show] = useState(true); const [loc, lang] = useState('en'); const [max, setMax] = useState(300 * M); const [l, list] = useState([1, 2, 3]); Object.assign(w, { set, show, lang, setMax, list, v })
  return <main className="p-6 text-3xl"><form id="f" className="grid grid-cols-2 gap-6">{on && <GlassDurationPicker intro={false} aria-label="A" name="a" locale={loc} max={max} value={v} onValueChange={(x) => { log('a')(x); set(x) }} />}{on && <GlassDurationPicker intro={false} aria-label="B" name="b" locale={loc} units={['minutes', 'seconds']} defaultValue={65000} onValueChange={log('b')} />}<button type="reset">reset</button>{l.map((n) => <GlassDurationPicker intro={false} key={n} aria-label={'row' + n} name={'r' + n} defaultValue={n * 60 * M} />)}</form></main> }
export const DurTurned = () => <div className="origin-top-left rotate-2 scale-90"><Dur /></div>
