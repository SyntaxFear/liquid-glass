'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon, Folder01Icon, FolderOpenIcon } from '@hugeicons/core-free-icons'

import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

type File = { id: string; name: string; size: number; changed: string; children?: File[] }

const files: File[] = [
  { id: 'photos', name: 'Photos', size: 4210, changed: 'Dec 12', children: [] },
  { id: 'letters', name: 'Letters', size: 18, changed: 'Dec 9', children: [] },
  { id: 'map', name: 'Map of the lakes.pdf', size: 24, changed: 'Nov 30' },
]
const inside: Record<string, File[]> = {
  photos: [
    { id: 'summer', name: 'Summer', size: 2980, changed: 'Aug 31', children: [] },
    { id: 'kazbek', name: 'Kazbek at six.jpg', size: 12, changed: 'Oct 2' },
    { id: 'jeep', name: 'The jeep.jpg', size: 9, changed: 'Oct 2' },
  ],
  summer: [
    { id: 'boat', name: 'Boat.mov', size: 2210, changed: 'Aug 14' },
    { id: 'harbour', name: 'Harbour.mov', size: 770, changed: 'Aug 15' },
  ],
}
const megabytes = (size: number) => (size < 1000 ? `${size} MB` : `${(size / 1000).toFixed(1)} GB`)
const columns: GlassTreeTableColumn<File>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'changed', header: 'Changed', width: 84 },
  { accessor: 'size', header: 'Size', align: 'end', width: 84, cell: ({ size }) => megabytes(size) },
]

// Open Photos: what is in it is fetched, and a small spinner turns in the chevron's place meanwhile.
// Tick a folder, and all that is in it is ticked; untick one of them, and the folder's box is half on.
// (Letters cannot be fetched at first: it shuts and says so, and the next press tries again.)
export default function Demo() {
  const [tries] = useState({ letters: 0 })
  return (
    <GlassTreeTable
      aria-label="Files"
      columns={columns}
      data={files}
      icon={(file, open) => <HugeiconsIcon icon={!file.children ? File02Icon : open ? FolderOpenIcon : Folder01Icon} />}
      selectable
      defaultSelected={['map']}
      loadChildren={({ id }) =>
        new Promise((done, fail) => {
          setTimeout(() => (id === 'letters' && !tries.letters++ ? fail(new Error('offline')) : done(inside[id])), 900)
        })
      }
      stickyHeader
      className="max-h-96 max-w-lg"
    />
  )
}
