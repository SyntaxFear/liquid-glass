import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const mail = <HugeiconsIcon icon={Mail01Icon} />
const days = <HugeiconsIcon icon={Calendar03Icon} />
const note = <HugeiconsIcon icon={Note01Icon} />
const music = <HugeiconsIcon icon={MusicNote03Icon} />
const w = globalThis as unknown as { said: string[]; put: (n: number) => void; off: (on: boolean) => void }
const say = (what: string) => (w.said = [...(w.said ?? []), what])

export function Basic() {
  return (
    <GlassControlCenter aria-label="Controls">
      <GlassControlGroup label="Connections">
        <GlassControlToggle label="Wi-Fi" icon={mail} defaultPressed onPressedChange={(on) => void say(`wifi ${on}`)} />
        <GlassControlToggle label="Bluetooth" icon={days} />
        <GlassControlToggle label="Data" icon={note} tone="green" defaultPressed />
        <GlassControlToggle label="Plane" icon={music} tone="orange" />
      </GlassControlGroup>
      <GlassControlSlider label="Light" icon={mail} defaultValue={50} onValueChange={(now) => say(`light ${now}`)} onValueCommit={(now) => say(`left ${now}`)} />
      <GlassControlSlider label="Sound" icon={music} defaultValue={0} />
      <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={days} />
      <GlassControlButton label="Torch" icon={note} onClick={() => say('torch')} />
      <GlassControlButton label="Timer" icon={mail} />
    </GlassControlCenter>
  )
}
export function Many() {
  return (
    <GlassControlCenter aria-label="Controls" className="w-full">
      {Array.from({ length: 200 }, (_, i) => (i % 9 === 4 ? <GlassControlSlider key={i} label={`Level ${i}`} icon={music} defaultValue={i / 2} /> : <GlassControlToggle key={i} label={`Switch ${i}`} icon={mail} defaultPressed={i % 3 === 0} columns={i % 7 === 0 ? 2 : 1} />))}
    </GlassControlCenter>
  )
}
export function Long() {
  return (
    <GlassControlCenter aria-label="Controls">
      <GlassControlToggle columns={2} label="Donaudampfschifffahrtsgesellschaft" description="Until the last ship has come home tonight" icon={mail} />
      <GlassControlButton columns={2} label="Donaudampfschifffahrtsgesellschaft and more words" icon={days} />
      <GlassControlToggle columns={2} rows={2} label="A block with quite a long name that wraps and wraps" description="وصف طويل 📅" icon={note} defaultPressed />
      <GlassControlButton columns={2} rows={2} label="Notes" icon={note} />
      <GlassControlTile label="Playing" rows={1}>
        <p className="truncate font-semibold">A song with a very long name that never ends and goes on</p>
        <p className="truncate opacity-70">Somebody</p>
      </GlassControlTile>
      <GlassControlSlider orientation="horizontal" label="Volume of everything in every room of the house" icon={music} defaultValue={33} />
    </GlassControlCenter>
  )
}
export function None() {
  return (
    <GlassControlCenter aria-label="Controls" id="none">
      {[]}
      {false}
    </GlassControlCenter>
  )
}
export function Level() {
  const [now, setNow] = useState(3)
  const [off, setOff] = useState(false)
  w.put = setNow
  w.off = setOff
  return (
    <GlassControlCenter aria-label="Controls">
      <GlassControlSlider label="Steps" icon={mail} min={1} max={5} value={now} onValueChange={(next) => (say(`${next}`), setNow(next))} onValueCommit={(next) => say(`left ${next}`)} disabled={off} />
      <GlassControlSlider label="Kept" icon={days} value={40} onValueChange={(next) => say(`kept ${next}`)} onValueCommit={(next) => say(`kept left ${next}`)} />
      <GlassControlSlider label="Fine" icon={note} min={-1} max={1} step={0.01} defaultValue={0} format={(at) => at.toFixed(2)} />
      <GlassControlSlider label="Nothing" icon={note} min={2} max={2} defaultValue={2} />
      <GlassControlSlider orientation="horizontal" label="Wide" icon={music} defaultValue={50} />
    </GlassControlCenter>
  )
}
export function Kept() {
  const [late, setLate] = useState(false)
  return (
    <GlassControlCenter aria-label="Controls">
      <GlassControlToggle label="Refused" icon={mail} pressed={false} onPressedChange={(on) => void say(`refused ${on}`)} />
      <GlassControlToggle label="Late" icon={days} pressed={late} onPressedChange={(on) => void setTimeout(() => setLate(on), 80)} />
      <GlassControlToggle label="Off" icon={note} disabled defaultPressed onPressedChange={() => void say('off')} />
      <GlassControlButton label="Closed" icon={music} disabled onClick={() => say('closed')} />
      <GlassControlButton columns={2} label="Link" icon={mail} asChild>
        <a href="#there" className="own-link" />
      </GlassControlButton>
      <GlassControlButton label="Link alone" icon={mail} asChild>
        <a href="#alone" />
      </GlassControlButton>
    </GlassControlCenter>
  )
}
export function InForm() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        say(`sent ${new URLSearchParams(new FormData(event.currentTarget) as never)}`)
      }}
    >
      <GlassControlCenter aria-label="Controls">
        <GlassControlToggle label="Wi-Fi" icon={mail} />
        <GlassControlButton label="Torch" icon={note} />
        <GlassControlSlider label="Light" name="light" icon={mail} defaultValue={50} />
      </GlassControlCenter>
      <GlassControlCenter aria-label="Ends">
        <GlassControlButton columns={2} label="Reset" icon={note} type="reset" />
        <GlassControlButton columns={2} label="Send" icon={note} type="submit" />
      </GlassControlCenter>
    </form>
  )
}
export function Shut() {
  return (
    <fieldset disabled>
      <GlassControlCenter aria-label="More" variant="bare">
        <GlassControlToggle columns={2} label="Shut" icon={mail} onPressedChange={() => void say('shut')} />
        <GlassControlSlider label="Shut too" name="shut" icon={mail} defaultValue={50} onValueChange={() => say('shut')} />
      </GlassControlCenter>
    </fieldset>
  )
}
export function Own() {
  const [seen, setSeen] = useState('')
  return (
    <GlassControlCenter id="own" variant="glass" className="w-96 rounded-3xl" data-mine={seen} ref={(node) => { if (node && !seen) setSeen(node.id) }}>
      <GlassControlToggle label="Wi-Fi" icon={mail} className="mine" data-test="one" style={{ outlineWidth: 3 }} onClick={() => say('click')} onPointerEnter={() => say('over')} />
      <GlassControlGroup label="All four" columns={4} rows={1} data-test="group">
        <GlassControlToggle label="A" icon={mail} />
        <GlassControlToggle label="B" icon={mail} />
        <GlassControlToggle label="C" icon={mail} />
        <GlassControlToggle label="D" icon={mail} />
      </GlassControlGroup>
    </GlassControlCenter>
  )
}
export function Page() {
  return (
    <div className="h-[2000px] pt-40">
      <GlassControlCenter aria-label="Controls">
        <GlassControlSlider label="Up" icon={mail} defaultValue={50} />
        <GlassControlSlider orientation="horizontal" columns={3} label="Along" icon={music} defaultValue={50} />
      </GlassControlCenter>
    </div>
  )
}
/** Others come and go beside the one in the hand; and all of it is there, and on, in one update. */
export function Around() {
  const [more, setMore] = useState(0)
  const [there, setThere] = useState(true)
  ;(w as unknown as { add: typeof setMore; there: typeof setThere }).add = setMore
  ;(w as unknown as { there: typeof setThere }).there = setThere
  return there ? (
    <GlassControlCenter aria-label="Controls">
      {Array.from({ length: more }, (_, i) => (
        <GlassControlToggle key={i} label={`New ${i}`} icon={mail} defaultPressed />
      ))}
      <GlassControlSlider key="s" label="Light" icon={mail} defaultValue={50} onValueCommit={(next) => say(`left ${next}`)} />
      <GlassControlToggle key="f" columns={2} label="Focus" description="Until 6 pm" icon={days} defaultPressed />
    </GlassControlCenter>
  ) : null
}
/** The icons are made while it renders, so each time they are others: nothing may move. */
export function Drawn() {
  const [n, setN] = useState(0)
  ;(w as unknown as { again: () => void }).again = () => setN((now) => now + 1)
  return (
    <GlassControlCenter aria-label="Controls" data-n={n}>
      <GlassControlButton label="Timer" icon={<HugeiconsIcon icon={Mail01Icon} />} />
      <GlassControlButton label="Link" icon={<HugeiconsIcon icon={Note01Icon} />} asChild>
        <a href="#there" />
      </GlassControlButton>
      <GlassControlButton columns={2} label="Notes" description={<b>{'Two'}</b>} icon={<HugeiconsIcon icon={Note01Icon} />} />
      <GlassControlToggle label="Wi-Fi" icon={<HugeiconsIcon icon={Mail01Icon} />} />
      <GlassControlToggle columns={2} rows={2} label="Focus" description={<b>{'Until 6'}</b>} icon={<HugeiconsIcon icon={Note01Icon} />} defaultPressed />
      <GlassControlSlider label="Light" icon={<HugeiconsIcon icon={MusicNote03Icon} />} defaultValue={50} />
    </GlassControlCenter>
  )
}
/** Sliders in a form, whose parents answer late, at once, never. */
export function Late() {
  const [late, setLate] = useState(50)
  const [now, setNow] = useState(50)
  return (
    <form
      ref={(form) => {
        if (!form || form.dataset.heard) return
        form.dataset.heard = 'yes'
        for (const type of ['input', 'change'] as const) form.addEventListener(type, (event) => say(`${type} ${(event.target as HTMLInputElement).name} ${new FormData(form).get((event.target as HTMLInputElement).name)}`))
      }}
    >
      <GlassControlCenter aria-label="Controls">
        <GlassControlSlider label="Late" name="late" icon={mail} value={late} onValueChange={(next) => void setTimeout(() => setLate(next), 80)} onValueCommit={(next) => say(`left late ${next}`)} />
        <GlassControlSlider label="Now" name="now" icon={mail} value={now} onValueChange={setNow} onValueCommit={(next) => say(`left now ${next}`)} />
        <GlassControlSlider label="Own" name="own" icon={mail} defaultValue={50} onValueCommit={(next) => say(`left own ${next}`)} />
        <GlassControlSlider label="Never" name="never" icon={mail} value={50} onValueChange={() => {}} onValueCommit={(next) => say(`left never ${next}`)} />
      </GlassControlCenter>
      <button type="reset">Reset</button>
    </form>
  )
}
/** Sliders of two cells both ways. */
export function Blocks() {
  return (
    <GlassControlCenter aria-label="Controls">
      <GlassControlSlider columns={2} label="Tall" icon={music} defaultValue={40} />
      <GlassControlSlider columns={2} rows={2} orientation="horizontal" label="Wide" icon={mail} defaultValue={40} />
      <GlassControlSlider label="Thin" icon={music} defaultValue={40} />
    </GlassControlCenter>
  )
}
/** In a dialog: Escape is for what is in the hand first. */
export function InDialog() {
  return (
    <GlassDialog defaultOpen>
      <GlassDialogContent>
        <GlassDialogTitle>Quick controls</GlassDialogTitle>
        <GlassControlCenter aria-label="Controls" variant="bare">
          <GlassControlSlider label="Light" icon={mail} defaultValue={50} onValueCommit={(next) => say(`left ${next}`)} />
        </GlassControlCenter>
      </GlassDialogContent>
    </GlassDialog>
  )
}
