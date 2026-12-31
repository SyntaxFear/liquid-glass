'use client'
import { useState } from 'react'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const n = (k: number) => Array.from({ length: k }, (_, i) => i)
export function Wheels() {
  const [v, set] = useState<any>({})
  const w = (k: string, options: any[], loop = false) => <div key={k}><p>{k}: <b data-v={k}>{String(v[k])}</b></p><GlassWheelPicker aria-label={k}><GlassWheel aria-label={k} loop={loop} options={options} defaultValue={k === 'none' ? null : undefined} onValueChange={(x) => set((o: any) => ({ ...o, [k]: x }))} /></GlassWheelPicker></div>
  return <main className="p-4"><div>dur: <b data-v="dur">{String(v.dur)}</b><GlassDurationPicker aria-label="dur" defaultValue={0} onValueChange={(x) => set((o: any) => ({ ...o, dur: x }))} /></div>
    <div className="flex flex-wrap gap-4">{w('hours', n(24), true)}{w('padded', n(60).map((i) => String(i).padStart(2, '0')), true)}{w('days', ['1 day', '2 days', '3 days', '10 days', '12 days', '20 days'])}{w('disabled', n(24).map((i) => ({ value: i, disabled: i === 1 })))}{w('kg', n(200).map((i) => i + 30))}{w('none', n(24))}</div></main>
}
export function Months() {
  const C: [string, string, any?][] = [['2026-09', ''], ['2026-09', 'w-fit'], ['2026-09', 'w-full'], ['2026-09', 'sm:w-fit'], ['2026-09', 'min-w-0 flex-1'], ['2026-09', 'w-44'], ['2026-09', 'w-36'], ['2026-09', 'w-[150px]'], ['2026-09', 'max-w-40']]
  return <main className="p-4 grid gap-2">{['en', 'pt-BR', 'el', 'ka', 'de', 'bg'].map((l) => <div key={l} className="flex flex-wrap items-center gap-2"><b className="w-10">{l}</b>{C.map(([v, c]) => <GlassMonthPicker key={c} aria-label={c} locale={l} defaultValue={v} className={c} />)}</div>)}
    {(['sm', 'lg'] as const).map((s) => <div key={s} className="flex flex-wrap items-center gap-2"><b className="w-10">{s}</b>{C.map(([v, c]) => <GlassMonthPicker key={c} size={s} aria-label={c} locale="pt-BR" defaultValue={v} className={c} />)}</div>)}</main>
}
export function Tabs() {
  const [items, set] = useState(['a', 'b', 'c', 'd'].map((v) => ({ value: v, label: 'File ' + v }))); const [v, setV] = useState<string | null>('b')
  const [area, setArea] = useState<string[] | null>(null)
  return <main className="p-8 grid gap-6"><GlassBrowserTabs aria-label="Files" items={items} onItemsChange={set} value={v} onValueChange={setV}>{items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value}><GlassInput aria-label={'Text ' + i.value} defaultValue={i.value} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs><button onClick={() => set(items.filter((i) => i.value !== v))}>App shuts it</button><input aria-label="outside" />
    <GlassField><GlassFieldLabel>Area</GlassFieldLabel><GlassCascader value={area} onValueChange={setArea} options={[{ value: 'n', label: 'North', children: [{ value: 'x', label: 'Port' }] }, { value: 's', label: 'South' }] as any} /></GlassField>
    <GlassCascader aria-label="Bare" options={[{ value: 'n', label: 'North' }] as any} /><span id="lab">By id</span><GlassCascader aria-labelledby="lab" options={[{ value: 'n', label: 'North' }] as any} /></main>
}
