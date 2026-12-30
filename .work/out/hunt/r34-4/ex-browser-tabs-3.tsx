'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'

const file = <HugeiconsIcon icon={File01Icon} />
const FILES: GlassBrowserTab[] = [
  { value: 'home', label: 'Home', icon: <HugeiconsIcon icon={Home01Icon} />, pinned: true },
  { value: 'letter', label: 'Letter to Ada', icon: file, unsaved: true },
  { value: 'budget', label: 'Budget', icon: file },
]

// The pinned one shows its icon alone and stays first. The letter is not saved: close it, and you are
// asked before it goes. `onClose` waits for the answer, and `false` keeps the tab.
export default function Demo() {
  const [ask] = useState(() => createConfirm())
  const [name, setName] = useState('')
  const mayClose = async (item: GlassBrowserTab) => {
    if (!item.unsaved) return true
    setName(item.label)
    return ask()
  }
  return (
    <div className="w-full max-w-md py-8">
      <GlassBrowserTabs aria-label="Open files" defaultItems={FILES} defaultValue="letter" onClose={mayClose}>
        <GlassBrowserTabsPanel value="home" className="mt-4 px-4 text-sm">All your files.</GlassBrowserTabsPanel>
        <GlassBrowserTabsPanel value="letter" className="mt-4 px-4 text-sm">Dear Ada, the garden is in bloom again.</GlassBrowserTabsPanel>
        <GlassBrowserTabsPanel value="budget" className="mt-4 px-4 text-sm">Rent, food, trains.</GlassBrowserTabsPanel>
      </GlassBrowserTabs>
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogTitle>Close {name}?</GlassDialogTitle>
          <GlassDialogDescription>What you wrote is not saved yet.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Keep it</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="confirm">
              Close it
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
