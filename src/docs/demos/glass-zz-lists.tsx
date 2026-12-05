import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const o = ['Ant', 'Bee', 'Cat', 'Dog', 'Eel', 'Fox', 'Gnu', 'Hen'].map((label, i) => ({ value: label, label, group: i < 4 ? 'One' : 'Two', disabled: label === 'Cat' }))
export default function Demo() {
  const [v, setV] = useState<string | null>('Ant')
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <GlassDialog>
        <GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Lists</GlassDialogTitle>
          <div className="flex flex-col gap-2">
            <GlassListbox aria-label="in dialog" options={o} value={v} onValueChange={setV} className="h-36" />
            <GlassSortableList aria-label="sort in dialog" defaultItems={o.slice(0, 3).map(({ value, label }) => ({ value, label }))} />
            <GlassTreeView aria-label="tree in dialog" items={[{ value: 'a', label: 'Folder', children: [{ value: 'b', label: 'File' }] }, { value: 'c', label: 'Last' }]} onMove={() => {}} />
          </div>
        </GlassDialogContent>
      </GlassDialog>
      <div className="flex w-full gap-3">
        <GlassListbox aria-label="empty list" options={[]} className="h-40" />
        <GlassTreeView aria-label="empty tree" items={[]} />
        <GlassSortableList aria-label="empty sort" items={[]} />
        <GlassListbox aria-label="off" disabled options={o.slice(0, 3)} defaultValue="Bee" />
      </div>
      <GlassKanban aria-label="b" className="h-56" columns={[{ value: 'x', label: 'Has' }, { value: 'y', label: 'None' }]} defaultCards={[{ value: '1', label: 'A card', column: 'x' }]} />
      <GlassResizablePanels className="h-28">
        <GlassResizablePanel className="p-2"><GlassPanel data-inner="" className="h-20 p-2">own glass</GlassPanel></GlassResizablePanel>
        <GlassResizableHandle />
        <GlassResizablePanel />
      </GlassResizablePanels>
    </div>
  )
}
