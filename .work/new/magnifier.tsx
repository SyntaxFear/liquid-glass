import { useEffect, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'

type W = Window & { use?: unknown; ref?: HTMLElement | null; theirs?: string[] }
const w = () => window as W
/** Red says how far from the left it is, green how far from the top: a point of it says where it is from. */
const grid = (cells = 20, blue = 0) => {
  let all = ''
  for (let x = 0; x < cells; x++) for (let y = 0; y < cells; y++) all += `<path fill="rgb(${x * 12},${y * 12},${blue})" d="M${x} ${y}h1.02v1.02h-1.02z"/>`
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 ${cells} ${cells}">${all}</svg>`)}`
}
const PIC = grid()
const pic = <img src={PIC} alt="A grid" />
const SIZE = 'size-[400px]'

export const Basic = () => <GlassMagnifier className="aspect-[3/2] max-w-96">{pic}</GlassMagnifier>
export const Many = () => (
  <div className="flex flex-col gap-4">
    <GlassMagnifier className="aspect-video w-64" rest={{ x: 50, y: 50 }}>{pic}</GlassMagnifier>
    <GlassMagnifier className="aspect-square w-20 rounded-lg" size="lg" rest={{ x: 0, y: 100 }} zoom={8}>{pic}</GlassMagnifier>
    <GlassMagnifier className="aspect-square w-24" disabled>{pic}</GlassMagnifier>
    <GlassMagnifier className="w-full">
      <p className="p-6 text-sm">Words of every length, Donaudampfschifffahrtsgesellschaftskapitänsmütze among them, and no picture at all.</p>
    </GlassMagnifier>
  </div>
)
export const Empty = () => <GlassMagnifier className="h-32 w-40">{null}</GlassMagnifier>
export function Driven() {
  const [{ key, ...more }, use] = useState<{ key?: string }>({})
  useEffect(() => void Object.assign(w(), { use, theirs: [] }), [])
  const say = (what: string) => () => void w().theirs?.push(what)
  return (
    <div>
      <input aria-label="before" className="w-20" />
      <GlassMagnifier key={key} ref={(el) => void (w().ref = el)} id="mine" data-mine="" style={{ marginTop: 7 }} className={SIZE} onPointerDown={say('down')} onPointerMove={say('move')} onPointerUp={say('up')} onPointerLeave={say('leave')} {...more}>
        {pic}
      </GlassMagnifier>
      <input aria-label="after" className="w-20" />
    </div>
  )
}
export const Rests = () => <GlassMagnifier className={SIZE} rest={{ x: 25, y: 75 }}>{pic}</GlassMagnifier>
/** On white and on sand, with nothing under it: the shadow of each size has to run out by itself. */
export const Shadows = () => (
  <div className="flex w-[1100px]">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassMagnifier key={size} size={size} rest={{ x: 50, y: 35 }} className="h-[560px] w-1/3 rounded-none">
        <div className={`h-[560px] ${size === 'md' ? 'bg-[#ece4d6]' : 'bg-white'}`} />
      </GlassMagnifier>
    ))}
  </div>
)
/** The larger picture is blue; it is the lens's alone. */
export const Detail = () => <GlassMagnifier className={SIZE} detail={grid(20, 255)}>{pic}</GlassMagnifier>
/** The picture that is asked for is not there; and one from another address that may not be read. */
export const Broken = () => (
  <div className="flex flex-col gap-4">
    <GlassMagnifier className={SIZE}><img src="data:image/png;base64,AAAA" alt="Lost" /></GlassMagnifier>
    <GlassMagnifier className={SIZE} detail="data:image/png;base64,AAAA">{pic}</GlassMagnifier>
  </div>
)
/** A picture from another address that may not be read: the test says which. */
export function Elsewhere() {
  const [src, use] = useState('')
  useEffect(() => void Object.assign(w(), { use }), [])
  return <GlassMagnifier className={SIZE}>{src && <img src={src} alt="A grid" />}</GlassMagnifier>
}
export function Changes() {
  const [blue, setBlue] = useState(0)
  useEffect(() => void Object.assign(w(), { use: () => setBlue(255) }), [])
  return <GlassMagnifier className={SIZE}><img src={grid(20, blue)} alt="A grid" /></GlassMagnifier>
}
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>The grid</GlassDialogTitle>
      <GlassMagnifier className="aspect-square w-64">{pic}</GlassMagnifier>
    </GlassDialogContent>
  </GlassDialog>
)
export const InPage = () => (
  <div style={{ height: 3000, paddingTop: 200 }}>
    <GlassMagnifier className="size-[340px]">{pic}</GlassMagnifier>
  </div>
)
export const InSet = () => (
  <fieldset disabled>
    <GlassMagnifier className={SIZE}>{pic}</GlassMagnifier>
  </fieldset>
)
export const OnCards = () => (
  <div className="grid grid-cols-2">
    {['#0a8f43', '#d0212b', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-5">
          <GlassMagnifier className="aspect-video w-full" size="sm" rest={{ x: 30, y: 25 }}>
            <p className="p-4 text-[11px]">Small print on the card itself, with nothing of its own behind it: the lens has to show the colour of the card.</p>
          </GlassMagnifier>
        </GlassCard>
      </div>
    ))}
  </div>
)
