import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

const mail = <HugeiconsIcon icon={Mail01Icon} />
const days = <HugeiconsIcon icon={Calendar03Icon} />
const note = <HugeiconsIcon icon={Note01Icon} />
const music = <HugeiconsIcon icon={MusicNote03Icon} />
const w = globalThis as unknown as { said: string[]; put: (n: number) => void; badge: (n: number) => void; settle: (ok: boolean) => void }
const say = (what: string) => (w.said = [...(w.said ?? []), what])

export function Basic() {
  return (
    <GlassDock aria-label="Apps" className="mx-auto">
      <GlassDockItem label="Mail" icon={mail} badge={3} running onSelect={() => say('mail')} />
      <GlassDockItem label="Calendar" icon={days} onSelect={() => say('calendar')} />
      <GlassDockItem label="Notes" icon={note} onSelect={() => say('notes')} />
      <GlassDockSeparator />
      <GlassDockItem label="Music" icon={music} onSelect={() => say('music')} />
    </GlassDock>
  )
}
export function Many() {
  return (
    <GlassDock aria-label="Apps">
      {Array.from({ length: 60 }, (_, i) => (
        <GlassDockItem key={i} label={`App ${i + 1}`} icon={i % 2 ? note : mail} badge={i * 7} running={i % 3 === 0} />
      ))}
    </GlassDock>
  )
}
export function Long() {
  return (
    <GlassDock aria-label="Apps">
      <GlassDockItem label="Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen and a long name after it" icon={mail} badge="Newly arrived" />
      <GlassDockItem label="تقويم 📅 emoji" icon={days} badge={12345678} badgeLabel={(n) => `${n} waiting`} />
      <GlassDockItem label="Notes" icon={note} badge="New" />
    </GlassDock>
  )
}
export function None() {
  return (
    <GlassDock aria-label="Apps" id="none">
      {[]}
      {false}
    </GlassDock>
  )
}
export function Odd() {
  return (
    <GlassDock aria-label="Apps" size="sm">
      {[0, -3, NaN, 99, 100, '', null, undefined, 1.7].map((badge, i) => (
        <GlassDockItem key={i} label={`Item ${i}`} icon={mail} badge={badge} />
      ))}
    </GlassDock>
  )
}
export function Own() {
  const [el, setEl] = useState('')
  return (
    <GlassDock aria-label="Apps" size="md" ref={(node) => { if (node && !el) setEl(node.id) }} id="own" data-mine={el} style={{ marginTop: 30 }} className="w-full" onPointerDown={() => say('down')}>
      <GlassDockItem label="Mail" color="#0a84ff" icon={mail} className="mine" style={{ outlineWidth: 3 }} data-test="mail" onClick={() => say('click')} onSelect={() => say('select')} />
      <GlassDockItem label="Face">
        <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='4'%3E%3Crect width='9' height='4' fill='red'/%3E%3C/svg%3E" />
      </GlassDockItem>
    </GlassDock>
  )
}
/** A face of its own, an icon and a colour beside each other. */
export function Faces() {
  return (
    <div className="flex flex-col items-start gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <GlassDock key={size} aria-label={size} size={size}>
          <GlassDockItem label="Mail" icon={mail} running />
          <GlassDockItem label="Face" running>
            <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='9'%3E%3Crect width='9' height='9' fill='red'/%3E%3C/svg%3E" />
          </GlassDockItem>
          <GlassDockItem label="Colour" color="#0a84ff" icon={note} />
        </GlassDock>
      ))}
    </div>
  )
}
export function Links() {
  return (
    <GlassDock aria-label="Pages">
      <GlassDockItem label="Home" icon={mail} asChild>
        <a href="#home" className="own-link" />
      </GlassDockItem>
      <GlassDockItem label="Off" icon={days} asChild disabled>
        <a href="#off" />
      </GlassDockItem>
      <GlassDockItem label="Closed" icon={note} disabled onSelect={() => say('closed')} />
      <GlassDockItem label="Music" icon={music} onSelect={() => say('music')} />
    </GlassDock>
  )
}
export function Work() {
  const [runs, setRuns] = useState(0)
  return (
    <GlassDock aria-label="Apps">
      <GlassDockItem
        label="Notes"
        icon={note}
        running={runs > 0}
        onSelect={() => {
          say('start')
          return new Promise<void>((done, fail) => {
            w.settle = (ok) => {
              if (ok) (setRuns((n) => n + 1), done())
              else fail(new Error('expected'))
            }
          })
        }}
      />
      <GlassDockItem label="Mail" icon={mail} />
    </GlassDock>
  )
}
export function Changing() {
  const [count, setCount] = useState(3)
  const [badge, setBadge] = useState(1)
  w.put = setCount
  w.badge = setBadge
  return (
    <GlassDock aria-label="Apps">
      {Array.from({ length: count }, (_, i) => (
        <GlassDockItem key={i} label={`App ${i + 1}`} icon={mail} badge={i ? 0 : badge} />
      ))}
    </GlassDock>
  )
}
export function InForm() {
  return (
    <form onSubmit={(event) => { event.preventDefault(); say('sent') }}>
      <GlassDock aria-label="Apps">
        <GlassDockItem label="Mail" icon={mail} onSelect={() => say('mail')} />
      </GlassDock>
    </form>
  )
}
export function Fixed() {
  return (
    <div className="h-[2000px]">
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Mail" icon={mail} onSelect={() => say('mail')} />
        <GlassDockItem label="Notes" icon={note} />
        <GlassDockItem label="Music" icon={music} />
        <GlassDockItem label="Calendar" icon={days} />
        <GlassDockItem label="Mail 2" icon={mail} />
        <GlassDockItem label="Mail 3" icon={mail} />
        <GlassDockItem label="Mail 4" icon={mail} />
        <GlassDockItem label="Mail 5" icon={mail} />
      </GlassDock>
    </div>
  )
}
export function Beside() {
  return (
    <div className="flex flex-col gap-6">
      <GlassDock aria-label="Apps" className="mx-auto">
        {Array.from({ length: 8 }, (_, i) => (
          <GlassDockItem key={i} label={`App ${i + 1}`} icon={mail} />
        ))}
      </GlassDock>
      <div className="mx-auto flex w-[340px] justify-center overflow-hidden p-6">
        <GlassDock aria-label="In a box">
          {Array.from({ length: 5 }, (_, i) => (
            <GlassDockItem key={i} label={`Box ${i + 1}`} icon={note} />
          ))}
        </GlassDock>
      </div>
    </div>
  )
}
export function Marks() {
  return (
    <div className="flex flex-col items-start gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <GlassDock key={size} aria-label={size} size={size}>
          <GlassDockItem label="One" icon={mail} badge={3} />
          <GlassDockItem label="Two" icon={mail} badge={12} />
          <GlassDockItem label="Word" icon={days} badge="New" />
        </GlassDock>
      ))}
    </div>
  )
}
