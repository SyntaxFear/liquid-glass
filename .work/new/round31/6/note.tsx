// Not seen tried. Time Zone Picker: in a row of a table of offices, each changed; the date changed while a zone stands. Country Picker: half a name left behind, then the mouse on another field; two that exclude each other.
// Booking Slots: the whole of it by keys, then back by Shift+Tab; a course that has one time only. Calculator: beside a note field, a sum begun by mouse and gone on by keys; a price pasted from a web page; the backspace held.
import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { COUNTRIES } from '@/components/liquid-glass/glass-country-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
export function Offices() {
  const [all, set] = useState([{ name: 'Berlin', zone: 'Europe/Berlin' }, { name: 'Pune', zone: 'Asia/Calcutta' }, { name: 'Austin', zone: 'US/Central' }] as { name: string; zone: string | null }[])
  const [date, setDate] = useState('2026-07-01')
  return <div><GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Office</GlassTableHead><GlassTableHead>Zone</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{all.map((one, i) => <GlassTableRow key={one.name}><GlassTableCell>{one.name}</GlassTableCell><GlassTableCell><GlassTimeZonePicker aria-label={one.name} date={date} value={one.zone} onValueChange={(zone) => set((was) => was.map((x, k) => (k === i ? { ...x, zone } : x)))} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable><GlassButton onClick={() => setDate('2026-01-15')}>Winter</GlassButton><p data-all="">{all.map((one) => one.zone).join()}</p></div>
}
export function Trip() {
  const [a, setA] = useState<string | null>(null), [b, setB] = useState<string | null>(null)
  return <div className="flex w-72 flex-col gap-4"><GlassCountryPicker aria-label="From" className="w-full" value={a} onValueChange={setA} countries={COUNTRIES.filter((c) => c !== b)} /><GlassCountryPicker aria-label="To" className="w-full" value={b} onValueChange={setB} countries={COUNTRIES.filter((c) => c !== a)} /><GlassButton onClick={() => { setA(b); setB(a) }}>Turn round</GlassButton><p data-trip="">{a} {b}</p></div>
}
export function Keys() { const [slot, set] = useState<string | null>(null); return <form onSubmit={(e) => { e.preventDefault(); say(Object.fromEntries(new FormData(e.currentTarget))) }}><GlassInput aria-label="Name" name="who" /><GlassBookingSlots name="slot" required aria-label="Visit" today="2026-10-01" slots={['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T13:00', '2026-10-20T11:00']} value={slot} onValueChange={set} /><GlassButton type="submit">Book</GlassButton></form> }
export function Note() { return <div className="flex max-w-xs flex-col gap-3"><GlassInput aria-label="Note" className="w-full" /><GlassCalculator onValueChange={say} /></div> }
