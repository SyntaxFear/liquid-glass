// @ts-nocheck
import * as React from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const F = ({ n, l, children }) => <GlassField name={n}><GlassFieldLabel>{l}</GlassFieldLabel>{children}<GlassFieldError /></GlassField>
export const Dates = () => {
  const [out, set] = React.useState('')
  return <form className="grid w-[720px] grid-cols-2 gap-5 p-6" onSubmit={(e) => { e.preventDefault(); set(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <F n="birth" l="Birth"><GlassDatePicker max="2008-12-31" /></F>
    <F n="future" l="Future"><GlassDatePicker min="2030-01-01" max="2030-12-31" /></F>
    <F n="late" l="Late"><GlassDatePicker withTime min="2027-01-01T09:30" max="2027-01-01T17:00" /></F>
    <F n="range" l="Range"><GlassDateRangePicker max="2020-01-01" /></F>
    <F n="range2" l="Range2"><GlassDateRangePicker min="2030-12-31" minDays={2} maxDays={5} nights /></F>
    <F n="time" l="Time"><GlassTimePicker min="09:10" max="18:00" /></F>
    <F n="cols" l="Cols"><GlassTimePicker variant="columns" min="09:10" max="18:05" /></F>
    <F n="reel" l="Reel"><GlassDateReel min="2026-12-31" max="2027-02-28" defaultValue="2027-01-31" /></F>
    <F n="reelb" l="Reelb"><GlassDateReel max="2008-12-31" /></F>
    <GlassButton type="submit">Send</GlassButton><button type="reset">Reset</button>
    <output data-out="">{out}</output>
  </form>
}
export const Nums = () => {
  const [out, set] = React.useState('')
  return <form className="grid w-[900px] grid-cols-3 gap-5 p-6" onSubmit={(e) => { e.preventDefault(); set(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <F n="a" l="A"><GlassNumberInput min={-5} max={5} defaultValue={0} /></F>
    <F n="b" l="B"><GlassNumberInput defaultValue={9007199254740991} /></F>
    <F n="c" l="C"><GlassNumberInput min={0} step={0.1} defaultValue={0.1} /></F>
    <F n="d" l="D"><GlassNumberInput min={1} max={10} required /></F>
    <F n="e" l="E"><GlassNumberInput format={{ style: 'percent' }} min={0} max={1} step={0.01} defaultValue={0.5} /></F>
    <F n="f" l="F"><GlassNumberInput defaultValue={-1234567.5} format={{ style: 'currency', currency: 'EUR' }} step={0.5} /></F>
    <F n="g" l="G"><GlassNumberInput min={1} defaultValue={50} max={10} /></F>
    <F n="k" l="K"><GlassNumberInput min={3} step={5} max={20} defaultValue={3} /></F>
    <F n="h" l="H"><GlassKnob min={-50} max={50} defaultValue={0} /></F>
    <F n="hb" l="Hb"><GlassKnob min={20} max={20000} defaultValue={440} format={{ style: 'unit', unit: 'kilometer' }} /></F>
    <F n="i" l="I"><GlassRating max={10} required /></F>
    <div data-s="out"><RangeSlider label="Out" name="j" min={0} max={10} value={15} onChange={() => {}} /></div>
    <div data-s="neg"><RangeSlider label="Neg" name="l" min={-1} max={1} step={0.1} value={-0.3} onChange={() => {}} /></div>
    <div data-s="same"><RangeSlider label="Same" name="m" min={5} max={5} value={5} onChange={() => {}} /></div>
    <GlassButton type="submit">Send</GlassButton><button type="reset">Reset</button>
    <output data-out="" className="col-span-3 break-all">{out}</output>
  </form>
}
const V = [0, -0, 1, -1, 0.0004, 999.5, 1234567890123, -1e21, 1e-7, NaN, Infinity]
export const Show = () => <div className="flex w-[1100px] flex-col gap-4 p-6">
  {V.map((v, i) => <div key={i} data-v={String(v)} className="flex items-center gap-6">
    <span className="w-40">{Object.is(v, -0) ? '-0' : String(v)}</span><GlassCounter value={v} /><GlassNumberTicker value={v} /><GlassNumberTicker value={v} compact /><div className="w-48"><GlassStat label="S" value={v} change={v} /></div><GlassProgressCircle value={v} /><div className="w-40"><Progress label="P" value={v} /></div><div className="w-32"><GlassSparkline data={[v, v]} aria-label="x" /></div>
  </div>)}
</div>
const C = { none: [], one: [{ x: '2026-12-31', v: 4 }], zero: [{ x: 'a', v: 0 }, { x: 'b', v: 0 }], neg: [{ x: 'a', v: -4 }, { x: 'b', v: -9 }], huge: [{ x: 'a', v: 1.2e12 }, { x: 'b', v: 9.8e12 }], nul: [{ x: 'a', v: null }, { x: 'b', v: null }], many: Array.from({ length: 1000 }, (_, i) => ({ x: new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10), v: i % 97 })), flat: [{ x: 'a', v: 5 }, { x: 'b', v: 5 }] }
export const Charts = () => <div className="grid w-[1200px] grid-cols-4 gap-4 p-4">{['line', 'bar', 'area'].flatMap((t) => Object.entries(C).map(([k, d]) => <div key={t + k} data-ch={t + '-' + k} className="min-w-0"><b>{t} {k}</b><GlassChart aria-label={t + k} mark={t} data={d} x="x" series={[{ key: 'v', label: 'V' }]} height={160} /></div>))}</div>
export const Pages = () => <div className="flex w-[900px] flex-col gap-4 p-6">{[0, 1, 2, 1000, 1234567].map((n) => <div key={n} data-p={n}><GlassPagination total={n * 10} pageSize={10} defaultPage={n} /></div>)}<div data-p="pages0"><GlassPagination pages={0} /></div></div>
export const Files = () => {
  const [out, set] = React.useState('')
  const at = new URLSearchParams(location.search).get('at')
  const up = (f, { onProgress, signal }) => new Promise((r, j) => { (window.sent ??= []).push(f.name); let n = 0; const t = setInterval(() => { onProgress(f.size ? n / f.size : 0 / 0); if (++n > 4) { clearInterval(t); /bad/.test(f.name) ? j('No') : r(1) } }, 60); signal.addEventListener('abort', () => clearInterval(t)) })
  return <form className="flex w-[420px] flex-col gap-5 p-6" onSubmit={(e) => { e.preventDefault(); set(JSON.stringify([...new FormData(e.currentTarget)].map(([k, v]) => [k, v.name, v.size]))) }}>
    <F n="many" l="Many"><GlassFileUpload multiple required maxFiles={4} accept="image/*,.pdf,.txt" minSize={at === 'min' ? 1 : undefined} maxSize={2000} {...(at === 'up' ? { upload: up } : {})} /></F>
    <F n="one" l="One"><GlassFileUpload variant="button" /></F>
    <F n="face" l="Face"><GlassFileUpload variant="avatar" required /></F>
    <GlassButton type="submit">Send</GlassButton><button type="reset">Reset</button>
    <output data-out="">{out}</output>
  </form>
}
export const Times = () => <div className="w-[600px] p-6"><GlassTimeline groupByDay items={[{ id: '1', title: 'A', time: '2026-12-31T23:59' }, { id: '2', title: 'B', time: '2027-01-01T00:00' }, { id: '3', title: 'C', time: '2027-01-01' }, { id: '4', title: 'D', time: '2027-01-01T00:30:00Z', active: true }, { id: '5', title: 'E', time: 'rubbish' }, { id: '6', title: 'F' }]} />
  <GlassTimeline items={[]} /><div data-cal="a"><GlassCalendar weekNumbers weekStartsOn={0} defaultValue="2026-12-31" /></div><div data-cal="b"><GlassCalendar weekNumbers weekStartsOn={6} defaultValue="2027-01-01" min="2027-01-01" max="2027-01-01" /></div></div>
