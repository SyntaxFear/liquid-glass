import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
/** A camera remote: pan with the stick, zoom with another, a preset button that stops it, a dialog over it. */
export function Camera() {
  const [at, setAt] = useState({ x: 0, y: 0 }), [zoom, setZoom] = useState(1), [locked, setLocked] = useState(false), [speed, setSpeed] = useState({ x: 0, y: 0 })
  const hits = useRef(0)
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard className="flex flex-col items-center gap-4 p-4">
        <div className="flex gap-6">
          <GlassJoystick label="Pan" disabled={locked} onValueChange={setSpeed} onHold={({ x, y }, s) => setAt((a) => ({ x: a.x + x * 100 * s, y: a.y + y * 100 * s }))} />
          <GlassJoystick label="Zoom" axis="y" size="sm" disabled={locked} onHold={({ y }, s) => setZoom((z) => Math.min(8, Math.max(1, z + y * 4 * s)))} />
        </div>
        <div className="flex gap-2"><GlassSoftButton onClick={() => setLocked(!locked)}>{locked ? 'Unlock' : 'Lock'}</GlassSoftButton><GlassSoftButton id="shoot" onClick={() => { hits.current++; setAt({ x: 0, y: 0 }) }}>Home</GlassSoftButton>
        <GlassDialog><GlassDialogTrigger asChild><GlassButton size="sm">Settings</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassJoystick aria-label="Test" /></GlassDialogContent></GlassDialog></div>
      </GlassCard>
      <output id="n">{JSON.stringify({ x: Math.round(at.x), y: Math.round(at.y), z: +zoom.toFixed(1), speed })}</output>
    </div>
  )
}
/** An order that is sent; paper flies when it went through. */
export function Order() {
  const [done, setDone] = useState(false), [ends, setEnds] = useState(0), [open, setOpen] = useState(false)
  return (
    <GlassCard className="flex w-72 flex-col gap-3 p-4">
      <GlassConfetti active={done} onEnd={() => { setEnds((n) => n + 1); setDone(false) }}><h3 className="text-xl">{done ? 'Thank you' : 'Your order'}</h3></GlassConfetti>
      <GlassButton onClick={async () => { await wait(200); setDone(true) }}>Pay</GlassButton>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger asChild><GlassButton>Quiz</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Right!</GlassDialogTitle><GlassConfetti active={open}><p>100 points</p></GlassConfetti><GlassButton onClick={() => setOpen(false)}>Next</GlassButton></GlassDialogContent></GlassDialog>
      <GlassButton onClick={(e) => { throwConfetti(e.currentTarget, { count: 300 }); toast('Sent') }}>Toast</GlassButton>
      <output id="n">{ends}</output><GlassToaster />
    </GlassCard>
  )
}
/** A sound filter that is saved, in a form in a sheet. */
export function Sound() {
  const [v, setV] = useState({ x: 40, y: 60 }), [saves, setSaves] = useState<string[]>([]), [sent, setSent] = useState('')
  return (
    <GlassSheet><GlassSheetTrigger asChild><GlassButton>Sound</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle>
      <form className="flex flex-col gap-4" onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); await wait(200); setSent(JSON.stringify([...f])); toast('Saved') }}>
        <GlassXYPad aria-label="Filter" className="w-full" value={v} onValueChange={setV} onValueCommit={async (n) => { await wait(200); setSaves((s) => [...s, `${n.x},${n.y}`]) }} x={{ label: 'Cutoff', name: 'cutoff', min: 20, max: 20000, step: 10, format: (v: number) => `${v} Hz` }} y={{ label: 'Resonance', name: 'res' }} />
        <GlassField><GlassFieldLabel>Room</GlassFieldLabel><GlassXYPad defaultValue={{ x: 10, y: 10 }} x={{ name: 'rx' }} y={{ name: 'ry' }} /></GlassField>
        <div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
        <output id="n">{saves.join(' ')} | {sent}</output>
      </form><GlassToaster /></GlassSheetContent></GlassSheet>
  )
}
