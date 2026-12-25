// @ts-nocheck
import * as React from 'react'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const O = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
// Optional state, as TypeScript asks for it: useState<string>() and `next ?? undefined`.
const useOpt = (first) => { const [v, set] = React.useState(first); return [v, (n) => { (window.said ??= []).push(n); set(n ?? undefined) }] }
export const Opt = () => {
  const [d, setD] = useOpt('2027-05-12'), [r, setR] = useOpt(['2027-05-12', '2027-05-14']), [t, setT] = useOpt('09:30'), [c, setC] = useOpt('a'), [e, setE] = useOpt('👍'), [s, setS] = useOpt(4)
  return <form className="flex w-80 flex-col gap-4 p-6">
    <div data-x="date"><GlassDatePicker aria-label="Date" name="date" value={d} onValueChange={setD} /></div>
    <div data-x="range"><GlassDateRangePicker aria-label="Range" name="range" value={r} onValueChange={setR} /></div>
    <div data-x="time"><GlassTimePicker aria-label="Time" name="time" value={t} onValueChange={setT} /></div>
    <div data-x="combo"><GlassCombobox aria-label="Combo" name="combo" options={O} value={c} onValueChange={setC} /></div>
    <div data-x="react"><GlassReactionBar value={e} onValueChange={setE} emojis={['👍', '❤️', '😂', '😮', '😢', '🙏']} /></div>
    <div data-x="rate"><GlassRating aria-label="Rate" name="rate" value={s} onValueChange={setS} /></div>
    <output data-state="">{JSON.stringify([d, r, t, c, e, s].map((x) => x ?? null))}</output>
  </form>
}
// New arrays on every render, in every list that takes a value of yours.
export const Fresh = () => {
  const [n, set] = React.useState(0)
  const rows = Array.from({ length: 6 }, (_, i) => ({ id: `${i}`, name: `Row ${i}` }))
  return <div className="flex flex-col gap-4 p-6"><GlassSoftButton onClick={() => set(n + 1)}>again {n}</GlassSoftButton>
    <GlassDataTable aria-label="T" columns={[{ accessor: 'name', header: 'Name', sortable: true }]} data={rows} selected={['1']} sort={[]} hiddenColumns={[]} onSelectedChange={() => {}} onSortChange={() => {}} />
    <GlassFilters fields={[{ value: 'name', label: 'Name', type: 'text' }]} value={[]} onValueChange={() => {}} />
    <GlassSortableList label="L" items={rows.map((r) => ({ value: r.id, label: r.name }))} onItemsChange={() => {}} />
    <GlassKanban aria-label="K" columns={[{ value: 'x', label: 'X' }]} cards={rows.map((r) => ({ value: r.id, column: 'x', label: r.name }))} onCardsChange={() => {}} />
    <GlassMultiSelect aria-label="M" options={O} value={['a']} onValueChange={() => {}} />
    <GlassTagsInput aria-label="G" value={['a']} onValueChange={() => {}} />
    <GlassDateRangePicker aria-label="R" value={['2027-05-12', '2027-05-14']} onValueChange={() => {}} />
    <RangeSlider label="S" value={NaN} onChange={() => {}} />
  </div>
}
// A long form in a <main> that scrolls, or on the page: what is required stands far above the button.
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const K = { select: () => <GlassSelect label="City" name="x" options={O} required placeholder="Choose" />, combo: () => <GlassCombobox aria-label="City" name="x" options={O} required />, multi: () => <GlassMultiSelect aria-label="City" name="x" options={O} required />, tags: () => <GlassTagsInput aria-label="City" name="x" required />, listbox: () => <GlassListbox aria-label="City" name="x" options={O} required /> , phone: () => <GlassPhoneInput aria-label="City" name="x" required /> }
export const Req = () => {
  const [where, what, kit] = new URLSearchParams(location.search).get('at').split('~'), W = K[what]
  const body = <><div className="h-[300px]" /><div data-w="" className="w-72"><W /></div><div className="h-[1800px]" /><GlassButton type="submit">Send</GlassButton><div className="h-10" /></>
  const f = <form className="p-6" onSubmit={(e) => { e.preventDefault(); window.sent = 1 }}>{body}</form>
  return where === 'main' ? <div className="flex h-dvh flex-col"><header className="h-12">Head</header><main className="min-h-0 flex-1 overflow-y-auto">{f}</main></div> : f
}
