import { useState, type ReactNode } from 'react'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createToaster, GlassToaster, GlassToast, GlassToastTitle, GlassToastDescription, GlassToastClose } from '@/components/liquid-glass/glass-toast'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const D = [1, 2, 3, 4, 5].map((m) => ({ month: `2026-0${m}-01`, n: m * m }))
const W = ['Day', 'Week', 'Month'].map((x) => ({ value: x, label: x }))
const Dot = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"><circle cx="8" cy="8" r="6" /></svg>
const P: Record<string, ReactNode> = {
  tabs: <GlassTabs aria-label="t" options={W} value="Day" onValueChange={() => {}} />, chart: <GlassLineChart aria-label="c" data={D} x="month" series={[{ key: 'n', label: 'N' }]} />, rating: <GlassRating aria-label="r" defaultValue={2} />,
  slide: <GlassSlideToConfirm onConfirm={async () => {}}>Slide to pay</GlassSlideToConfirm>, compare: <GlassCompareSlider aria-label="cmp" before={<div className="size-full bg-red-300" />} after={<div className="size-full bg-blue-300" />} className="h-40 w-full" />, audio: <GlassAudioPlayer label="Note" src="x.mp3" />, react: <GlassReactionBar />, bar: <GlassTabBar aria-label="b" items={W.map((o) => ({ ...o, icon: Dot }))} value="Day" onValueChange={() => {}} />,
  slider: <RangeSlider ariaLabel="s" value={30} onChange={() => {}} />, sw: <Switch label="On" checked onChange={() => {}} />, item: <GlassItemGroup><GlassItem title="One" actions={[]} /></GlassItemGroup>, sort: <GlassSortableList aria-label="l" defaultItems={[{ id: 'a' }, { id: 'b' }, { id: 'c' }] as any}>{(i: any) => <div className="p-3">{i.id}</div>}</GlassSortableList>,
}
export const PARTS = Object.keys(P)
export function InSheet() { return <><i /><GlassSheet defaultOpen side="bottom"><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><div className="h-40" />{Object.entries(P).map(([k, e]) => <div key={k} data-p={k} className="py-6">{e}</div>)}<div className="h-[900px]" /></GlassSheetBody></GlassSheetContent></GlassSheet></> }
export function Records() {
  const all = [{ t: '14:30', d: '2026-05-04T14:30', r: ['2026-05-04', '2026-05-08'], c: 'porto' }, {}, { t: '09:15', d: '2026-01-02T09:15', r: ['2026-01-02', '2026-01-05'], c: 'ankara' }] as any[]
  const [n, set] = useState(0), [ed, edit] = useState<any>({}), v = { ...all[n], ...ed }
  const O = ['ankara', 'porto'].map((x) => ({ value: x, label: x }))
  return <form className="flex flex-col gap-3 p-4">{[0, 1, 2].map((i) => <button type="button" key={i} onClick={() => { set(i); edit({}) }}>rec{i}</button>)}
    <GlassTimePicker aria-label="t" name="t" value={v.t} onValueChange={(t) => edit({ ...ed, t })} /><GlassDatePicker aria-label="d" name="d" withTime value={v.d} onValueChange={(d) => edit({ ...ed, d })} /><GlassDateRangePicker aria-label="r" name="r" value={v.r} onValueChange={(r) => edit({ ...ed, r })} />
    <GlassSelect label="s" name="s" options={O} value={v.c} onValueChange={(c: any) => edit({ ...ed, c })} /><GlassCombobox aria-label="c" name="c" options={O} value={v.c} onValueChange={(c) => edit({ ...ed, c })} /></form>
}
const toaster = createToaster()
let k = 0
export function Toasts() {
  return <div className="p-6"><GlassButton onClick={() => (toaster as any)('Keep ' + ++k, { description: 'It must be answered', dismissible: false, duration: Infinity })}>must</GlassButton><GlassButton onClick={() => (toaster as any)('Plain ' + ++k, { duration: Infinity })}>plain</GlassButton>
    <GlassToaster toaster={toaster}>{(t: any) => <GlassToast><span className="size-8 shrink-0 rounded-full bg-red-400" /><div className="min-w-0 flex-1"><GlassToastTitle /><GlassToastDescription /></div>{t.dismissible === false && <GlassToastClose>Fine</GlassToastClose>}</GlassToast>}</GlassToaster></div>
}
