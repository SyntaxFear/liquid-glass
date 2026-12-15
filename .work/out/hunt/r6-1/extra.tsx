import { Fragment, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import * as Di from '@/components/liquid-glass/glass-dialog'
import * as Pop from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassToolbar } from '@/components/liquid-glass/glass-toolbar'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const X = <i>x</i>
const Row = ({ x, s, ...r }: any) => <GlassItem title={'Row ' + x} description="more" {...r} swipeActions={[
  { icon: X, label: 'Delete', tone: 'red', onSelect: () => { say('del', x); s((l: any) => l.filter((y: any) => y !== x)) } },
  { icon: X, label: 'Fail', removes: true, onSelect: () => new Promise((_, no) => setTimeout(() => no(new Error('server')), 300)) },
  { icon: X, label: 'Pin', onSelect: () => say('pin', x) } ]} />
const start = ['a', 'b', 'c', 'd']
const use = (init: any = start) => { const [r, s] = useState<any>(init); w.set = s; return [r, s] as const }
const G = (p: any) => <GlassItemGroup aria-label="l" className="w-80" {...p} />
export default {
  plain: () => { const [r, s] = use(); return <><G>{r.map((x: any) => <Row key={x} x={x} s={s} />)}</G><p id="under">under</p></> },
  wrapped: () => { const [r, s] = use(); return <><G>{r.map((x: any) => <div key={x} data-wrap=""><Row x={x} s={s} /></div>)}</G><p id="under">under</p></> },
  frag: () => { const [r, s] = use(); return <><G>{r.map((x: any) => <Fragment key={x}><Row x={x} s={s} />{x === 'b' && <li data-note="">note of b</li>}</Fragment>)}</G><p id="under">under</p></> },
  alone: () => { const [r, s] = use(['a']); return <><G>{r.length ? r.map((x: any) => <Row key={x} x={x} s={s} />) : <li data-empty="">Nothing here</li>}</G><p id="under">under</p></> },
  portal: () => { const [r, s] = use(); const [on, setOn] = useState(true); const [host, setHost] = useState<any>(null); w.on = setOn; return <><div ref={setHost} id="host" className="w-80" />{on && host && createPortal(<G>{r.map((x: any) => <Row key={x} x={x} s={s} />)}</G>, host)}</> },
  bareportal: () => { const [r, s] = use(); const [on, setOn] = useState(true); const [host, setHost] = useState<any>(null); w.on = setOn; return <><div ref={setHost} id="host" className="w-80" />{on && host && createPortal(r.map((x: any) => <Row key={x} x={x} s={s} />), host)}</> },
  two: () => { const [r, s] = use(); const [p, sp] = useState<string[]>([]); const row = (x: any) => <GlassItem key={x} title={'Row ' + x} swipeActions={[{ icon: X, label: 'Move', onSelect: () => { if (p.includes(x)) { sp(p.filter((y) => y !== x)); s([...r, x]) } else { sp([...p, x]); s(r.filter((y: any) => y !== x)) } } }]} />; return <><G aria-label="p">{p.map(row)}</G><G>{r.map(row)}</G></> },
  swin: () => <GlassFloatingWindow title="W" defaultOpen onOpenChange={(o: any) => say('win', o)}><form method="dialog" onSubmit={() => say('submit', 1)}><GlassInput name="n" aria-label="n" required /><button>Save</button></form></GlassFloatingWindow>,
  dwin: () => <Di.GlassDialog defaultOpen onOpenChange={(o) => say('dlg', o)}><Di.GlassDialogContent><Di.GlassDialogTitle>D</Di.GlassDialogTitle><div className="relative h-60"><GlassFloatingWindow inline title="W" defaultOpen onOpenChange={(o: any) => say('win', o)}><form method="dialog" onSubmit={() => say('submit', 1)}><input name="n" aria-label="n" /><button>Save</button></form></GlassFloatingWindow></div></Di.GlassDialogContent></Di.GlassDialog>,
  sel: () => { const [n, s] = useState(60); w.more = () => s((x) => x + 20); return <GlassSelect label="S" defaultValue="v1" options={Array.from({ length: n }, (_, i) => ({ value: 'v' + i, label: 'Option ' + i }))} /> },
  combo: () => { const [n, s] = useState(60); w.more = () => s((x) => x + 20); return <GlassCombobox aria-label="S" defaultValue="v1" options={Array.from({ length: n }, (_, i) => ({ value: 'v' + i, label: 'Option ' + i }))} /> },
  crumb: () => { const [o, s] = useState(false); w.show = () => s(true); return <div className={o ? '' : 'hidden'}><div style={{ width: 260 }}>{['', 'w-fit'].map((c) => <GlassBreadcrumb key={c} className={c}>{['Home', 'A long level name', 'Another long level', 'Last one here'].map((x) => <GlassBreadcrumbItem key={x} href="#">{x}</GlassBreadcrumbItem>)}</GlassBreadcrumb>)}</div></div> },
  offg: () => { const [d, s] = useState(true); w.set = s; const G2 = GlassButtonGroup as any, B = GlassButtonGroupItem as any, T = GlassToggleGroup as any, I = GlassToggleGroupItem as any; return <div className="grid gap-4">
    <G2 data-k="group" aria-label="g" disabled={d}><B>One</B><B>Two</B></G2>
    <G2 data-k="group one item off" aria-label="g"><B disabled={d}>One</B><B>Two</B></G2>
    <T data-k="toggle" aria-label="g" disabled={d} defaultValue="a"><I value="a">One</I><I value="b">Two</I></T>
    <GlassToolbar data-k="toolbar" aria-label="t" disabled={d} {...({} as any)}><T aria-label="g" disabled={d} defaultValue="a"><I value="a">One</I><I value="b">Two</I></T><G2 aria-label="h"><B>Three</B><B disabled>Four</B></G2></GlassToolbar>
    <fieldset disabled={d} data-k="fieldset"><G2 aria-label="g"><B>One</B><B>Two</B></G2></fieldset>
  </div> },
  pairs: () => <div className="grid gap-6">{['', 'flex-1', 'min-w-0 flex-1', 'grow', 'w-full'].map((c) => <Fragment key={c}>
    <div data-pair={c + ' date+time'} className="flex gap-3" style={{ width: 326 }}><GlassDatePicker aria-label="d" className={c} /><GlassTimePicker aria-label="t" className={c} /></div>
    <div data-pair={c + ' date+date'} className="flex gap-3" style={{ width: 326 }}><GlassDatePicker aria-label="d" className={c} /><GlassDatePicker aria-label="t" className={c} /></div>
    <div data-pair={c + ' select+select'} className="flex gap-3" style={{ width: 326 }}><GlassSelect label="A" className={c} options={[{ value: 'a', label: 'Aa' }]} /><GlassSelect label="B" className={c} options={[{ value: 'a', label: 'Aa' }]} /></div>
    <div data-pair={c + ' select+input'} className="flex gap-3" style={{ width: 326 }}><GlassSelect label="A" className={c} options={[{ value: 'a', label: 'Aa' }]} /><GlassInput aria-label="i" className={c} /></div>
    <div data-pair={c + ' three dates 560'} className="flex gap-3" style={{ width: 560 }}><GlassDatePicker aria-label="d" className={c} /><GlassDatePicker aria-label="d" className={c} /><GlassDatePicker aria-label="t" className={c} /></div>
    <div data-pair={c + ' two dates 560'} className="flex gap-3" style={{ width: 560 }}><GlassDatePicker aria-label="d" className={c} /><GlassDatePicker aria-label="t" className={c} /></div>
  </Fragment>)}</div>,
  crumbs: () => <div className="grid gap-4">{(['plain', 'glass'] as any[]).map((v) => ['', 'w-fit', 'max-w-full', 'w-auto', 'sm:w-fit', 'mx-auto w-fit'].map((c) => <div key={v + c} data-crumbs={v + ' ' + c} style={{ width: 260 }}><GlassBreadcrumb variant={v} className={c}>{['Home', 'A long level name', 'Another long level', 'Last one here'].map((x) => <GlassBreadcrumbItem key={x} href="#">{x}</GlassBreadcrumbItem>)}</GlassBreadcrumb></div>))}</div>,
  tags: () => <GlassTagsInput aria-label="S" options={Array.from({ length: 60 }, (_, i) => 'Option ' + i) as any} suggestions={Array.from({ length: 60 }, (_, i) => 'Option ' + i) as any} {...({} as any)} />,
  multi: () => <GlassMultiSelect aria-label="S" options={Array.from({ length: 60 }, (_, i) => ({ value: 'v' + i, label: 'Option ' + i }))} />,
} as Record<string, any>
