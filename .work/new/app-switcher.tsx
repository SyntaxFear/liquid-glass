import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type ComponentProps } from 'react'

import { GlassAppSwitcher, type GlassApp } from '@/components/liquid-glass/glass-app-switcher'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions } from '@/components/liquid-glass/glass-navbar'

const w = globalThis as unknown as Record<string, unknown> & { said: string[] }
const say = (what: string) => void (w.said = [...(w.said ?? []), what])
const FIVE: GlassApp[] = [
  { value: 'mail', label: 'Mail', icon: <HugeiconsIcon icon={Mail01Icon} />, color: '#0a6cff' },
  { value: 'cal', label: 'Calendar', icon: <HugeiconsIcon icon={Calendar03Icon} />, color: '#df2530' },
  { value: 'notes', label: 'Notes', icon: <HugeiconsIcon icon={Note01Icon} /> },
  { value: 'pay', label: 'Pay', href: '#pay' },
  { value: 'off', label: 'Off', disabled: true },
]
const Said = (props: Partial<ComponentProps<typeof GlassAppSwitcher>>) => <GlassAppSwitcher apps={FIVE} onValueChange={(v) => say(v)} onOpenChange={(o) => say(o ? 'open' : 'shut')} {...props} />

export const Basic = () => <Said defaultValue="cal" />
export const Many = () => <Said apps={Array.from({ length: 40 }, (_, i) => ({ value: `a${i}`, label: `App ${i}` }))} defaultValue="a30" columns={4} />
export const Empty = () => <GlassAppSwitcher apps={[]} />
export const Long = () => <Said apps={[{ value: 'x', label: 'Donaudampfschifffahrtsgesellschaftskapitaen und mehr' }, { value: 'y', label: 'خريطة المدينة القديمة' }, { value: 'z', label: '🌊 Waves' }]} columns={2} />
export const Two = () => <Said apps={FIVE.slice(0, 2)}><a href="#all" className="rounded-lg px-2 text-sm">All apps</a></Said>
export function Held() {
  const [value, set] = useState<string | null>('mail')
  const [apps, put] = useState(FIVE)
  const [open, show] = useState(false)
  Object.assign(w, { put, show, five: FIVE })
  const later = (v: string) => { say(v); if (w.how !== 'no') setTimeout(() => set(v), (w.how as number) ?? 0) }
  return <GlassAppSwitcher apps={apps} value={value} onValueChange={later} open={open} onOpenChange={show} />
}
export const Looks = () => (
  <div className="flex flex-col gap-4">
    <div className="flex gap-4">{(['sm', 'md', 'lg'] as const).map((size) => <GlassAppSwitcher key={size} label={size} size={size} apps={FIVE} />)}</div>
    <GlassNavbar>
      <GlassNavbarActions>
        {(['sm', 'md', 'lg'] as const).map((size) => <GlassAppSwitcher key={size} variant="plain" label={`plain ${size}`} size={size} apps={FIVE} align="end" />)}
        <GlassNavbarAction>Sign in</GlassNavbarAction>
      </GlassNavbarActions>
    </GlassNavbar>
    <GlassAppSwitcher label="own" id="own" data-mine="yes" className="size-16" apps={FIVE} ref={(el) => { if (el) w.refs = ((w.refs as number) ?? 0) + 1 }} />
    <GlassAppSwitcher label="off" disabled apps={FIVE} />
  </div>
)
export const InForm = () => <form onSubmit={(event) => { event.preventDefault(); say('sent') }}><Said /></form>
export function InDialog() {
  return <GlassDialog defaultOpen onOpenChange={(o) => say(`dialog ${o}`)}><GlassDialogContent><GlassDialogTitle>Work</GlassDialogTitle><Said /></GlassDialogContent></GlassDialog>
}
export function Going() {
  const [on, setOn] = useState(true)
  useEffect(() => { w.there = setOn })
  return on ? <Said defaultOpen /> : null
}

export const Uneven = () => <Said apps={[{ value: 'a', label: 'Mail' }, { value: 'b', label: 'Two words of two lines' }, { value: 'c', label: 'A name that goes on for far longer than any two lines could ever hold' }]} defaultValue="a" />
