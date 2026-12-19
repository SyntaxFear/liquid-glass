import { useState } from 'react'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassColorPicker, GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { Combobox, ComboboxInput } from '@ui-sdk/react/combobox'
import { GlassFieldList, useFieldOptions } from '@/components/liquid-glass/glass-field-list'
import { GlassInputGroup, GlassInputGroupText, INPUT_TEXT } from '@/components/liquid-glass/glass-input-group'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass/glass-popup'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
const W = window as any
W.log = []
const log = (n: string) => (...a: any[]) => { W.log.push([n, a[0]]) }
const abc = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'].map((l) => ({ value: l.toLowerCase(), label: l }))
function Own({ fixed }: { fixed?: boolean }) {
  const popup = useGlassPopup()
  return <Menu><MenuTrigger data-glass-host className="rounded-full px-5 h-12 bg-white/60 dark:bg-white/10"><GlassPopupAnchor popup={popup} />Options</MenuTrigger>
    <MenuContent data-glass-popup data-glass-skip sideOffset={12} className="rounded-3xl p-1.5"><GlassPopupSurface popup={popup} />
      <div {...(fixed ? { 'data-glass-list': '' } : { role: 'menu' })}><MenuItem onSelect={log('own')} style={{ '--glass-i': 0 } as any}>Rename</MenuItem><MenuItem style={{ '--glass-i': 1 } as any}>Duplicate</MenuItem></div></MenuContent></Menu>
}
function Ticker() {
  const list = useFieldOptions(abc)
  return <Combobox {...list.root} name="ticker"><GlassFieldList query={list.query} onRetry={list.reload}><GlassInputGroup {...list.field}><GlassInputGroupText>NYSE</GlassInputGroupText><ComboboxInput {...list.input} aria-label="Ticker" className={`h-full flex-1 ${INPUT_TEXT}`} /></GlassInputGroup></GlassFieldList></Combobox>
}
export const scenes: Record<string, () => any> = {
  form: () => { const [out, set] = useState(''); return <form id="f" className="flex w-80 flex-col gap-3" onSubmit={(e) => { e.preventDefault(); set(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassSelect label="Sel" name="sel" defaultValue="beta" options={[abc[0], { ...abc[1] }, { ...abc[2], disabled: true }, abc[3], { value: 'node', label: <b>Quark</b> }]} search="Find" onValueChange={log('sel')} />
    <GlassNativeSelect aria-label="Nat" name="nat" placeholder="None" options={abc} onValueChange={log('nat')} />
    <GlassCombobox aria-label="Com" name="com" options={abc.map((o) => ({ ...o, trailing: 'T' + o.value[0] }))} defaultValue="alpha" onValueChange={log('com')} />
    <GlassMultiSelect aria-label="Mul" name="mul" options={abc} defaultValue={['alpha', 'beta']} onValueChange={log('mul')} />
    <GlassListbox aria-label="Lis" name="lis" options={abc} multiple defaultValue={['alpha']} onValueChange={log('lis')} />
    <GlassTreeView aria-label="Tre" {...({ name: 'tre' } as any)} defaultValue="alpha" items={abc} />
    <RangeSlider label="Sli" name="sli" onChange={log('sli')} />
    <GlassKnob label="Kno" name="kno" defaultValue={30} step={10} marks={[25]} onValueChange={log('kno')} onValueCommit={log('kno!')} />
    <GlassColorPicker aria-label="Col" name="col" onValueChange={log('col')} onValueCommit={log('col!')} />
    <GlassRating aria-label="Rat" name="rat" onValueChange={log('rat')} />
    <GlassDatePicker aria-label="Dat" name="dat" onValueChange={log('dat')} />
    <Ticker />
    <button>Go</button><button type="reset">Re</button><output>{out}</output></form> },
  panel: () => <GlassColorPanel defaultValue="#ff0000" onValueChange={log('col')} onValueCommit={log('col!')} swatches={['#34c759', { value: '#0000ff', label: 'Blau' }]} />,
  cal: () => <div className="flex flex-col gap-4"><GlassCalendar aria-label="One" defaultValue="2026-10-16" min="2026-09-10" max="2027-02-03" unavailable="2026-10-20" onValueChange={log('cal')} marks={[{ date: '2026-10-17', label: 'Rent' }]} weekNumbers /></div>,
  tree: () => <GlassTreeView aria-label="T" onValueChange={log('tree')} defaultExpanded={[]} items={[{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }, { value: 'b', label: 'B', children: [{ value: 'b1', label: 'B1' }] }, { value: 'c', label: 'C', children: [] }]} />,
  dates: () => <div className="flex w-80 flex-col gap-4"><GlassDatePicker aria-label="Dat" defaultValue="2026-10-16" onValueChange={log('dat')} locale="en-GB" /><GlassDatePicker aria-label="Tim" withTime onValueChange={log('tim')} locale="en-GB" /></div>,
  react: () => <div className="pt-40"><GlassReactionBar onValueChange={log('re')} /><GlassEmojiPicker aria-label="E" onEmojiSelect={log('em')} /></div>,
  own: () => <Own />, own2: () => <Own fixed />,
  times: () => <div className="flex w-80 flex-col gap-4"><GlassTimePicker aria-label="T" defaultValue="09:00" /><GlassDateRangePicker aria-label="R" defaultValue={['2026-10-16', '2026-10-18']} /></div>,
  knobs: () => <div className="flex gap-4"><GlassKnob label="K" min={0} max={100} step={10} defaultValue={50} marks={[25, 60]} onValueChange={log('k')} /><GlassKnob label="C" value={40} onValueChange={log('c')} /></div>,
  rate: () => <><GlassRating readOnly value={4.3} count={128} aria-label="Hotel" /><GlassRating aria-label="R" defaultValue={2} onValueChange={log('r')} /></>,
  custom: () => <GlassCombobox aria-label="Com" allowCustom options={abc} onValueChange={log('com')} />,
}
