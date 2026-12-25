import { useEffect, useRef, useState } from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassChoiceCardGroup, GlassChoiceCard } from '@/components/liquid-glass/glass-choice-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const W: any = window, Q = new URLSearchParams(location.search)
const wait = (n: number) => new Promise((r) => setTimeout(r, n))
/** What a query library gives: fresh objects at every fetch, an answer written by hand first, and put back if the server says no. */
function useServer<T>(start: T, key: string) {
  const db = useRef(start), [data, set] = useState<T>(start)
  W.db ??= {}; W.db[key] = db; W.shown ??= {}; W.shown[key] = data
  useEffect(() => { W.sets ??= {}; W.sets[key] = (f: any) => { db.current = f(structuredClone(db.current)); set(structuredClone(db.current)) }; const ms = Number(Q.get('poll') ?? 0); if (!ms) return; const t = setInterval(() => set(structuredClone(db.current)), ms); return () => clearInterval(t) }, [])
  const mutate = async (next: T) => { const was = data; set(next); W.told ??= {}; (W.told[key] ??= []).push(next); await wait(Number(Q.get('lag') ?? 500)); if (Q.has('no')) { set(was); W.refused = (W.refused ?? 0) + 1 } else db.current = next }
  return [data, mutate] as const
}
const L = (n: number) => Array.from({ length: n }, (_, i) => ({ value: 'v' + (i + 1), label: 'Row ' + (i + 1) }))
export function Sort() { const [d, m] = useServer(L(6), 'sort'); return <div className="p-6"><GlassSortableList aria-label="S" items={d} onItemsChange={m} className="w-72" handle={false as any} /></div> }
export function Board() { const [d, m] = useServer(['a', 'b', 'c', 'd', 'e'].map((v, i) => ({ value: v, label: 'Card ' + v, column: i < 3 ? 'x' : 'y' })), 'cards'); return <div className="p-6"><GlassKanban aria-label="B" columns={[{ value: 'x', label: 'X' }, { value: 'y', label: 'Y' }]} cards={d} onCardsChange={m as any} className="h-96" /></div> }
export function Tree() { const [d, m] = useServer<any[]>([{ value: 'f', label: 'Folder', children: [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }] }, { value: 'c', label: 'Gamma' }, { value: 'd', label: 'Delta' }], 'tree')
  const move = (v: string, to: any) => { const c: any[] = structuredClone(d); let it: any; const out = (l: any[]) => { const i = l.findIndex((x) => x.value === v); if (i >= 0) [it] = l.splice(i, 1); else l.forEach((x) => x.children && out(x.children)) }; out(c); const find = (l: any[]): any => l.find((x) => x.value === to.parent) ?? l.map((x) => x.children && find(x.children)).find(Boolean); (to.parent ? find(c).children : c).splice(to.index, 0, it); m(c) }
  return <div className="p-6"><GlassTreeView aria-label="T" items={d} defaultExpanded={['f']} onMove={move} onRename={() => {}} className="w-64" /></div> }
export function Cal() { const [d, m] = useServer<any[]>([{ value: 'a', label: 'Alpha', start: '2026-10-13T09:00', end: '2026-10-13T10:00' }, { value: 'b', label: 'Beta', start: '2026-10-14T09:00', end: '2026-10-14T10:00' }], 'cal'); return <div className="p-6"><GlassEventCalendar events={d} onEventsChange={m as any} now="2026-10-14T10:24" weekStartsOn={1} hourCycle={24} onCreate={(s: any) => ({ value: 'n', label: 'New', ...s })} /></div> }
export function Rows() { const [d, m] = useServer(Array.from({ length: 30 }, (_, i) => ({ id: 'r' + i, name: 'Name ' + i, n: i })), 'rows'); const [sel, setSel] = useState<string[]>([]); W.sel = sel
  return <div className="flex flex-col gap-6 p-6"><GlassDataTable aria-label="R" data={d} pageSize={6} selectable filterable selected={sel} onSelectedChange={setSel as any} columns={[{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'n', header: 'N', sortable: true }, { id: 'x', header: '', cell: (r: any) => <div className="flex gap-2"><GlassMenu><GlassMenuTrigger size="sm">{'more ' + r.n}</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { W.did = r.id }}>Edit</GlassMenuItem><GlassMenuItem onSelect={() => m(d.filter((x) => x.id !== r.id))}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog><GlassDialogTrigger>{'open ' + r.n}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{'About ' + r.name}</GlassDialogTitle><GlassInput aria-label="note" /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> }] as any} selectionActions={() => <GlassButton>Go</GlassButton>} /></div> }
export function Items() { const [d, m] = useServer(L(5), 'items'); return <div className="w-96 p-6"><GlassItemGroup aria-label="I">{d.map((r) => <GlassItem key={r.value} title={r.label} onClick={() => { W.did = r.value }} swipeActions={[{ label: 'Archive', removes: true, onSelect: () => (Q.has('ret') ? m(d.filter((x) => x.value !== r.value)) : void m(d.filter((x) => x.value !== r.value))) as any }, { label: 'Pin', onSelect: () => { W.did = 'pin ' + r.value } }]} actions={<GlassPopconfirm title={'Delete ' + r.label + '?'} confirmLabel="Yes" onConfirm={() => m(d.filter((x) => x.value !== r.value))}>{'del ' + r.label}</GlassPopconfirm>} />)}</GlassItemGroup><button>after</button></div> }
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
/** One record, each control writes to the server; answered `no`, each has to stand where it stood. */
export function Record_() {
  const [d, m] = useServer<any>({ name: 'Mina', on: true, ok: false, radio: 'a', vol: 30, stars: 3, pin: false, tags: ['sea'], tab: 'a', kind: 'a', list: 'a', num: 4, many: ['a'], day: '2026-10-16', card: 'a', step: 1 }, 'rec')
  const s = (k: string) => (v: any) => { m({ ...d, [k]: v }) }
  return <form className="grid max-w-3xl grid-cols-2 items-start gap-4 p-6">
    <GlassEditableText label="Name" value={d.name} onSave={s('name')} />
    <Switch label="on" name="on" checked={d.on} onChange={s('on')} /><Checkbox label="ok" name="ok" checked={d.ok} onChange={s('ok')} /><RadioGroup label="radio" name="radio" options={o} value={d.radio} onChange={s('radio')} /><RangeSlider label="vol" name="vol" value={d.vol} onChange={s('vol')} />
    <GlassRating aria-label="stars" name="stars" value={d.stars} onValueChange={s('stars')} /><GlassToggle pressed={d.pin} onPressedChange={s('pin')}>pin</GlassToggle><GlassTagsInput aria-label="tags" name="tags" value={d.tags} onValueChange={s('tags')} />
    <GlassTabs aria-label="tab" name="tab" options={o} value={d.tab} onValueChange={s('tab')} /><GlassSelect label="kind" name="kind" options={o} value={d.kind} onValueChange={s('kind')} /><GlassListbox aria-label="list" name="list" options={o} value={d.list} onValueChange={s('list')} className="w-60" />
    <GlassNumberInput aria-label="num" name="num" value={d.num} onValueChange={s('num')} /><GlassMultiSelect aria-label="many" name="many" options={o} value={d.many} onValueChange={s('many')} /><GlassDatePicker aria-label="day" name="day" value={d.day} onValueChange={s('day')} />
    <GlassChoiceCardGroup aria-label="card" name="card" value={d.card} onValueChange={s('card')}>{o.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={'c ' + x.label} />)}</GlassChoiceCardGroup>
  </form>
}
