import * as React from 'react'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { Switch } from '@/components/liquid-glass/controls/Switch'
export function AllDay() { const [d, s] = React.useState(true); const [v, set] = React.useState<any>('2026-10-16'); return <main className="flex w-96 flex-col gap-4 bg-stage p-6"><Switch label="All day" checked={d} onChange={s} /><GlassDatePicker aria-label="Starts" withTime={!d} value={v} onValueChange={set} /><GlassDatePicker aria-label="Ends" withTime={!d} defaultValue="2026-10-17" /><GlassTimePicker aria-label="T" withSeconds={!d} defaultValue="10:30" /><output>{String(v)}</output></main> }
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
const T = (first: any, then: any, El: any) => function X() { const [on, s] = React.useState(false); const [v, set] = React.useState<any>((on ? then : first).value ?? first.value); const { value, ...q } = on ? then : first; const [calls, c] = React.useState<any[]>([]); return <main className="flex w-96 flex-col gap-4 bg-stage p-6"><Switch label="Turn" checked={on} onChange={s} /><El aria-label="It" {...q} value={v} onValueChange={(x) => { set(x); c((l) => [...l, x]) }} /><output>{String(v)} {JSON.stringify(calls)}</output></main> }
export const DTimed = T({ value: '2026-10-16T09:30' }, { withTime: true }, GlassDatePicker)
export const DEmpty = T({ value: null }, { withTime: true }, GlassDatePicker)
export const DClock = T({ value: '2026-10-16T15:30', withTime: true, hourCycle: 24 }, { withTime: true, hourCycle: 12 }, GlassDatePicker)
export const DLocale = T({ value: '2026-10-16T15:30', withTime: true, locale: 'de-DE' }, { withTime: true, locale: 'en-US' }, GlassDatePicker)
export const TClock = T({ value: '15:30', hourCycle: 24 }, { hourCycle: 12 }, GlassTimePicker)
export const TLocale = T({ value: '15:30', locale: 'de-DE' }, { locale: 'en-US' }, GlassTimePicker)
export const TSec = T({ value: '15:30' }, { withSeconds: true }, GlassTimePicker)
export const RMode = T({ value: '2026-10-16T15:30', mode: 'date' }, { mode: 'datetime' }, GlassDateReel)
export const RLoc = T({ value: '2026-10-16T15:30', locale: 'de-DE' }, { locale: 'en-US' }, GlassDateReel)
export function PageLang() { const [on, s] = React.useState(false); React.useEffect(() => { document.documentElement.lang = on ? 'en' : 'de' }, [on]); return <main className="flex w-96 flex-col gap-4 bg-stage p-6"><Switch label="Turn" checked={on} onChange={s} /><GlassTimePicker aria-label="It" defaultValue="15:30" /></main> }
