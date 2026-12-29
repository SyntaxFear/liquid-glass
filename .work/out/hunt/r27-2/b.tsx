import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
const M = 60000
const s = <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const ICONS = ['one', 'two', 'three'].map((name) => ({ name, icon: s }))
export function Icon() {
  const [v, setV] = useState<string | null>(null)
  const [ok, setOk] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); setOk(String(new FormData(e.currentTarget).get('icon'))) }}><GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} value={v} onValueChange={setV} required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField><button>send</button><output>{ok}</output></form>
}
export function Wall() { return <div className="flex flex-wrap items-center gap-4"><GlassFlipClock seconds size="sm" label="Now" /><GlassAnalogClock /><span>text beside</span><GlassFlipClock size="lg" locale="ka" /><GlassFlipClock size="sm" locale="ar-EG" timeZone="Africa/Cairo" /></div> }
export function Dur() {
  const [log, setLog] = useState<string[]>([])
  const add = (n: string) => (v: number) => setLog((l) => [...l, `${n}${v / 1000}`])
  const [val, setVal] = useState<number | null>(45 * M)
  const [sent, setSent] = useState('')
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
      <GlassDurationPicker data-a aria-label="Cook" value={val} step={5} onValueChange={(v) => { setVal(v); add('a')(v) }} />
      <GlassDurationPicker data-b aria-label="Rest" name="rest" units={['minutes', 'seconds']} min={30000} max={10 * M} defaultValue={90000} onValueChange={add('b')} />
      <GlassField name="len"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker data-c min={30 * M} max={180 * M} step={15} required onValueChange={add('c')} /><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField>
      <button type="button" data-zero onClick={() => setVal(150 * M)}>set</button><button type="button" data-null onClick={() => setVal(null)}>null</button><button data-send>send</button><button type="reset" data-reset>reset</button>
      <output data-sent>{sent}</output><output data-log>{log.join()}</output>
    </form>
  )
}
export function Four() { return <GlassPanel className="p-4"><GlassDurationPicker aria-label="All" units={['days', 'hours', 'minutes', 'seconds']} defaultValue={93784000} className="w-full" /></GlassPanel> }
export function Side() { return <div className="flex flex-col gap-4"><GlassTicket title="T" number="1" code="abc" details={[{ label: 'Day', value: '3 May' }]} /><GlassCoupon code="ABC" title="Ten off" /><GlassResultPage kind="pending" title="Very long title that says what it came to in a good number of words" size="md">x</GlassResultPage><GlassButton>x</GlassButton></div> }
