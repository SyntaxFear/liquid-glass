// @ts-nocheck
import { GlassSortableList, GlassSortableGroup } from '@/components/liquid-glass/glass-sortable-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassItemGroup } from '@/components/liquid-glass/glass-item'
const A = [{ value: 'a', label: 'Tea' }, { value: 'b', label: 'Milk' }]
const C = ({ t, children }) => <div data-c={t}><p className="mb-1 text-xs opacity-60">{t}</p>{children}</div>
const empty = () => <div className="grid w-full grid-cols-2 gap-x-6 gap-y-8">{['', 'max-h-96', 'max-h-96 min-h-13', 'h-40'].map((c) => <C key={c} t={'Sortable List ' + c}><GlassSortableList aria-label="x" defaultItems={[]} empty="Nothing here yet" className={c} /></C>)}<C t="group, max-h-96"><GlassSortableGroup defaultLists={{ a: A, b: [] }}><div className="flex gap-4"><GlassSortableList name="a" aria-label="a" className="max-h-96" /><GlassSortableList name="b" aria-label="b" empty="Drop one here" className="max-h-96" /></div></GlassSortableGroup></C><C t="Listbox max-h-96"><GlassListbox aria-label="l" options={[]} empty="Nothing here yet" className="max-h-96" /></C><C t="Tree max-h-96"><GlassTreeView aria-label="l" items={[]} empty="Nothing here yet" className="max-h-96" /></C></div>
export default { empty }
