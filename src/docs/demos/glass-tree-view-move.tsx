import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTreeView, moveTreeItem, renameTreeItem } from '@/components/liquid-glass/glass-tree-view'

const outline = [
  {
    value: 'opening',
    label: 'Opening',
    children: [
      { value: 'harbour', label: 'The harbour at five' },
      { value: 'letter', label: 'A letter nobody signed' },
    ],
  },
  {
    value: 'crossing',
    label: 'The crossing',
    children: [
      { value: 'storm', label: 'Storm' },
      { value: 'radio', label: 'What the radio said' },
    ],
  },
  { value: 'ending', label: 'Ending', children: [] },
  { value: 'cut', label: 'Scenes cut for now' },
]

// Drag a row (on a phone, hold it first): the line says where it would land, and further left it goes a
// level out; over the middle of a folder it goes into it. From the keyboard, Alt and Shift with the arrow
// keys move it, and F2 writes a new name. The button does it too, for those who have no F2.
export default function Demo() {
  const [items, setItems] = useState(outline)
  const [scene, setScene] = useState<string | null>('letter')
  const [renaming, setRenaming] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassTreeView
        aria-label="Outline"
        items={items}
        value={scene}
        onValueChange={setScene}
        defaultExpanded={['opening', 'crossing']}
        onMove={(value, to) => setItems(moveTreeItem(items, value, to))}
        onRename={(value, label) => setItems(renameTreeItem(items, value, label))}
        renaming={renaming}
        onRenamingChange={setRenaming}
        className="h-80"
      />
      <GlassButton size="sm" disabled={!scene} onClick={() => setRenaming(scene)}>
        Rename
      </GlassButton>
    </div>
  )
}
