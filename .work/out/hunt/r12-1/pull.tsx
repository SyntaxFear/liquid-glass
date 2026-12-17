// @ts-nocheck
import { THINGS } from './big'
import * as H from '@/components/liquid-glass/glass-sheet'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const w = window as any, q = new URLSearchParams(location.search), [side, what] = q.get('at').split('|')
const O = ['One', 'Two', 'Three', 'Four'].map((label, n) => ({ value: 'v' + n, label }))
const X = { ...THINGS, early: () => <THINGS.calendar className="h-[26rem]" from="09:00" to="20:00" />, edges: () => <THINGS.table resizable />, long: () => <GlassSortableList aria-label="s" handle={false} defaultItems={Array.from({ length: 30 }, (_, n) => ({ value: 'x' + n, label: n ? 'Row ' + n : 'One' }))} />, sortable: () => <GlassSortableList aria-label="s" handle={false} defaultItems={O} onItemsChange={(v) => { w.order = v.map((x) => x.value).join() }} />, handles: () => <GlassSortableList aria-label="s" handle="end" defaultItems={O} />,
  tree: () => <GlassTreeView aria-label="t" items={O} onMove={() => { w.order = 1 }} />, reel: () => <GlassDateReel aria-label="d" defaultValue="2026-10-14" />, color: () => <GlassColorPicker inline aria-label="c" defaultValue="#3366cc" />,
  item: () => <GlassItemGroup aria-label="i"><GlassItem title="Row one" swipeActions={[{ label: 'Delete', onSelect() {} }]} actions={null} /></GlassItemGroup> }[what]
export const Pull = () => <main className="p-5"><H.GlassSheet side={side} defaultOpen><H.GlassSheetTrigger>Open it</H.GlassSheetTrigger><H.GlassSheetContent><H.GlassSheetTitle>Title</H.GlassSheetTitle><H.GlassSheetBody><X className={what === 'calendar' ? 'h-[26rem]' : what === 'kanban' ? 'h-80' : undefined} /></H.GlassSheetBody></H.GlassSheetContent></H.GlassSheet></main>
