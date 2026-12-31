import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
const say = (...a: any[]) => ((window as any).heard ??= []).push(a.join(' '))
/** A sign-up at a kiosk: a code first, then the form, on one keyboard. */
export function Kiosk() {
  const [step, setStep] = useState(0), [bad, setBad] = useState(false), [html, setHtml] = useState(''), [js, setJs] = useState('')
  return <div className="flex w-[40rem] max-w-full flex-col gap-4">
    {step === 0 ? <GlassOtpInput aria-label="Code" length={4} inputMode="none" invalid={bad} onValueChange={() => setBad(false)} onComplete={(c) => { say('code', c); if (c === '1234') setStep(1); else setBad(true) }} />
      : <GlassForm className="grid grid-cols-2 gap-3" onSubmit={(e: any) => { e?.preventDefault?.(); say('sent', JSON.stringify([...new FormData(document.querySelector('form')!)])) }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput inputMode="none" autoFocus /></GlassField>
        <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput inputMode="none" defaultCountry="US" /></GlassField>
        <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox allowCustom inputMode="none" options={[{ value: 'Batumi', label: 'Batumi' }, { value: 'Tbilisi', label: 'Tbilisi' }]} /></GlassField>
        <GlassField name="guests"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput min={1} max={40} defaultValue={2} inputMode="none" /></GlassField>
        <GlassField name="at"><GlassFieldLabel>At</GlassFieldLabel><GlassTimePicker /></GlassField>
        <GlassButton type="submit">Send</GlassButton>
      </GlassForm>}
    <GlassVirtualKeyboard extra={['@', '.com']} />
  </div>
}
/** Notes and a snippet, written on the wall. */
export function Notes() {
  const [html, setHtml] = useState(''), [js, setJs] = useState('')
  return <div className="flex w-[40rem] flex-col gap-3"><GlassRichTextEditor aria-label="Note" value={html} onValueChange={setHtml} rows={3} /><GlassCodeEditor aria-label="Snippet" lang="ts" rows={4} value={js} onValueChange={setJs} /><output data-html>{html}</output><output data-js>{js}</output><GlassVirtualKeyboard /></div>
}
/** Rooms and how warm they are: a room without a reading, °C and °F, a tab away, in a popover. */
const ROOMS: Record<string, number | null> = { Kitchen: 21, Cellar: null, Oven: 180, Attic: 31 }
export function House() {
  const [room, setRoom] = useState<any>('Kitchen'), [unit, setUnit] = useState<'c' | 'f'>('c'), [tab, setTab] = useState<'now' | 'all'>('now')
  const t = ROOMS[room], to = (n: number) => (unit === 'c' ? n : Math.round(n * 1.8 + 32))
  const gauge = (r: string, size: any = 'md') => <GlassGauge size={size} label={r} min={to(0)} max={to(40)} target={to(20)} showRange={size === 'lg'} zones={[{ from: to(0), label: 'Cool' }, { from: to(18), label: 'Right', tone: 'green' }, { from: to(26), label: 'Hot', tone: 'red' }]} value={ROOMS[r] === null ? null : to(ROOMS[r]!)} format={(n: number) => `${n}°`} />
  return <div className="flex flex-col gap-4"><GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'now', label: 'Now' }, { value: 'all', label: 'All' }]} />
    <div className="flex gap-3"><GlassSelect label="Room" value={room} onValueChange={setRoom} options={Object.keys(ROOMS).map((value) => ({ value, label: value }))} /><GlassTabs aria-label="Unit" value={unit} onValueChange={setUnit} options={[{ value: 'c', label: '°C' }, { value: 'f', label: '°F' }]} /></div>
    <div data-one hidden={tab !== 'now'}>{gauge(room, 'lg')}</div>
    <div data-all hidden={tab !== 'all'} className={tab === 'all' ? 'flex gap-4' : ''}>{Object.keys(ROOMS).map((r) => <div key={r}>{gauge(r)}</div>)}</div>
    <GlassPopover><GlassPopoverTrigger>Read it</GlassPopoverTrigger><GlassPopoverContent>{gauge(room)}</GlassPopoverContent></GlassPopover></div>
}
const hours = (k: number) => Array.from({ length: 24 }, (_, i) => ({ time: `2026-10-16T${String(i).padStart(2, '0')}:00`, temperature: k + (i % 7), condition: 'rain' as const, rain: 0.4 }))
/** The weather of a place: chosen in a table, in °C or °F, in a sheet too, while it loads. */
export function Trip() {
  const all: Record<string, number> = { Lisbon: 16, Bergen: 6, Nairobi: 24 }
  const [place, setPlace] = useState('Lisbon'), [there, setThere] = useState('Lisbon'), [unit, setUnit] = useState<'celsius' | 'fahrenheit'>('celsius')
  const go = (p: string) => { setPlace(p); setTimeout(() => setThere(p), 700) }
  const load = place !== there, f = (n: number) => (unit === 'celsius' ? n : Math.round(n * 1.8 + 32)), k = all[place]
  const card = (c = '') => <GlassWeatherCard className={c} place={place} unit={unit} temperature={load ? null : f(k)} condition={load ? 'cloudy' : 'rain'} high={load ? null : f(k + 3)} low={load ? null : f(k - 3)} hours={load ? [] : hours(k).map((h) => ({ ...h, temperature: f(h.temperature) }))} days={load ? undefined : [{ date: '2026-10-17', condition: 'clear', high: f(k + 4), low: f(k - 4) }]} note={load ? 'Asking…' : 'Now'} />
  return <div className="flex flex-wrap gap-4"><GlassDataTable aria-label="Places" data={Object.keys(all).map((name) => ({ name }))} rowId={(r: any) => r.name} columns={[{ id: 'name', header: 'Place', cell: (r: any) => <GlassButton size="sm" onClick={() => go(r.name)}>{r.name}</GlassButton> }] as any} /><GlassTabs aria-label="Unit" value={unit} onValueChange={setUnit} options={[{ value: 'celsius', label: '°C' }, { value: 'fahrenheit', label: '°F' }]} />
    <div data-card>{card('w-80')}</div>
    <GlassSheet><GlassSheetTrigger>In a sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Weather</GlassSheetTitle><GlassSheetBody>{card('w-full')}</GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
