import { useRef, useState } from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassSurfaceProvider } from '@/components/liquid-glass/glass-surface'
import T1 from '@/docs/demos/glass-time-zone-picker-basic'
import T2 from '@/docs/demos/glass-time-zone-picker-meeting'
import T3 from '@/docs/demos/glass-time-zone-picker-several'
import C1 from '@/docs/demos/glass-card-input-basic'
import C2 from '@/docs/demos/glass-card-input-form'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v])
export const TzPage = () => <div className="flex flex-col items-center gap-8"><T1 /><T2 /><T3 /></div>
export const CardPage = () => <div className="flex flex-col items-center gap-8"><C1 /><C2 /></div>
export const Tz = () => {
  const [o, set] = useState<any>({}); w.set = set
  const ref = useRef<HTMLInputElement>(null); w.ref = ref
  return <form id="f" onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
    <GlassTimeZonePicker ref={ref} aria-label="Zone" name="zone" inputClassName="italic" autoComplete="off" onBlur={log('oBlur')} onValueChange={log('said')} announcement={(c) => { log('ann')(c); return `${JSON.stringify(c)}` }} {...o} />
    <button>Send</button><button type="reset">Reset</button></form>
}
export const TzOut = () => <div><form id="far" onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><button>Send</button></form>
  <GlassTimeZonePicker aria-label="Zone" name="zone" form="far" required defaultValue="local" />
  <GlassTimeZonePicker aria-label="Two" name="two" form="far" required shake={false} /></div>
export const TzVar = () => <div className="flex flex-col gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <GlassTimeZonePicker key={s} size={s} aria-label={s} defaultValue="America/Argentina/Buenos_Aires" surface="liquid" />)}
  <GlassTimeZonePicker aria-label="frost" surface="frosted" defaultValue={null} start={<b>Z</b>} clearable={false} placeholder="Where?" className="w-80 rounded-xl" />
  <GlassTimeZonePicker aria-label="ro" readOnly defaultValue="Asia/Tokyo" /><GlassTimeZonePicker aria-label="off" disabled defaultValue="Asia/Tokyo" />
  <GlassTimeZonePicker aria-label="noicon" start={null} defaultValue="Asia/Tokyo" /></div>
export const TzCombo = () => <GlassCombobox aria-label="C" {...useTimeZoneOptions({ zones: ['Asia/Tokyo', 'Europe/Kiev'], suggested: ['Asia/Tokyo'], suggestedLabel: 'Ours', allLabel: 'Rest', date: '2026-07-01', locale: 'fr', chosen: ['Europe/Kiev'] })} defaultValue="Europe/Kiev" onValueChange={log('said')} />
export const Card = () => {
  const [o, set] = useState<any>({}); w.set = set
  const ref = useRef<HTMLInputElement>(null); w.ref = ref
  return <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
    <GlassCardInput ref={ref} onValueChange={log('said')} onFocus={log('oFocus')} onBlur={log('oBlur')} {...o} /><button>Send</button><button type="reset">Reset</button></form>
}
export const CardUse = () => {
  const [card, setCard] = useState<GlassCardValue | null>(null)
  return <form onSubmit={(e) => e.preventDefault()}><GlassField>
  <GlassFieldLabel>Card</GlassFieldLabel>
  <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setCard(complete ? card : null)} />
  <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
  <GlassFieldError match="customError" />
</GlassField><output>{JSON.stringify(card)}</output><button>Pay</button></form>
}
export const CardVar = () => <div className="flex flex-col gap-3">
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassCardInput key={s} size={s} defaultValue={{ number: '378282246310005', expiry: '01/30', cvc: '1234' }} surface="liquid" material="tinted" />)}
  <GlassCardInput surface="frosted" marks={{ visa: <b data-mark="">VISA!</b> }} defaultValue={{ number: '4242' }} className="w-80 rounded-3xl" />
  <GlassCardInput readOnly defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} /><GlassCardInput disabled defaultValue={{ number: '4242424242424242' }} />
  <GlassSurfaceProvider surface="liquid"><GlassCardInput labels={{ number: 'Kartennummer', expiry: 'Gültig bis', cvc: 'Prüfziffer', numberHint: 'Nummer', expiryHint: 'MM/JJ', cvcHint: 'CVC' }} /></GlassSurfaceProvider></div>
