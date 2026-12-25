// @ts-nocheck
import { useEffect, useState } from 'react'
import r3 from './r3'
import * as s1 from './scenes1'
import * as s2 from './scenes2'
import * as s3 from './scenes3'
import { all } from './parts'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassImageCropper } from '@/components/liquid-glass/glass-image-cropper'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassColorPanel, GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import * as Di from '@/components/liquid-glass/glass-dialog'
const w = window as any
w.said = []
const Icon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" /></svg>
// how: ok (server says yes in 700 ms, then the list), late (the list 50 ms after), no (rejects), never, throw, sync, opt (list first, back on failure), off (row turned off meanwhile)
const Ask = () => {
  const [rows, set] = useState(['Row 0', 'Row 1', 'Row 2', 'Row 3', 'Row 4']); const [off, setOff] = useState([]); const [there, setThere] = useState(true)
  w.setThere = setThere; w.set = set
  const del = (r) => { const how = w.how ?? 'ok', ms = w.ms ?? 700; w.said.push(r); const drop = () => set((o) => o.filter((x) => x !== r))
    if (how === 'sync') return void drop()
    if (how === 'throw') throw new Error('mine')
    if (how === 'never') return new Promise(() => {})
    if (how === 'off') setOff((o) => [...o, r])
    if (how === 'gone') setTimeout(drop, ms / 2)
    if (how === 'opt') { drop(); return new Promise((_, no) => setTimeout(() => { set((o) => [...o, r].sort()); no(new Error('no')) }, ms)) }
    return new Promise((yes, no) => setTimeout(() => { if (how === 'no') return no(new Error('no')); if (how === 'late') setTimeout(drop, 50); else drop(); yes(0) }, ms)) }
  return <div className="w-96">{there && <GlassItemGroup aria-label="x">{rows.map((r) => <GlassItem key={r} title={r} description="Some words" onClick={() => {}} disabled={off.includes(r)} swipeActions={[{ label: 'Delete', icon: <Icon />, tone: 'red', onSelect: () => del(r) }, { label: 'Pin', icon: <Icon />, onSelect: () => del(r) }]} />)}</GlassItemGroup>}<p data-under className="mt-3"><GlassButton>What stands under it</GlassButton></p></div> }
// asks first, in a dialog; w.no: the answer is Cancel
const First = () => { const [rows, set] = useState(['Row 0', 'Row 1', 'Row 2', 'Row 3']); const [ask, setAsk] = useState(null)
  return <div className="w-96"><GlassItemGroup aria-label="x">{rows.map((r) => <GlassItem key={r} title={r} description="Some words" onClick={() => {}} swipeActions={[{ label: 'Delete', icon: <Icon />, tone: 'red', onSelect: () => setAsk(r) }]} />)}</GlassItemGroup><p data-under className="mt-3"><GlassButton>What stands under it</GlassButton></p>
    <Di.GlassDialog alert open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><Di.GlassDialogContent><Di.GlassDialogTitle>Delete {ask}?</Di.GlassDialogTitle><Di.GlassDialogFooter><Di.GlassDialogClose>Cancel</Di.GlassDialogClose><Di.GlassDialogClose onClick={() => set((o) => o.filter((x) => x !== ask))}>Yes</Di.GlassDialogClose></Di.GlassDialogFooter></Di.GlassDialogContent></Di.GlassDialog></div> }
const q = () => new URLSearchParams(location.search)
const Row = () => { const c = q().get('c') ?? 'w-full'; const a = all(c); const ks = (q().get('only') ?? 'input,textarea,group,native,combobox,multi,tags,password,phone,number,color,select,otp,date,search').split(',')
  return <div className="flex w-[420px] flex-col gap-3">{ks.map((k) => <div key={k} data-h={k} className="flex w-full items-center gap-2 outline-1 outline-dashed outline-current/30">{a[k]}<GlassButton size="sm">Go</GlassButton></div>)}</div> }
const Narrow = () => { const a = all(q().get('c') ?? 'max-w-xs'); return <div className="flex flex-wrap items-start gap-6">{['select', 'search', 'otp', 'color', 'input'].map((k) => <div key={k} data-h={k} className="w-44 rounded-lg outline-1 outline-dashed outline-current/30">{a[k]}</div>)}</div> }
// a low column: nothing gets less tall
const Low = () => { const a = all(q().get('c') ?? 'w-full'); const ks = Object.keys(a).filter((k) => !['choice', 'toggle', 'filters', 'rating', 'knob', 'editable'].includes(k)); return <div className="grid w-full grid-cols-4 gap-4">{ks.map((k) => <div key={k} data-h={k} className="flex h-12 w-48 flex-col gap-2 overflow-y-auto">{a[k]}{a[k]}<p className="h-20 shrink-0">x</p></div>)}</div> }
const more = (c) => ({ cropper: <GlassImageCropper src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'/%3E" className={c} />, audio: <GlassAudioPlayer src="" title="Song" className={c} />, voice: <GlassAudioPlayer src="" variant="compact" className={c} />, panel: <GlassColorPanel defaultValue="#ff8d28" className={c} />, emoji: <GlassEmojiPanel className={c} />, pages: <GlassPagination total={118} pageSize={10} className={c} />, soft: <GlassNativeSelect variant="soft" aria-label="x" options={[{ value: 'a', label: 'A choice with very many words in it' }]} className={c} />, swatch: <GlassColorPicker showValue={false} defaultValue="#ff8d28" className={c} /> })
const More = () => { const a = more(q().get('c') ?? 'max-w-xs'), way = q().get('way'); return <div className="flex w-full flex-col gap-3">{Object.keys(a).map((k) => <div key={k} data-h={k} className={way === 'row' ? 'flex w-full items-center gap-2' : way === 'narrow' ? 'w-44' : 'w-full'}>{a[k]}{way === 'row' && <GlassButton size="sm">Go</GlassButton>}</div>)}</div> }
const Fit = () => <div className="flex w-full flex-col items-start gap-6"><GlassSlideToConfirm onConfirm={() => {}} className="w-fit">Slide to pay</GlassSlideToConfirm><GlassPagination total={118} pageSize={10} className="w-fit" /><GlassStepper className="w-fit" defaultValue="b" steps={[{ value: 'a', label: 'Address' }, { value: 'b', label: 'Payment' }]} /><GlassTabBar aria-label="t" className="w-fit" items={['Home', 'Trips', 'You'].map((l) => ({ value: l, label: l, icon: <Icon /> }))} /><GlassBreadcrumb className="w-fit"><GlassBreadcrumbItem href="#">Home</GlassBreadcrumbItem><GlassBreadcrumbItem>Library</GlassBreadcrumbItem></GlassBreadcrumb><div className="flex w-[480px] items-center gap-3"><p className="text-sm">The night you come and the one after which you leave, in one field</p>{all('').range}</div></div>
export default { fit: Fit, ...r3, ...s1, ...s2, ...s3, ask: Ask, first: First, row: Row, narrow: Narrow, low: Low, more: More }
