'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'

const apps = [
  { id: 'mail', label: 'Mail', icon: Mail01Icon, color: '#1e6ef4', line: 'Ana: the keys are with the neighbour' },
  { id: 'calendar', label: 'Calendar', icon: Calendar03Icon, color: '#df2530', line: 'Lunch with Tom at one' },
  { id: 'notes', label: 'Notes', icon: Note01Icon, color: '#b45309', line: 'Paint for the shed: two tins, green' },
  { id: 'music', label: 'Music', icon: MusicNote03Icon, color: '#be185d', line: 'Side B, third song' },
  { id: 'camera', label: 'Camera', icon: Camera01Icon, color: '#52525b', line: 'Forty new pictures' },
]

// A dock at the foot of a screen, whose tiles have colours of their own (`color`). Open an app from it:
// it gets a dot, and the news on it are read. The screen behind is flat colour: the glass takes it up.
export default function Demo() {
  const [open, setOpen] = useState(['calendar'])
  const [news, setNews] = useState<Record<string, number>>({ mail: 12, music: 1 })
  const front = apps.find((app) => app.id === open[0])
  const start = (id: string) => {
    setOpen((was) => [id, ...was.filter((one) => one !== id)])
    setNews((was) => ({ ...was, [id]: 0 }))
  }
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#8ecae6] p-4 text-[#0b2b3a] dark:bg-[#12384a] dark:text-white">
      <div aria-hidden className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[#219ebc]" />
      <div aria-hidden className="absolute -right-10 -bottom-32 -z-10 size-80 rounded-full bg-[#ffb703] dark:bg-[#b67d00]" />
      <p className="mt-10 max-w-xs text-center">
        <span className="block text-[20px] leading-7 font-semibold">{front?.label}</span>
        <span className="block text-sm leading-6 text-balance">{front?.line}</span>
      </p>
      <GlassDock aria-label="Apps">
        {apps.map((app) => (
          <GlassDockItem key={app.id} label={app.label} color={app.color} icon={<HugeiconsIcon icon={app.icon} />} badge={news[app.id]} running={open.includes(app.id)} onSelect={() => start(app.id)} />
        ))}
      </GlassDock>
    </div>
  )
}
