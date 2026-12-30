'use client'

import { useState } from 'react'

import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const text = (words: string) => `data:text/plain,${encodeURIComponent(words)}`

const all: GlassQuickLookFile[] = [
  { name: 'Costs, June.csv', size: 1_240, src: text('What,When,Lari\nNight train,5 June,72\nBoat,7 June,60\nBread and cheese,7 June,18\nMuseum,8 June,20\n') },
  {
    name: 'Rooms.floor',
    size: 88_000,
    description: 'A plan of ours, drawn by the page',
    content: (
      <svg viewBox="0 0 320 200" role="img" aria-label="A plan of three rooms" className="m-auto w-4/5 max-w-md" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path d="M10 10h300v180H10zM130 10v70m0 40v70M130 100h80m40 0h60" />
      </svg>
    ),
  },
  { name: 'Letter to the harbour office.md', size: 640, src: text('# To the harbour office\n\nWe would like to keep the small boat at the third pier until the end of September.\nThe papers are with Nino.\n\nThank you,\nAna Beridze\n') },
]

// Rows of a list. A view of your own stands in for a file that only your page can read, and what you put
// in `actions` is beside the arrows.
export default function Demo() {
  const [files, setFiles] = useState(all)
  return (
    <GlassQuickLook
      files={files}
      actions={(file) => (
        <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => setFiles(files.length > 1 ? files.filter((one) => one !== file) : all)}>
          <Glyph name="trash" />
        </GlassSoftButton>
      )}
    >
      <GlassItemGroup className="max-w-sm">
        {files.map((file, i) => (
          <GlassItem key={file.name} asChild title={file.name} meta={formatFileSize(file.size ?? 0, 'en')} media={<GlassFileThumb file={file} />}>
            <GlassQuickLookItem index={i} />
          </GlassItem>
        ))}
      </GlassItemGroup>
    </GlassQuickLook>
  )
}
