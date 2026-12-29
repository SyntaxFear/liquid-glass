import { useState } from 'react'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
/** A call is planned: another day, another zone, the times of everybody; a room code of one of two shapes that the page keeps. */
export const Call = () => {
  const [day, setDay] = useState('2026-01-15'), [zone, setZone] = useState<string | null>('America/New_York'), [more, setMore] = useState<string[]>(['Europe/London']), [code, setCode] = useState(''), [kind, setKind] = useState<'a' | 'b'>('a')
  const zones = useTimeZoneOptions({ date: day, chosen: more })
  return <GlassPanel className="mx-auto grid max-w-md gap-5 p-5">
    <GlassTabs aria-label="Day" value={day} onValueChange={setDay} options={[{ value: '2026-01-15', label: 'Winter' }, { value: '2026-07-15', label: 'Summer' }]} />
    <GlassField><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker date={day} value={zone} onValueChange={setZone} suggested={['local', 'Asia/Tbilisi']} className="w-full" /></GlassField>
    <GlassField><GlassFieldLabel>Others</GlassFieldLabel><GlassMultiSelect {...zones} value={more} onValueChange={setMore} className="w-full" /></GlassField>
    <ul data-times="">{[zone, ...more].filter(Boolean).map((z) => <li key={z}>{z}: {new Date(`${day}T15:00:00Z`).toLocaleTimeString('en-GB', { timeZone: z!, timeStyle: 'short' })}</li>)}</ul>
    <GlassTabs aria-label="Code" value={kind} onValueChange={setKind} options={[{ value: 'a', label: 'Room' }, { value: 'b', label: 'Phone' }]} />
    <GlassField><GlassFieldLabel>Code</GlassFieldLabel><GlassMaskedInput mask={kind === 'a' ? ['###-###', '###-###-###'] : '(##) ## ##'} value={code} onValueChange={(v) => setCode(v)} className="w-full" /></GlassField><output>{code}</output>
  </GlassPanel>
}
