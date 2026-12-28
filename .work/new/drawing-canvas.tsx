import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing, type GlassDrawingBrush } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

const w = () => (typeof window === 'undefined' ? {} : window) as unknown as Record<string, unknown>
const line = (y: number, color = 'currentColor', marker = false, from = 40, to = 260) => ({ color, ...(marker ? { marker } : {}), points: Array.from({ length: 23 }, (_, i) => [from + ((to - from) * i) / 22, y + 6 * Math.sin(i), marker ? 16 : 4] as [number, number, number]) })
const SAVED: GlassDrawing = { width: 600, height: 288, strokes: [line(60), line(120, '#ff383c'), line(180, '#0088ff', true)] }

export const Basic = () => <GlassDrawingCanvas aria-label="Sketch" onValueChange={(value) => { w().told = [...((w().told as unknown[]) ?? []), value] }} />
export const Many = () => <GlassDrawingCanvas aria-label="Sketch" defaultValue={{ width: 900, height: 600, strokes: Array.from({ length: 1000 }, (_, i) => line(10 + (i % 58) * 10, ['#ff383c', '#0088ff', 'currentColor'][i % 3], i % 7 === 0, 10 + (i % 30) * 20, 200 + (i % 30) * 20)) }} />
export const Empty = () => <GlassDrawingCanvas aria-label="Sketch" value={null} colors={[]} />
export const Long = () => <GlassDrawingCanvas labels={{ canvas: 'Eine Zeichnung mit einem außergewöhnlich langen Namen', hint: 'Zeichnen Sie hier mit dem Finger, einem Stift oder mit der Maus, ganz wie Sie möchten', thickness: 'Strichstärkeneinstellung', medium: 'Mittelbreit und gleichmäßig' }} colors={[{ value: '#ff383c', label: 'Feuerwehrautorot mit einem Stich ins Orange' }, '#0088ff']} />
export const Kept = () => <GlassDrawingCanvas aria-label="Kept" defaultValue={SAVED} onValueChange={(value) => { w().last = value }} />

export const Shown = () => {
  const [value, set] = useState<GlassDrawing | null>(SAVED)
  Object.assign(w(), { set, value, png: () => drawingToPng(value), svg: (o?: object) => drawingToSvg(value, o) })
  return (
    <div className="flex w-[700px] flex-col gap-4">
      <GlassDrawingCanvas aria-label="Large" value={value} onValueChange={set} />
      <GlassDrawingCanvas aria-label="Small" readOnly value={value} className="h-32 w-56" />
    </div>
  )
}
export const Refusing = () => <GlassDrawingCanvas aria-label="Sketch" value={SAVED} onValueChange={() => { w().calls = ((w().calls as number) ?? 0) + 1 }} />
export const Late = () => {
  const [value, set] = useState<GlassDrawing | null>(null)
  w().value = value
  return <GlassDrawingCanvas aria-label="Sketch" value={value} onValueChange={(next) => setTimeout(() => set(next), 80)} />
}
/** Gives back a copy each time, as one that keeps it in a store does. */
export const Copying = () => {
  const [value, set] = useState<GlassDrawing | null>(null)
  Object.assign(w(), { set, value })
  return <GlassDrawingCanvas aria-label="Sketch" value={value} onValueChange={(next) => set(JSON.parse(JSON.stringify(next)))} />
}
export const InForm = () => {
  const [off, turn] = useState(false)
  w().turn = turn
  return (
    <form
      className="flex w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onSubmit={(event) => {
        event.preventDefault()
        w().sent = new FormData(event.currentTarget).getAll('sketch')
      }}
      onReset={() => { w().resets = ((w().resets as number) ?? 0) + 1 }}
      ref={(form) => {
        const hear = (event: Event) => { w().changes = [...((w().changes as unknown[]) ?? []), [event.type, new FormData(form!).get('sketch') !== '']] }
        for (const type of ['input', 'change']) form?.addEventListener(type, hear)
        return () => { for (const type of ['input', 'change']) form?.removeEventListener(type, hear) }
      }}
    >
      <fieldset disabled={off} className="contents">
        <GlassField name="sketch">
          <GlassFieldLabel>Where is the damage?</GlassFieldLabel>
          <GlassDrawingCanvas required onValueChange={() => { w().calls = ((w().calls as number) ?? 0) + 1 }} />
          <GlassInputError match="valueMissing">Draw it first.</GlassInputError>
        </GlassField>
      </fieldset>
      <div className="flex gap-2">
        <GlassButton type="submit">Send</GlassButton>
        <GlassButton type="reset">Again</GlassButton>
      </div>
    </form>
  )
}
export const Off = () => {
  const [off, turn] = useState(false)
  w().turn = turn
  return <GlassDrawingCanvas aria-label="Sketch" disabled={off} defaultValue={SAVED} onValueChange={() => { w().calls = ((w().calls as number) ?? 0) + 1 }} />
}
export const Brush = () => {
  const [brush, set] = useState<GlassDrawingBrush>({ tool: 'marker', color: '#34c759', thickness: 6 })
  w().brush = brush
  return <GlassDrawingCanvas aria-label="Sketch" brush={brush} onBrushChange={set} onValueChange={(value) => { w().last = value }} />
}
/** A plan of ours under the ink. */
export const Over = () => (
  <GlassDrawingCanvas aria-label="Mark the scratch" className="w-full" onValueChange={(value) => { w().last = value }}>
    <svg role="img" aria-label="A plan" viewBox="0 0 400 200" className="block w-full">
      <rect width="400" height="200" fill="#dfe7ef" />
      <circle cx="200" cy="100" r="40" fill="#7a8fa6" />
    </svg>
  </GlassDrawingCanvas>
)
export const Own = () => <GlassDrawingCanvas id="mine" data-mine="yes" style={{ marginTop: 3 }} aria-label="Sketch" size="lg" className="h-96 w-80" toolbar />
export const Bare = () => <GlassDrawingCanvas aria-label="Sketch" toolbar={false} defaultBrush={{ color: '#ff383c', thickness: 8 }} onValueChange={(value) => { w().last = value }} />
export const InDialog = () => {
  const [open, setOpen] = useState(false)
  w().open = open
  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>Open</GlassButton>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogContent>
          <GlassDialogTitle>Sketch</GlassDialogTitle>
          <GlassDrawingCanvas aria-label="In a dialog" />
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
export const OverInk = () => (
  <GlassDrawingCanvas aria-label="Mark" colors={['currentColor', '#ff383c']}>
    <div className="h-60 bg-[#dfe7ef]" />
  </GlassDrawingCanvas>
)
