import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const menus = [
  { word: 'File', items: ['New trip', 'Open…', 'Print'] },
  { word: 'Edit', items: ['Undo', 'Redo', 'Find…'] },
  { word: 'View', items: ['Day by day', 'Map', 'Costs'] },
  { word: 'Share', items: ['Invite someone', 'Copy the link'] },
]

// Drag the slider: the window gets narrower, and where the words no longer fit the bar folds into one
// menu, with a submenu for each of them. The children are the same; nothing is written twice.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex h-[22rem] w-full max-w-md flex-col items-center gap-6">
      {/* kit-ok: a page: the bar is glass over it. */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/15 dark:bg-neutral-900" style={{ width: `${width}%` }}>
        <GlassMenubar size="sm" aria-label="Window" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          {menus.map(({ word, items }) => (
            <GlassMenubarMenu key={word}>
              <GlassMenubarTrigger>{word}</GlassMenubarTrigger>
              <GlassMenubarContent>
                {items.slice(0, 2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
                {items.length > 2 && <GlassMenuSeparator />}
                {items.slice(2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
              </GlassMenubarContent>
            </GlassMenubarMenu>
          ))}
        </GlassMenubar>
        <div className="p-4 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Georgia in May</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Land in Tbilisi on Monday at 16:40. The baths are booked for Tuesday, and the car for Kazbegi waits on Wednesday morning.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
