import { useState, startTransition, useRef } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTable } from '@/components/liquid-glass/glass-table'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const w = window as any
const S = ({ n, children, c = 'flex items-center gap-4', width = 420 }: any) => <section data-s={n} style={{ width }} className={c}>{children}</section>
const long = 'Send me a message about every change'
export function Squeeze() { const o = [{ value: 'a', label: 'Monthly' }, { value: 'b', label: 'Yearly' }]
  return <div className="flex flex-col gap-8 p-5">
  <S n="full input + switch"><GlassInput className="w-full" aria-label="x" /><Switch label="Notifications" /></S>
  <S n="flex-1 input + switch"><GlassInput className="min-w-0 flex-1" aria-label="x" /><Switch label="Notifications" /></S>
  <S n="full input + checkbox"><GlassInput className="w-full" aria-label="x" /><Checkbox label="Remember me" /></S>
  <S n="w-full div + checkbox"><div className="h-8 w-full bg-red-200" /><Checkbox label="Remember me" /></S>
  <S n="long text + switch"><p>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do.</p><Switch label="Notifications" /></S>
  <S n="long text + checkbox"><p>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do.</p><Checkbox label="Remember me" /></S>
  <S n="text + radio"><p>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do.</p><RadioGroup label="Billing" options={o} /></S>
  <S n="input + select"><GlassInput className="w-full" aria-label="x" /><GlassSelect label="Department" placeholder="All" options={o} /></S>
  <S n="grid 1fr_auto" c="grid grid-cols-[1fr_auto] gap-4"><p>A long sentence that tells what is to come and takes more than one line of this row, as such.</p><Checkbox label="Remember me" /></S>
  <S n="grid 1fr 1fr" c="grid grid-cols-2 gap-4" width={240}><Checkbox label="Notifications" /><Checkbox label="Advertisements" /></S>
  <S n="slider + switch"><RangeSlider label="Volume" /><Switch label="Notifications" /></S>
  <S n="radio row" c="flex" width={260}><RadioGroup label={null} direction="horizontal" options={[...o, { value: 'c', label: 'Sometimes' }, { value: 'd', label: 'Never' }]} /></S>
  <S n="four checks in a row" width={330}>{['Breakfast', 'Lunch', 'Dinner', 'Midnight'].map((l) => <Checkbox key={l} label={l} />)}</S>
  <S n="fields in a row"><GlassField><GlassFieldLabel>Organisation</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassField className="w-24"><GlassFieldLabel>Postcode</GlassFieldLabel><GlassInput className="w-full" /></GlassField></S>
  <S n="horizontal field" width={260}><GlassField orientation="horizontal"><GlassFieldLabel>Notifications</GlassFieldLabel><GlassFieldHint>Messages and advertisements</GlassFieldHint><GlassSelect label="x" placeholder="Everybody" options={o} /></GlassField></S>
  <S n="progress" c="" width={120}><Progress label="Uploading photographs" value={20} /></S>
  <S n="table" c="block"><table className="w-full"><tbody><tr><td><Checkbox label="Remember me" /></td><td>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do, always and everywhere.</td></tr></tbody></table></S>
  <S n="table switch" c="block"><table className="w-full"><tbody><tr><td>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do, always and everywhere.</td><td><Switch label="Notifications" /></td></tr></tbody></table></S>
  <S n="fit field" c="flex"><p>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do.</p><GlassField className="w-fit"><GlassFieldLabel>Department</GlassFieldLabel><Switch label="" /></GlassField></S>
  <S n="w-min" c="w-min" width="min-content"><Checkbox label="Remember me" /></S>
  <S n="long both"><p>{long}, {long}</p><Switch label={long} /></S>
  </div> }
export function Null() { return <div className="flex w-72 flex-col gap-4 p-5"><Checkbox label="A" checked={null as any} /><Switch label="B" checked={null as any} /><RangeSlider label="C" value={null as any} /><Checkbox label="D" checked={null as any} onChange={() => {}} /></div> }
export function Foot2() { return <div className="p-5"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle>
  <GlassDialogFooter><GlassSoftButton size="sm">Small</GlassSoftButton><GlassButton size="sm">Glass</GlassButton></GlassDialogFooter>
  <GlassDialogFooter stack><GlassDialogClose>Later</GlassDialogClose><a href="#x" className="text-center text-sm underline">Learn more</a></GlassDialogFooter>
  <GlassDialogFooter stack><GlassDialogClose>Later</GlassDialogClose><button className="text-sm underline">Forgot it?</button></GlassDialogFooter>
  <GlassDialogFooter><a href="#x" className="text-sm underline">Learn more</a><GlassDialogClose>Later</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> }
export function Side() { const c = new URLSearchParams(location.search).get('at')!; return <div className="p-5"><GlassSheet defaultOpen side="right"><GlassSheetContent className={c.replaceAll('_', ' ')}><GlassSheetTitle>Cart</GlassSheetTitle></GlassSheetContent></GlassSheet><i className="m-4 my-4 m-0 my-0 sm:mt-16 sm:my-16 mb-16 mt-auto my-auto h-96 mt-16! m-6 mt-4 rounded-none" /></div> }
export function Slides() { return <div className="flex flex-col gap-4 p-5">{(['sm', 'md', 'lg', 'xl'] as any[]).map((s) => ['Slide to pay', 'Slide to confirm the order', 'Nach rechts schieben, um die Bestellung aufzugeben'].map((l) => <div key={s + l} data-s={s + ' ' + l.slice(0, 18)}><GlassSlideToConfirm size={s} pendingLabel="Placing your order" successLabel="Order placed, thank you" onConfirm={() => new Promise((ok) => setTimeout(ok, 1500))}>{l}</GlassSlideToConfirm></div>))}</div> }
export function Soft() { return <div className="flex gap-4 p-5"><GlassSoftButton className="hover:bg-red-500">One</GlassSoftButton><GlassSoftButton className="bg-red-200 hover:bg-red-500">Two</GlassSoftButton></div> }
export function Fill() { const [n, set] = useState(0); return <div className="w-80 p-5"><button onClick={() => set(n + 1)}>add</button><button onClick={() => set(Math.max(0, n - 1))}>less</button><GlassItemGroup>{Array.from({ length: n }, (_, i) => <GlassItem key={i} title={'Row ' + i} description="words" />)}</GlassItemGroup></div> }
export function Media() { return <div className="w-96 p-5"><GlassItemGroup>
  <GlassItem title="Check" media={<Checkbox label="" checked={false} />} onClick={() => { w.row = 1 }} /><GlassItem title="Switch" media={<Switch label="" />} onClick={() => { w.row = 2 }} /><GlassItem title="Radio" media={<RadioGroup label={null} options={[{ value: 'z', label: '' }]} />} onClick={() => { w.row = 3 }} />
  <GlassItem title="Off" disabled media={<Checkbox label="" checked={false} />} onClick={() => { w.row = 4 }} /></GlassItemGroup></div> }
export function Narrow() { const { search } = location; const W = new URLSearchParams(search).get('at')!; return <div className="flex flex-col gap-3 p-5" style={{ width: +W + 40 }}>{(['sm', 'md', 'lg', 'xl'] as any[]).map((s) => ['Slide to confirm the order', 'Nach rechts schieben, um die Bestellung aufzugeben'].map((l) => <GlassSlideToConfirm key={s + l} size={s} pendingLabel="Placing your order now" successLabel="Order placed, thank you" onConfirm={() => new Promise((ok) => setTimeout(ok, 2500))}>{l}</GlassSlideToConfirm>))}</div> }
export function Short() { return <div className="flex flex-col gap-4 p-5">{['Postcode', 'Quantity', 'Currency', 'Country', 'Security code', 'Department', 'Apartment'].map((l) => <div key={l} className="flex items-start gap-3">{['w-20', 'w-24', 'w-28', 'w-32'].map((c) => <GlassField key={c} className={c}><GlassFieldLabel>{l}</GlassFieldLabel><GlassInput className="w-full" /></GlassField>)}</div>)}</div> }
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
export function Real() { return <div className="flex w-[560px] flex-col gap-6 rounded-3xl p-6"><div className="flex items-center gap-4"><GlassInput className="w-full" placeholder="Search bookings" aria-label="Search" /><Switch label="Archived" /></div><div className="flex items-center gap-6"><p className="text-sm">We send you one message in the morning with everything that has changed since the day before, and no other until the next.</p><Switch label="Notifications" checked /></div><table className="w-full text-sm"><tbody>{['The walk through the old town begins at the clock tower and ends by the river, with lunch', 'Bring good shoes and a coat, for in the mountains it is cold in the evening even in summer'].map((t) => <tr key={t}><td className="pr-4"><Checkbox label="Confirmed" /></td><td className="py-2">{t}</td></tr>)}</tbody></table><div className="flex gap-3"><GlassField><GlassFieldLabel>City</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassField className="w-24"><GlassFieldLabel>Postcode</GlassFieldLabel><GlassInput className="w-full" /></GlassField></div></div> }
export function Hov() { return <div className="flex flex-col items-start gap-4 p-5">{[<GlassSoftButton key="1">quiet</GlassSoftButton>, <GlassSoftButton key="2" variant="destructive">destr</GlassSoftButton>, <GlassSoftButton key="3" disabled>off</GlassSoftButton>, <GlassSoftButton key="4" className="bg-red-500 hover:bg-red-600">mine</GlassSoftButton>, <div key="5" data-glass-tone="dark"><GlassSoftButton variant="destructive">toned</GlassSoftButton></div>]}</div> }
