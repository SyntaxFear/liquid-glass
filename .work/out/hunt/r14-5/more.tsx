// @ts-nocheck
import * as React from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassFilters, applyFilters } from '@/components/liquid-glass/glass-filters'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
const F = ({ n, l, children }) => <GlassField name={n}><GlassFieldLabel>{l}</GlassFieldLabel>{children}<GlassFieldError /></GlassField>
export const Reels = () => {
  const [out, set] = React.useState('')
  return <form className="grid w-[900px] grid-cols-2 gap-5 p-6" onSubmit={(e) => { e.preventDefault(); set('sent') }}>
    <F n="birth" l="Birthday"><GlassDateReel mode="date" max="2008-12-24" /></F>
    <F n="next" l="Next season"><GlassDateReel mode="date" min="2027-04-01" max="2027-10-31" /></F>
    <F n="at" l="Pick-up"><GlassDateReel min="2027-01-04T09:30" /></F>
    <F n="hour" l="Hour"><GlassDateReel mode="time" min="09:00" max="17:00" /></F>
    <GlassButton type="submit">Send</GlassButton><button type="reset">Reset</button><output data-out="">{out}</output>
  </form>
}
const at = () => new URLSearchParams(location.search).get('at')
const EV = [{ value: 'a', label: 'New year party', start: '2026-12-31T22:00', end: '2027-01-01T02:00' }, { value: 'b', label: 'Holiday', start: '2026-12-31', end: '2027-01-01' }, { value: 'c', label: 'Midnight', start: '2026-12-31T00:00', end: '2027-01-01T00:00' }, { value: 'd', label: 'Zero', start: '2027-01-01T09:00', end: '2027-01-01T09:00' }, { value: 'e', label: 'Backwards', start: '2027-01-02T09:00', end: '2027-01-02T08:00' }, { value: 'f', label: 'Broken', start: 'nope', end: 'nope' }]
const MANY = Array.from({ length: 1000 }, (_, i) => ({ value: 'm' + i, label: 'Event ' + i, start: `2026-12-${String(28 + (i % 4)).padStart(2, '0')}T${String(i % 24).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}` }))
export const Cal = () => { const [v, d, big] = at().split('~'); return <div className="w-[1100px] p-4"><GlassEventCalendar defaultView={v} defaultDate={d} defaultEvents={big ? MANY : EV} now="2026-12-31T23:59" onEventsChange={(e) => (window.ev = e)} /></div> }
const ROWS = [{ n: 0, d: '2026-12-31', t: 'zero' }, { n: -5, d: '2027-01-01', t: 'Ärger' }, { n: null, d: null, t: null }, { n: 1e12, d: '1999-01-01', t: 'ab' }, { n: 0.1, d: '2026-12-31T23:59', t: '' }, { n: undefined, d: undefined, t: undefined }, { n: NaN, d: 'x', t: '10' }, { n: 5, d: '2026-06-01', t: '9' }].map((r, i) => ({ id: String(i), ...r }))
const FL = [{ id: 'n', label: 'N', type: 'number' }, { id: 'd', label: 'D', type: 'date' }, { id: 't', label: 'T' }]
window.filt = (v) => applyFilters(ROWS, v, FL).map((r) => r.id).join()
export const Table = () => { const [n, set] = React.useState(at()); const rows = n === 'none' ? [] : n === 'one' ? ROWS.slice(0, 1) : n === 'many' ? Array.from({ length: 1000 }, (_, i) => ({ id: String(i), n: i - 500, d: '2026-12-31', t: 'Row ' + i })) : ROWS
  return <div className="w-[800px] p-4"><button onClick={() => set('one')}>one</button><button onClick={() => set('none')}>none</button><button onClick={() => set('many')}>many</button><GlassDataTable aria-label="T" filterable selectable pageSize={10} columns={[{ accessor: 'n', header: 'N', sortable: true, align: 'end' }, { accessor: 'd', header: 'D', sortable: true }, { accessor: 't', header: 'T', sortable: true }]} data={rows} /></div> }
export const Empty = () => {
  const [v, set] = React.useState(null)
  return <form className="p-6"><F n="birth" l="Birthday"><GlassDateReel mode="date" max="2008-12-24" value={v} onValueChange={(n) => { (window.said ??= []).push(n); set(n) }} /></F><F n="b2" l="Two"><GlassDateReel mode="date" min="2027-04-01" max="2027-10-31" defaultValue={null} /></F></form>
}
