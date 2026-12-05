import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const album = [
  { value: 'pier', label: 'Pier at dusk', sky: 'bg-orange-300', shape: 'inset-x-0 bottom-0 h-2/5 bg-indigo-900', mark: 'top-[34%] left-1/2 size-8 -translate-x-1/2 rounded-full bg-rose-500' },
  { value: 'tram', label: 'Tram', sky: 'bg-sky-200', shape: 'inset-x-0 bottom-0 h-1/4 bg-neutral-500', mark: 'bottom-[16%] left-1/2 h-10 w-14 -translate-x-1/2 rounded-[8px] bg-yellow-400' },
  { value: 'tiles', label: 'Blue tiles', sky: 'bg-blue-100', shape: 'inset-y-0 left-1/2 w-1/2 bg-blue-600', mark: 'inset-0 m-auto size-9 rotate-45 rounded-[4px] bg-blue-400' },
  { value: 'hill', label: 'Up the hill', sky: 'bg-cyan-200', shape: '-bottom-1/3 -left-1/4 size-32 rounded-full bg-emerald-600', mark: 'top-3 right-3 size-6 rounded-full bg-yellow-300' },
  { value: 'lemon', label: 'Lemons', sky: 'bg-lime-200', shape: 'top-4 left-4 h-9 w-12 rounded-[50%] bg-yellow-400', mark: 'right-4 bottom-4 h-9 w-12 rounded-[50%] bg-yellow-500' },
  { value: 'night', label: 'Last night', sky: 'bg-indigo-950', shape: 'inset-x-0 bottom-0 h-1/3 bg-indigo-800', mark: 'top-4 left-5 size-7 rounded-full bg-amber-100' },
]

// Without a handle the whole picture can be taken: drag one, and the others go round it, from line to
// line. On a phone, rest a finger on it first; a finger that moves at once scrolls. With the keyboard
// each picture is a stop of its own, and all four arrow keys move it.
export default function Demo() {
  const [pictures, setPictures] = useState(album)
  return (
    <GlassSortableList
      aria-label="Album"
      layout="grid"
      items={pictures}
      onItemsChange={setPictures}
      className="max-w-96"
      listClassName="grid-cols-3"
      renderItem={({ label, sky, shape, mark }) => (
        <figure className="p-1.5">
          <div aria-hidden className={`relative aspect-square overflow-hidden rounded-[8px] ${sky}`}>
            <span className={`absolute ${shape}`} />
            <span className={`absolute ${mark}`} />
          </div>
          <figcaption className="truncate px-1 pt-1.5 text-center text-xs leading-4 font-medium">{label}</figcaption>
        </figure>
      )}
    />
  )
}
