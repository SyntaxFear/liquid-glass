'use client'

import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const FILES = [
  { name: 'Lighthouses.txt', says: '2.4 MB', pieces: 24 },
  { name: 'Harbour at dawn.txt', says: '18 MB', pieces: 60 },
  { name: 'Lost at sea.txt', says: 'This one breaks off half way', pieces: 0 },
]

/** Files as they come over a line; the last one's breaks off. */
const fetchIt = (pieces: number) => async ({ signal, progress }: GlassDownload) => {
  for (let piece = 0; piece <= (pieces || 10); piece++) {
    signal.throwIfAborted()
    progress(piece / (pieces || 20))
    await new Promise((next) => setTimeout(next, 100))
  }
  if (!pieces) throw new Error('Connection lost')
  return new Blob(['A page of the log.\n'], { type: 'text/plain' })
}

// In a row the button is `soft` and an icon alone. A press on the ring stops it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {FILES.map(({ name, says, pieces }) => (
          <li key={name} className="flex items-center gap-3 p-3">
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="truncate font-semibold">{name}</p>
              <p className="opacity-70">{says}</p>
            </div>
            <GlassDownloadButton variant="soft" iconOnly label={`Download ${name}`} filename={name} onDownload={fetchIt(pieces)} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
