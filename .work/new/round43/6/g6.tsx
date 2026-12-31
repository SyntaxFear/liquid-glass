import { useRef, useState } from 'react'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(a)
const Dot = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
export function Call() {
  const [p, set] = useState<any>({ startedAt: Date.now() - 65000 }), [m, setM] = useState(false), [l, setL] = useState<any>(0.5); const a = useRef<HTMLButtonElement>(null), b = useRef<HTMLButtonElement>(null)
  W.set = set; W.A = a; W.B = b; W.level = setL
  return <div className="p-10"><GlassCallControls id="c" data-x="1" title="T" {...p}>
    <GlassCallControl ref={a as any} id="mic" kind="microphone" pressed={m} onPressedChange={(v, d) => { log('mic', v, typeof d); setM(v) }} level={l} shortcut="mod+d" />
    <GlassCallControl id="cam" kind="camera" defaultPressed onPressedChange={(v) => log('cam', v)} />
    <GlassCallControl id="own" label="Record" icon={<Dot />} pressedIcon={<b>x</b>} tone="orange" className="mine" />
    <GlassCallControl id="scr" kind="screen" tone="neutral" label="Teilen" onClick={() => log('click')} />
    <GlassCallControl id="off" kind="hand" disabled onPressedChange={(v) => log('hand', v)} />
    <GlassCallControl id="cap" kind="captions" /><GlassCallControl id="spk" kind="speaker" />
    <GlassCallAction ref={b as any} id="leave" onAction={() => { log('leave'); return new Promise((ok, no) => { W.ok = ok; W.no = no }) }} onActionError={(e) => log('err', String(e))} />
    <GlassCallAction id="ans" kind="answer" label="Annehmen" onAction={() => { log('ans'); throw new Error('sync') }} onActionError={(e) => log('err', String(e))} />
    <GlassCallAction id="dec" kind="decline" disabled onAction={() => log('dec')} />
  </GlassCallControls></div>
}
export const Calls = () => <div className="grid gap-10 bg-[linear-gradient(120deg,#0f766e,#f59e0b)] p-4">{(['md', 'lg', 'xl'] as const).map((s, i) => <GlassCallControls key={s} size={s} showLabels={i !== 1} startedAt={i === 1 ? Date.now() - 3725000 : null} status={i === 2 ? 'Calling…' : undefined}><GlassCallControl kind="microphone" level={0.9} /><GlassCallControl kind="camera" defaultPressed /><GlassCallControl kind="screen" defaultPressed /><GlassCallControl kind="hand" tone="orange" defaultPressed /><GlassCallAction /><GlassCallAction kind="answer" /></GlassCallControls>)}</div>
export function Pad() {
  const [p, set] = useState<any>({}); const r = useRef<HTMLDivElement>(null); W.set = set; W.R = r
  return <form id="fo" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))) }} className="p-6"><GlassNumberKeypad key={p.key} ref={r} id="k" data-x="1" name="n" onValueChange={(v) => log('v', v)} onComplete={(v) => log('done', v)} {...p} /><button>send</button><button type="reset">reset</button></form>
}
export function Pin() { const [pin, setPin] = useState(''); const unlock = (v: string) => log('unlock', v); return <div className="grid justify-items-start gap-6 p-6"><GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} /><GlassNumberKeypad id="k" value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} /></div> }
export const Keypads = () => <div className="flex flex-wrap gap-6 bg-rose-200 p-4 dark:bg-rose-950"><GlassNumberKeypad size="sm" type="decimal" locale="de" /><GlassNumberKeypad size="lg" letters type="phone" /><GlassNumberKeypad corner={<GlassSoftButton variant="bare">Forgot</GlassSoftButton>} defaultValue="123" maxLength={3} /><GlassNumberKeypad letters disabled className="h-96 w-60" /><GlassNumberKeypad type="decimal" places={0} locale="ar-EG" className="w-full" /></div>
