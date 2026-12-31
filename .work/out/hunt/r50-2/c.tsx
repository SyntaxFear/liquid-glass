import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Switch as GlassSwitch } from '@/components/liquid-glass/controls/Switch'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
const W = () => window as any
const log = (k: string, v: any) => void ((W().log ??= {})[k] ??= []).push(v)
const send = (e: any) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].join('&')) }

export const Org2 = () => <GlassOrgChart aria-label="The house" onValueChange={(v) => log('v', v)} items={[{ value: 'ana', label: 'Ana', children: [{ value: 'mateo', label: 'Mateo' }, { value: 'lena', label: 'Lena' }] }]} />
export function Book() {
  const [slot, setSlot] = useState<string | null>(null)
  return <><GlassBookingSlots aria-label="Visit" today="2026-10-10" slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }, '2026-10-20T18:15', '2026-10-16T13:00']} value={slot} onValueChange={(v) => { log('v', v); setSlot(v) }} /><output id="s">{slot}</output></>
}
export function BookForm() {
  const [slots, set] = useState<any[]>(['2026-10-16T09:00', { value: '2026-10-16T17:00', label: 'Late, 2 left' }])
  const [loading, load] = useState(false)
  return (
    <form onSubmit={send} className="flex flex-col items-start gap-3">
      <GlassField name="when"><GlassFieldLabel>When</GlassFieldLabel>
        <GlassBookingSlots slots={slots} required loading={loading} hourCycle={12} weekStartsOn={0} min="2026-10-01" max="2026-12-31" today="2026-10-10" className="w-full"
          onMonthChange={(m) => { log('m', m); if (m === '2026-11' && !slots.some((s) => typeof s === 'string' && s.startsWith(m))) { load(true); setTimeout(() => { set((s) => [...s, '2026-11-03T12:00', '2026-11-04T08:00']); load(false) }, 900) } }} onValueChange={(v) => log('v', v)}>
          Tbilisi time
        </GlassBookingSlots><GlassFieldError /></GlassField>
      <div className="flex gap-2"><GlassButton type="submit">Book</GlassButton><GlassButton type="reset">Reset</GlassButton><GlassButton onClick={() => set((s) => s.filter((x) => typeof x !== 'string' || !x.startsWith('2026-11-03')))}>Taken</GlassButton></div>
      <GlassBookingSlots aria-label="Empty" slots={[]} empty="Fully booked" variant="plain" />
    </form>
  )
}
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d={d} /></svg>
const ICONS = [
  { name: 'sun', icon: <I d="M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16" />, group: 'Weather', keywords: ['day', 'bright'] },
  { name: 'cloud-rain', icon: <I d="M4 14h16M8 18v3" />, group: 'Weather' },
  { name: 'CloudSnowIcon', icon: <I d="M4 10h16" />, group: 'Weather' },
  ...Array.from({ length: 60 }, (_, i) => ({ name: `tool-${i}`, icon: <I d={`M4 4h${i % 16}v${i % 13}`} />, group: 'Tools', label: i === 7 ? 'Hammer' : undefined })),
]
export function Icons() {
  const [icon, setIcon] = useState<string | null>('sun')
  return <div className="flex gap-6 p-4"><GlassIconPicker aria-label="Icon of the folder" icons={ICONS} value={icon} onValueChange={(v) => { log('v', v); setIcon(v) }} /><output id="i">{String(icon)}</output></div>
}
export function IconsSet() {
  return (
    <form onSubmit={send} className="flex flex-col items-start gap-3 p-4">
      <GlassField name="ic"><GlassFieldLabel>Badge</GlassFieldLabel><GlassIconPicker icons={ICONS} required suggested={['tool-3', 'sun']} closeOnSelect={false} size="lg" tempo="quick" onValueChange={(v) => log('q', v)} onOpenChange={(o) => log('o', o)} /><GlassFieldError /></GlassField>
      <GlassIconPicker asChild icons={ICONS} name="as" defaultValue="sun" id="own" onValueChange={(v) => log('as', v)}><GlassButton>Change icon</GlassButton></GlassIconPicker>
      <GlassButton type="submit">Send</GlassButton>
      <GlassIconPanel aria-label="Panel" icons={ICONS.slice(0, 3).map(({ group: _, ...x }) => x)} name="pn" defaultValue="sun" onValueChange={(v) => log('pn', v)} />
    </form>
  )
}
const marks = [
  { of: 'Quiet', lisbon: 8.4, porto: 6.9 }, { of: 'Kitchen', lisbon: 7.1, porto: 8.8 }, { of: 'Beds', lisbon: 9.2, porto: 7.5 }, { of: 'Garden', lisbon: 6.3, porto: null },
]
export function Radar() {
  const [a, set] = useState<number | null>(null)
  return <div className="flex flex-col gap-4"><GlassRadarChart aria-label="What guests say, out of ten" data={marks} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} max={10} active={a} onActiveChange={(i) => { log('a', i); set(i) }} />
    <GlassRadarChart aria-label="Temp" data={Array.from({ length: 12 }, (_, i) => ({ m: `Month number ${i + 1}`, t: i * 3 - 8 }))} x="m" series={[{ key: 't', label: 'Temp', tone: 'orange' }]} min={-10} format={{ style: 'unit', unit: 'celsius' }} locale="de" xLabel="Monat" height={360} defaultActive={2} />
    <GlassRadarChart aria-label="None" data={[]} x="of" series={[{ key: 'a' }]} empty="No marks" /></div>
}
export const Flip = () => <GlassFlipCard aria-label="Porto" className="h-56 w-72 p-5" front={<h3 className="pe-8">Porto</h3>} back={<p className="pe-8">Three nights, two trains, one long lunch.</p>} />
export function FlipSet() {
  const [f, set] = useState(false)
  const [n, next] = useState(0)
  useEffect(() => { W().set = set }, [])
  return (
    <form onSubmit={send} className="flex flex-col items-start gap-5 p-4">
      <GlassFlipCard aria-label="Widget" pressable={false} flipped={f} onFlippedChange={(v) => { log('f', v); set(v) }} className="w-80 p-5 rounded-[20px]" front={<div><h3 className="pe-8">Weather</h3><GlassInput name="city" defaultValue="Porto" aria-label="City" /></div>} back={<div className="flex flex-col gap-2 pe-8"><p>Settings</p><GlassInput name="unit" required aria-label="Unit" /><GlassSwitch aria-label="Rain" name="rain" defaultChecked /><p>more</p></div>} />
      <GlassFlipCard key={n} aria-label="Bare" variant="bare" controls={false} onFlippedChange={(v) => log('b', v)} front={<div className="h-40 w-60 rounded-3xl bg-sky-500 p-4">Front {n} <button type="button" onClick={() => log('in', 1)}>Inner</button></div>} back={<div className="h-40 w-60 rounded-3xl bg-rose-500 p-4">Back {n}</div>} />
      <GlassButton onClick={() => next(n + 1)}>Next</GlassButton><GlassButton type="submit">Save</GlassButton>
    </form>
  )
}
