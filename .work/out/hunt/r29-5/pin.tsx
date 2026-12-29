import { useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch as GlassSwitch } from '@/components/liquid-glass/controls/Switch'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = window as any; w.log = []
// A sign-in: a form with the pad, that is sent as the last digit is there.
const Sign = ({ pad }: { pad: (send: () => void) => ReactNode }) => { const f = useRef<HTMLFormElement>(null); return <main className="p-4"><form ref={f} onSubmit={(e) => { e.preventDefault(); w.log.push(Object.fromEntries(new FormData(e.currentTarget))) }}>{pad(() => f.current?.requestSubmit())}<button>Send</button></form></main> }
export const Plain = () => <Sign pad={(send) => <GlassNumberKeypad name="pin" maxLength={4} required onComplete={send} />} />
export const Kept = () => { const [v, set] = useState(''); return <Sign pad={(send) => <GlassNumberKeypad name="pin" maxLength={4} value={v} onValueChange={set} onComplete={send} />} /> }
export const Phone = () => <Sign pad={(send) => <GlassNumberKeypad name="pin" type="phone" maxLength={4} onComplete={send} />} />
export const Refuses = () => <Sign pad={() => <GlassNumberKeypad name="pin" value="12" onValueChange={() => {}} maxLength={4} />} />
export const InForm = () => { const f = useRef<HTMLFormElement>(null); return <main className="p-4"><GlassForm ref={f} onSubmit={async (v: any) => { w.log.push(v); if (v.pin !== '2580') return { pin: 'Not that one.' } }}><GlassField name="pin"><GlassFieldLabel>PIN</GlassFieldLabel><GlassNumberKeypad maxLength={4} required onComplete={() => f.current?.requestSubmit()} /><GlassFieldError /></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main> }
export const Others = () => <><Sign pad={(send) => <GlassOtpInput name="otp" length={4} onComplete={send} />} /><Sign pad={(send) => <GlassSelect aria-label="Sel" name="sel" defaultValue="a" onValueChange={send} options={[{ value: 'a', label: 'Aa' }, { value: 'b', label: 'Bb' }]} />} /><Sign pad={(send) => <GlassSwitch aria-label="Sw" name="sw" onCheckedChange={send} />} /><Sign pad={(send) => <GlassDatePicker aria-label="Dat" name="dat" defaultValue="2026-10-03" onValueChange={send} />} /><Sign pad={(send) => <GlassMonthPicker aria-label="Mon" name="mon" defaultValue="2026-10" onValueChange={send} />} /><Sign pad={(send) => <GlassInput aria-label="Inp" name="inp" defaultValue="a" onValueChange={send as any} />} /><Sign pad={(send) => <GlassCodeEditor aria-label="Cod" name="cod" defaultValue="a" onValueChange={send} />} /></>
