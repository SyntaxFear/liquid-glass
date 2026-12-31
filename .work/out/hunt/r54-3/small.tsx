import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const S = ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T10:00', '2026-10-17T10:00']
export function Taken() {
  const [slots, setSlots] = useState(S)
  return <GlassForm onSubmit={async ({ slot }: { slot: string }) => { await new Promise((r) => setTimeout(r, 500)); setSlots((a) => a.filter((s) => s !== slot)); return { slot: 'Gone.' } }}>
    <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required slots={slots} today="2026-10-13" /></GlassField>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField>
    <GlassFormSubmit>Book</GlassFormSubmit></GlassForm>
}
export function Kept() {
  return <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 500)); return { slot: 'Gone.' } }}>
    <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required slots={S} today="2026-10-13" /></GlassField>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField>
    <GlassFormSubmit>Book</GlassFormSubmit></GlassForm>
}
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const DAY = [{ value: '2026-10-16T08:00', disabled: true }, ...S]
/** A visit is booked: the first hour of the day is taken already, and so is, by now, the one that was chosen. */
export function Booked() {
  const [slots, setSlots] = useState(DAY)
  return <main className="mx-auto max-w-md"><GlassForm summary="Look at this again" onSubmit={async ({ slot }: { slot: string }) => { await new Promise((r) => setTimeout(r, 500)); setSlots((a) => a.map((s) => (s === slot ? { value: slot, disabled: true } : s))); return { slot: 'Somebody was quicker. Take another hour.' } }}>
    <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required slots={slots} today="2026-10-13" className="w-full" /><GlassFieldError match="valueMissing">Choose an hour.</GlassFieldError></GlassField>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="mail"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="note"><GlassFieldLabel>What it is about</GlassFieldLabel><GlassTextarea className="w-full" /></GlassField>
    <GlassFormSubmit>Book</GlassFormSubmit></GlassForm></main>
}
export function Seats() {
  return <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 500)); return { seat: 'Gone.' } }}>
    <GlassField name="seat"><GlassFieldLabel>Seat</GlassFieldLabel><GlassSeatPicker rows={['A', 'B'].map((l) => ({ label: l, seats: [1, 2, 3].map((n) => l + n) }))} taken={['A1']} defaultValue={['A2']} /></GlassField>
    <GlassFormSubmit>Book</GlassFormSubmit></GlassForm>
}
export function Cards() {
  return <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 500)); return { way: 'Not today.' } }}>
    <GlassField name="way"><GlassFieldLabel>Way</GlassFieldLabel><GlassChoiceCardGroup defaultValue="b"><GlassChoiceCard value="a" title="A" disabled /><GlassChoiceCard value="b" title="B" /></GlassChoiceCardGroup></GlassField>
    <GlassFormSubmit>Book</GlassFormSubmit></GlassForm>
}
