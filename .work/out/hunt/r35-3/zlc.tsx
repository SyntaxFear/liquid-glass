import { useState } from 'react'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
export const Zone = () => <div className="h-[600px] p-4"><form id="else" onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget)]) }}><button>Save</button><button type="reset">Reset</button></form>
  <GlassField name="zone" className="w-72"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker form="else" defaultValue="local" clearLabel="Clear zone" className="w-full" onValueChange={say} empty={<>None. <a href="#ask" onClick={() => say('ask')}>Ask us</a></>} /></GlassField>
  <GlassField name="two" className="mt-3 w-72"><GlassFieldLabel>Second</GlassFieldLabel><GlassTimeZonePicker defaultValue="Asia/Tokyo" start={<b>TZ</b>} onValueChange={say} /></GlassField>
  <GlassTimeZonePicker aria-label="none" start={null} placeholder="No icon" /></div>
export const Card = () => <div className="p-4"><form onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget)]) }}>
  <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput name="card" defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} onValueChange={(v) => say(v)} className="w-full max-w-lg" /></GlassField><button>Pay</button></form></div>
const lines = Array.from({ length: 14 }, (_, i) => ({ time: i * 2, text: i === 4 ? '' : 'Line number ' + i, translation: i % 2 ? 'Zeile ' + i : undefined }))
export const Lyr = () => { const [t, s] = useState(5); return <div className="p-4"><GlassLyrics lines={lines} value={t} onValueChange={(x) => { say(x); s(x) }} className="h-72 w-80" /></div> }
export const LyrFlex = () => { const [t] = useState(5); return <div className="flex h-96 w-80 flex-col gap-2 p-2"><h3>Song</h3><GlassLyrics lines={lines} value={t} onValueChange={() => {}} className="flex-1" /><GlassSoftButton>Play</GlassSoftButton></div> }
export const LyrMin = () => <div className="flex h-96 w-80 flex-col gap-2 p-2"><h3>Song</h3><GlassLyrics lines={lines} value={5} onValueChange={() => {}} className="min-h-0 flex-1" /><GlassSoftButton>Play</GlassSoftButton></div>
export const LyrShow = () => { const [on, set] = useState(false); const [t, s] = useState(0); return <div className="p-4"><button onClick={() => set(!on)}>show</button><button onClick={() => s(20)}>later</button><div className={on ? '' : 'hidden'}><GlassLyrics lines={lines} value={t} onValueChange={() => {}} className="h-60" /></div></div> }
