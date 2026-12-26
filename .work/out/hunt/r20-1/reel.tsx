// @ts-nocheck
import { useReducer, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
const w = window as any, from = { date: '2027-03-04', time: '09:30', datetime: '2027-03-04T09:30' }
function One({ mode, at }: any) {
  const k = mode + '-' + at, [v, set] = useState(from[mode]), [, draw] = useReducer((n) => n + 1, 0), [there, setThere] = useState(true); (w.st ??= {})[k] = v
  const take = (n) => { ((w.at ??= {})[k] ??= []).push(n); if (at === 'yes') set(n); if (at === 'same') draw(); if (at === 'late') setTimeout(() => set(n), 300); if (at === 'slow') setTimeout(() => set(n), 1500); if (at === 'gone') setTimeout(() => setThere(false), 200); if (at === 'clamp') set(from[mode]) }
  return <form data-k={k} onSubmit={(e) => { e.preventDefault(); w.sent = String(new FormData(e.currentTarget).get('x')) }} className="flex items-center gap-2 text-xs">{there ? <GlassDateReel aria-label={k} name="x" mode={mode} value={v} onValueChange={take} hourCycle="h23" /> : <span>gone</span>}</form>
}
export function Reels() { return <main className="grid min-h-dvh grid-cols-3 gap-4 bg-stage p-4 text-neutral-900 dark:text-white">{['none', 'same', 'yes', 'late', 'slow', 'clamp', 'gone'].flatMap((at) => ['date', 'time', 'datetime'].map((m) => <One key={m + at} mode={m} at={at} />))}</main> }
const keep = (k) => (e) => { e.preventDefault(); (w.sent ??= {})[k] = [...new FormData(e.currentTarget)].map(([a, b]) => a + '=' + b).join('&') || 'empty' }
function Own({ k, no, ...p }: any) { const [v, set] = useState(p.first ?? null); (w.st ??= {})[k] = v; return <><GlassDateRangePicker aria-label={k} name="x" value={v} onValueChange={(n) => { ((w.at ??= {})[k] ??= []).push(n); no || set(n) }} {...p} /><button type="button" data-clear onClick={() => set(null)}>mine</button></> }
export function Ranges() { const F = ({ k, children }: any) => <form key={k} data-k={k} onSubmit={keep(k)} className="flex flex-wrap items-start gap-3">{children}<GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></form>
  return <main className="grid min-h-dvh grid-cols-2 content-start gap-8 bg-stage p-6 text-neutral-900 dark:text-white">
  {F({ k: 'free', children: <GlassDateRangePicker aria-label="Stay" name="x" /> })}{F({ k: 'first', children: <GlassDateRangePicker aria-label="Stay" name="x" defaultValue={['2027-03-04', '2027-03-09']} /> })}
  {F({ k: 'own', children: <Own k="own" /> })}{F({ k: 'no', children: <Own k="no" no first={['2027-03-04', '2027-03-09']} /> })}
  <GlassForm data-k="field" onSubmit={(d) => { (w.sent ??= {}).field = JSON.stringify(d instanceof FormData ? [...d] : d) }}><GlassField name="stay"><GlassFieldLabel>Stay</GlassFieldLabel><GlassDateRangePicker /><GlassFieldError /></GlassField><GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></GlassForm>
  <GlassForm data-k="must" onSubmit={(d) => { (w.sent ??= {}).must = JSON.stringify(d instanceof FormData ? [...d] : d) }}><GlassField name="stay" required><GlassFieldLabel>Must</GlassFieldLabel><GlassDateRangePicker /><GlassFieldError /></GlassField><GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></GlassForm>
</main> }
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
export function Resets() { const [r, sr] = useState(null), [d, sd] = useState(null), [t, st] = useState(null), [f, sf] = useState(['2027-03-04', '2027-03-09']), F = ({ k, children }: any) => <form key={k} data-k={k} onSubmit={keep(k)} className="flex items-start gap-3">{children}<GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></form>
  w.st = { range: r, date: d, time: t, full: f }
  return <main className="grid min-h-dvh content-start gap-8 bg-stage p-6 text-neutral-900 dark:text-white">{F({ k: 'range', children: <GlassDateRangePicker aria-label="r" name="x" value={r} onValueChange={sr} /> })}{F({ k: 'date', children: <GlassDatePicker aria-label="d" name="x" value={d} onValueChange={sd} /> })}{F({ k: 'time', children: <GlassTimePicker aria-label="t" name="x" value={t} onValueChange={st} /> })}{F({ k: 'full', children: <GlassDateRangePicker aria-label="f" name="x" value={f} onValueChange={sf} /> })}{F({ k: 'free', children: <GlassDateRangePicker aria-label="u" name="x" /> })}{F({ k: 'must', children: <GlassField name="m"><GlassFieldLabel>Must</GlassFieldLabel><GlassDateRangePicker required /><GlassFieldError /></GlassField> })}</main> }
