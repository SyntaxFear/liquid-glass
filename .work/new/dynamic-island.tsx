import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, MusicNote03Icon } from '@hugeicons/core-free-icons'
import { useCallback, useEffect, useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'

const clock = <HugeiconsIcon icon={Clock01Icon} />
const music = <HugeiconsIcon icon={MusicNote03Icon} />
const timer: GlassActivity = { id: 'timer', label: 'Pasta timer', leading: clock, trailing: '4:32', content: <div><p>Pasta is ready soon</p><button type="button">Stop it</button></div> }
const song: GlassActivity = { id: 'song', label: 'Now playing', leading: music, content: <div><p>Side B</p><button type="button">Pause</button></div> }
const more = (id: string, trailing = id): GlassActivity => ({ id, label: `About ${id}`, leading: clock, trailing, content: <p>All about {id}</p> })
const typing: GlassActivity = { id: 'typing', label: 'Reply', leading: music, content: <input aria-label="Words" /> }
const w = globalThis as unknown as { typing: GlassActivity; ring: (all: GlassActivity[], id: string | null) => void; put: (all: GlassActivity[]) => void; ask: (id: string | null) => void; said: (string | null)[]; make: typeof more; timer: GlassActivity; song: GlassActivity }
const say = (id: string | null) => (w.said = [...(w.said ?? []), id])

export const Basic = () => <GlassDynamicIsland activities={[timer, song]} />
export const Many = () => <GlassDynamicIsland activities={Array.from({ length: 200 }, (_, i) => more(`n${i}`))} />
export const Long = () => (
  <GlassDynamicIsland
    size="lg"
    activities={[
      { ...more('long', 'Donaudampfschifffahrtsgesellschaftskapitän and very many words after it'), content: <p>Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichenverleihungsurkunde</p> },
      { ...more('ar', 'مؤقت المعكرونة'), minimal: '9' },
    ]}
  />
)
export const None = () => <GlassDynamicIsland activities={[]} />
export function Changing() {
  const [all, setAll] = useState<GlassActivity[]>([timer])
  Object.assign(w, { put: setAll, make: more, timer, song, typing })
  return (
    <div>
      <GlassDynamicIsland activities={all} onExpandedChange={say} />
      <input aria-label="Elsewhere" />
    </div>
  )
}
export function Asked() {
  const [open, setOpen] = useState<string | null>(null)
  const [all, setAll] = useState([timer, song, more('third')])
  Object.assign(w, { ask: setOpen, put: setAll, make: more, timer, song, typing })
  return (
    <div>
      <GlassDynamicIsland activities={all} expanded={open} onExpandedChange={(id) => (say(id), setTimeout(() => setOpen(id), Number(document.documentElement.dataset.late ?? 80)))} />
      <input aria-label="Elsewhere" />
    </div>
  )
}
export const Refusing = () => <GlassDynamicIsland activities={[timer]} expanded={null} onExpandedChange={say} />
export const Opened = () => <GlassDynamicIsland activities={[timer]} defaultExpanded="timer" />
export const Twice = () => <GlassDynamicIsland activities={[timer, timer, { ...song, id: '' }]} />
export function Own() {
  const [name, setName] = useState('')
  const ref = useCallback((el: HTMLDivElement | null) => { if (el) setName(el.id) }, [])
  return <GlassDynamicIsland ref={ref} id="mine" title={name} className="mt-8 w-60" style={{ color: 'red' }} contentClassName="w-64 p-6" aria-label="Current" activities={[timer]} />
}
export function InForm() {
  return (
    <form onSubmit={(event) => (event.preventDefault(), say('sent'))}>
      <GlassDynamicIsland activities={[timer]} />
    </form>
  )
}
export function AtOnce() {
  const [all, setAll] = useState<{ list: GlassActivity[]; id: string | null }>({ list: [], id: null })
  Object.assign(w, { ring: (list: GlassActivity[], id: string | null) => setAll({ list, id }), make: more, timer, song })
  return <GlassDynamicIsland activities={all.list} expanded={all.id} onExpandedChange={(id) => setAll({ ...all, id })} />
}
export const Sizes = () => (
  <div className="flex flex-col gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <div key={size} className="flex flex-col gap-2">
        <GlassDynamicIsland size={size} activities={[timer]} />
        <GlassDynamicIsland size={size} activities={[song]} />
      </div>
    ))}
  </div>
)
export const Fits = () => (
  <div className="flex flex-col gap-4">
    <GlassDynamicIsland className="w-[276px]!" activities={[more('one', 'Arrives in 12 minutes at the door')]} />
    <GlassDynamicIsland className="w-[276px]!" activities={[more('one', 'Arrives in 12 minutes at the door'), song]} />
    <GlassDynamicIsland activities={[timer]} contentClassName="p-6" defaultExpanded="timer" />
  </div>
)
/** Renders often, with a `ref` that stays the same. */
const hears = (el: HTMLDivElement | null) => void say(el ? 'ref' : 'gone')
export function Refs() {
  const [n, setN] = useState(0)
  const view = globalThis as unknown as { renders: number }
  useEffect(() => {
    view.renders = n
    if (n < 6) setN(n + 1)
  }, [n, view])
  return <GlassDynamicIsland ref={hears} activities={[{ id: 'n', label: 'Count', trailing: `${n}` }]} />
}
export function Behind() {
  const [open, setOpen] = useState(false)
  Object.assign(w, { modal: setOpen })
  return (
    <div>
      <GlassDynamicIsland activities={[timer, song]} />
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Ask</GlassDialogTitle></GlassDialogContent></GlassDialog>
    </div>
  )
}
