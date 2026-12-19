import { useState } from 'react'
import { createTimeInputController } from '@ui-sdk/react/time-input'
import { createDateInputController } from '@ui-sdk/react/date-input'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger, GlassMenuShortcut, GlassMenuCheckboxItem } from '@/components/liquid-glass/glass-menu'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const w = window as any
const send = (e: any) => { e.preventDefault(); (w.sent ??= []).push([...new FormData(e.currentTarget).entries()].map(([a, b]) => a + '=' + b).join('&')) }
const log = (n: string) => (v: any) => { (w.log ??= []).push(n + ':' + JSON.stringify(v)) }
export const Names = () => <div className="flex w-80 flex-col gap-3">
  <p id="lb">Written label</p>
  <GlassDateRangePicker aria-label="Range bare" today="2026-10-12" /><GlassDatePicker aria-label="Date bare" today="2026-10-12" /><GlassTimePicker aria-label="Time bare" />
  <GlassDateRangePicker aria-labelledby="lb" today="2026-10-12" /><GlassDatePicker aria-labelledby="lb" today="2026-10-12" /><GlassTimePicker aria-labelledby="lb" />
  <GlassDateRangePicker today="2026-10-12" /><GlassDatePicker today="2026-10-12" /><GlassTimePicker />
  <GlassField><GlassFieldLabel>In a field</GlassFieldLabel><GlassDateRangePicker today="2026-10-12" /></GlassField></div>
export const Forms = () => <form onSubmit={send} className="flex w-80 flex-col gap-3">
  <GlassDateRangePicker aria-label="a" name="r" defaultValue={['2026-10-16', '2026-10-20']} /><GlassDateRangePicker aria-label="b" startName="s" endName="e" defaultValue={['2026-10-16', '2026-10-20']} />
  <GlassDatePicker aria-label="c" name="d" defaultValue="2026-10-16" /><GlassTimePicker aria-label="d" name="t" defaultValue="14:30" onValueChange={log('t')} />
  <GlassDatePicker aria-label="c2" name="dempty" /><GlassTimePicker aria-label="d2" name="tempty" /><GlassDateRangePicker aria-label="a2" name="rempty" />
  <button>Send</button></form>
export const Reels = () => { const [tc] = useState(() => createTimeInputController()); const [dc] = useState(() => createDateInputController()); return <form onSubmit={send} className="flex w-96 flex-col gap-3">
  <GlassDateReel aria-label="Untouched" name="untouched" onValueChange={log('untouched')} /><GlassDateReel aria-label="Nulled" name="nulled" defaultValue={null} onValueChange={log('nulled')} />
  <GlassDateReel aria-label="Timed" mode="time" name="timed" controller={tc as any} onValueChange={log('timed')} />
  <GlassField name="fromfield"><GlassFieldLabel>FF</GlassFieldLabel><GlassDateReel mode="date" defaultValue="2026-10-16" controller={dc} /></GlassField>
  <button>Send</button><button type="button" onClick={() => { (tc as any).setValue('09:15'); (dc as any).setValue('2026-10-20') }}>Set</button></form> }
export const Trap = () => <div className="h-[200vh] w-full"><button onClick={() => log('page')(1)}>Page button</button><GlassDialog modal="trap-focus" onOpenChange={log('open')}><GlassDialogTrigger>Open trap</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassDialogClose>One</GlassDialogClose><GlassDialogClose>Two</GlassDialogClose></GlassDialogContent></GlassDialog></div>
export const Short = () => <GlassMenu><GlassMenuTrigger>M</GlassMenuTrigger><GlassMenuContent><GlassMenuItem shortcut="Mod+J" onSelect={() => log('j')(1)}>Jay <GlassMenuShortcut /></GlassMenuItem><GlassMenuItem asChild><a href="#x">Link</a></GlassMenuItem><GlassMenuCheckboxItem value="z" defaultChecked>Zed</GlassMenuCheckboxItem></GlassMenuContent></GlassMenu>
const E = [{ value: 'a', label: 'Alpha', start: '2026-10-14T09:00', end: '2026-10-14T10:00', room: 'R1' }] as any
export const Cal = () => { const v = new URLSearchParams(location.search).get('v') ?? w.v ?? 'week'; return <div style={{ width: w.wd ?? 900 }}><GlassEventCalendar defaultEvents={E} defaultView={v as any} defaultDate="2026-10-14" now="2026-10-14T08:00" onEventsChange={w.quiet ? undefined : log('all')} onEventChange={w.quiet ? undefined : log('one')} /></div> }
export const CalAgenda = () => <GlassEventCalendar defaultEvents={E} defaultView="agenda" defaultDate="2026-10-14" now="2026-10-14T08:00" onEventsChange={log('all')} />
export const CalNarrow = () => <div style={{ width: 380 }}><GlassEventCalendar defaultEvents={E} defaultView="month" defaultDate="2026-10-14" now="2026-10-14T08:00" onEventsChange={log('all')} /></div>
export const CalOwn = () => <GlassEventCalendar defaultEvents={E} defaultView="week" defaultDate="2026-10-14" now="2026-10-14T08:00" />
export const Tip = () => <GlassTooltip><GlassTooltipTrigger size="sm" material="tinted" className="bg-blue-500">Tip</GlassTooltipTrigger><GlassTooltipContent>Words</GlassTooltipContent></GlassTooltip>
export const Pop = () => <GlassPopconfirm title="Q?" onConfirm={log('yes')} onOpenChange={log('open')}>Ask</GlassPopconfirm>
export const Trap0 = () => <div className="h-[200vh] w-full"><button onClick={() => log('page')(1)}>Page button</button><GlassDialog modal="trap-focus" onOpenChange={log('open')}><GlassDialogTrigger>Open trap</GlassDialogTrigger><GlassDialogContent dim={0}><GlassDialogTitle>T</GlassDialogTitle><GlassDialogClose>One</GlassDialogClose><GlassDialogClose>Two</GlassDialogClose></GlassDialogContent></GlassDialog></div>
