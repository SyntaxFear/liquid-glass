import { useState } from 'react'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
export { default as Basic } from '@/docs/demos/glass-month-picker-basic'
export { default as Range } from '@/docs/demos/glass-month-picker-range'
const T = '2026-10-16', w = globalThis as any
export function Main() {
  const [ro, setRo] = useState<string | null>('2026-10')
  return <form id="f" className="grid grid-cols-2 gap-6 pb-96" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') }}>
    <GlassField name="month"><GlassFieldLabel>Billing month</GlassFieldLabel><GlassMonthPicker id="mp" title="tt" data-k="1" ref={(e) => { if (e) w.r = e }} required min="2025-03" max="2027-02" today={T} onValueChange={(v) => { (w.got ??= []).push(v) }} onOpenChange={(o) => { (w.opens ??= []).push(o) }} /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
    <GlassMonthPicker aria-label="Start" name="start" size="sm" defaultValue="2026-09" today={T} placeholder="None yet" />
    <GlassMonthPicker aria-label="Big" name="big" size="lg" className="w-full" value={ro} onValueChange={setRo} today={T} locale="de" clearLabel="Weg" currentLabel="Jetzt" previousLabel="Zurück" nextLabel="Vor" chooseLabel="Monat" />
    <GlassMonthPicker aria-label="Read" name="read" readOnly defaultValue="2026-01" today={T} />
    <GlassMonthPicker aria-label="Off" name="off" disabled defaultValue="2026-02" today={T} />
    <GlassMonthPicker name="bare" today={T} />
    <GlassField name="late"><GlassFieldLabel>Late</GlassFieldLabel><GlassMonthPicker defaultValue="2027-05" max="2027-02" today={T} /><GlassFieldError match="rangeOverflow">Too late.</GlassFieldError></GlassField>
    <button>go</button><button type="reset">reset</button>
  </form>
}
export const Open = () => <GlassMonthPicker aria-label="O" defaultOpen today={T} defaultValue="2026-03" />
