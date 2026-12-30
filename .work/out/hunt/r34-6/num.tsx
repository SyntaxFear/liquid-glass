import { useState } from 'react'
import { GlassNumberKeypad, type GlassNumberKeypadProps } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export { default as Basic } from '@/docs/demos/glass-number-keypad-basic'
export { default as Amount } from '@/docs/demos/glass-number-keypad-amount'
export { default as Phone } from '@/docs/demos/glass-number-keypad-phone'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
export const Usage = () => { const [pin, setPin] = useState(''); const unlock = (v: string) => say('unlock', v); return <>
<GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} />
<GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} /></> }
export const Any = () => { const [p, set] = useState<Partial<GlassNumberKeypadProps>>({}); w().setP = set; return <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassNumberKeypad key={JSON.stringify(p)} id="pad" data-x="1" name="n" onValueChange={(v) => say(v)} onComplete={(v) => say('done', v)} {...p} {...((p as any).corner ? { corner: <GlassSoftButton variant="bare" onClick={() => say('corner')}>Exit</GlassSoftButton> } : {})} /><button>Send</button></form> }
export const Fld = () => <form><GlassField name="pin"><GlassFieldLabel>Your PIN</GlassFieldLabel><GlassNumberKeypad required /><GlassFieldError /></GlassField><button>Send</button></form>
// h-96
