import { useState } from 'react'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
const w = globalThis as any
function useLate(name: string, first: string[] = [], rule: (v: string[], was: string[]) => string[] | null = (v) => v, ms = 200) {
  const [v, set] = useState<string[]>(first); (w.v ??= {})[name] = v
  return [v, (next: any) => { ((w.told ??= {})[name] ??= []).push([...next]); const go = () => set((was) => rule([...next], was) ?? was); ms ? setTimeout(go, ms) : go() }] as const
}
const names = ['Anna', 'Boris', 'Clara', 'David']
const rows = names.map((n) => ({ id: n, name: n }))
const opts = names.map((n) => ({ value: n, label: n }))
export function Table() { const [v, set] = useLate('x'); return <GlassDataTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }]} data={rows} selectable selected={v as any} onSelectedChange={set} /> }
export function Multi() { const [v, set] = useLate('x'); return <GlassMultiSelect aria-label="T" options={opts} value={v as any} onValueChange={set} className="w-80" /> }
export function List() { const [v, set] = useLate('x'); return <GlassListbox aria-label="T" multiple options={opts} value={v as any} onValueChange={set as any} className="h-60" /> }
export function Toggle() { const [v, set] = useLate('x'); return <GlassToggleGroup aria-label="T" multiple value={v as any} onValueChange={set as any}>{names.map((n) => <GlassToggleGroupItem key={n} value={n}>{n}</GlassToggleGroupItem>)}</GlassToggleGroup> }
export function Cards() { const [v, set] = useLate('x'); return <GlassChoiceCardGroup aria-label="T" multiple value={v as any} onValueChange={set as any}>{names.map((n) => <GlassChoiceCard key={n} value={n} title={n} />)}</GlassChoiceCardGroup> }
export function Tree() { const [v, set] = useLate('x'); return <GlassTreeView aria-label="T" multiple checkboxes items={opts as any} value={v as any} onValueChange={set as any} /> }
export function Transfer() { const [v, set] = useLate('x'); return <GlassTransferList aria-label="T" options={opts} value={v as any} onValueChange={set as any} /> }
export function Acc() { const [v, set] = useLate('x'); return <GlassAccordion value={v as any} multiple onValueChange={set as any}>{names.map((n) => <GlassAccordionItem key={n} value={n}><GlassAccordionTrigger>{n}</GlassAccordionTrigger><GlassAccordionContent>words of {n}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion> }
const D: any[] = [{ id: 'travel', name: 'Travel', children: [{ id: 'trains', name: 'Trains' }, { id: 'taxis', name: 'Taxis' }] }, { id: 'stay', name: 'Stay', children: [{ id: 'lisbon', name: 'Lisbon' }] }, { id: 'gifts', name: 'Gifts' }, { id: 'food', name: 'Food' }]
const T = ({ open, tick }: any) => <GlassTreeTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }] as any} data={D} selectable selected={tick[0]} onSelectedChange={tick[1]} expanded={open[0]} onExpandedChange={open[1]} />
export const Slow = () => <T open={useLate('open')} tick={useLate('tick')} />
export const Prompt = () => <T open={useLate('open', [], (v) => v, 0)} tick={useLate('tick', [], (v) => v, 0)} />
/** One branch at a time, at most two ticks, in an order of its own. */
export const Rules = () => <T open={useLate('open', [], (v) => v.slice(-1), 0)} tick={useLate('tick', [], (v) => (v.length > 2 ? null : [...v].reverse()), 0)} />
export const RulesSlow = () => <T open={useLate('open', [], (v) => v.slice(-1), 150)} tick={useLate('tick', [], (v) => (v.includes('gifts') ? null : v), 150)} />
