import { useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const vase = (t: number, c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><path d="M150 60h100q-20 60 40 130t-50 170h-80q-110-90-50-170t40-130z" fill="${c}"/><circle cx="${200 + 70 * Math.sin(t)}" cy="230" r="${18 * Math.max(0, Math.cos(t))}" fill="#fff"/></svg>`)}`
const rooms = { clay: ['A vase from Vani', '#b5633f'], blue: ['A jar from Iznik', '#2d5fa0'], ash: ['An urn from Hallstatt', '#666'] } as const
type R = keyof typeof rooms
export function Museum() {
  const [ticket, setTicket] = useState<string | null>(null), [room, setRoom] = useState<R>('clay'), [likes, setLikes] = useState<R[]>([])
  const [wall, setWall] = useState<{ id: number; d: GlassDrawing }[]>([]), [mine, setMine] = useState<GlassDrawing | null>(null), [guide, setGuide] = useState(false), [light, setLight] = useState(70), [ring, setRing] = useState(true), [best, setBest] = useState<string[]>([])
  const images = Array.from({ length: 24 }, (_, i) => vase((i * Math.PI) / 12, rooms[room][1]))
  return <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <main className="mx-auto grid max-w-3xl gap-6 p-4">
      <div className="flex flex-wrap items-center gap-2"><h1 className="me-auto text-xl font-semibold">Museum of jars</h1>
        <GlassPopover><GlassPopoverTrigger>Comfort</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Comfort</GlassPopoverTitle><GlassControlCenter variant="bare" aria-label="Comfort"><GlassControlSlider label="Light" icon={<Glyph name="plus" />} min={20} value={light} onValueChange={setLight} /><GlassControlToggle columns={2} label="Ring" description={ring ? 'Shown' : 'Hidden'} icon={<Glyph name="check" />} pressed={ring} onPressedChange={setRing} /></GlassControlCenter></GlassPopoverContent></GlassPopover>
        <GlassButton onClick={() => setGuide(true)}>Audio guide</GlassButton></div>
      <GlassTabs aria-label="Room" value={room} onValueChange={(v) => setRoom(v as R)} options={Object.keys(rooms).map((v) => ({ value: v, label: v }))} />
      <GlassPanel className="grid gap-3 p-4"><div style={{ opacity: light / 100 }}><GlassViewer360 alt={rooms[room][0]} images={images} ring={ring} className="mx-auto max-w-72" /></div><div className="flex items-center gap-3"><p className="me-auto font-semibold">{rooms[room][0]}</p><GlassLikeButton key={room} variant="soft" label={`Like ${rooms[room][0]}`} count={12 + (likes.includes(room) ? 1 : 0)} pressed={likes.includes(room)} onPressedChange={(p) => setLikes(p ? [...likes, room] : likes.filter((x) => x !== room))} /></div></GlassPanel>
      <GlassMagnifier className="mx-auto w-full max-w-md" rest={{ x: 70, y: 40 }}><img alt="The pattern" src={images[0]} className="block w-full bg-[#eee]" /></GlassMagnifier>
      <GlassPoll multiple name="best" question="Which ones will you tell of?" voters={30} options={Object.keys(rooms).map((v, i) => ({ value: v, label: rooms[v as R][0], votes: 9 + i * 6 }))} value={best} onValueChange={(v) => setBest(v as string[])} />
      <section className="grid gap-3"><h2 className="font-semibold">Draw your own</h2><GlassDrawingCanvas aria-label="Your jar" value={mine} onValueChange={setMine} />
        <div className="flex gap-2"><GlassSoftButton disabled={!mine} onClick={() => { const d = mine!, id = Date.now(); setWall((w) => [{ id, d }, ...w]); setMine(null); toast('It hangs', { action: { label: 'Undo', onAction: () => { setWall((w) => w.filter((x) => x.id !== id)); setMine(d) } } }) }}>Hang it up</GlassSoftButton></div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">{wall.map((w, i) => <li key={w.id} className="grid gap-2"><GlassDrawingCanvas readOnly aria-label={`Jar ${wall.length - i}`} value={w.d} className="h-28" /><div className="flex gap-2"><GlassLikeButton variant="soft" size="sm" label={`Like jar ${wall.length - i}`} count={0} /><GlassSoftButton size="sm" onClick={() => setMine(w.d)}>Go on</GlassSoftButton></div></li>)}</ul></section>
      <p className="h-[500px]">The end of the way.</p>
    </main>
    <GlassBackToTop extended />
    <GlassDialog open={!ticket} onOpenChange={() => {}}><GlassDialogContent className="w-[30rem]"><GlassDialogTitle>Your ticket</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { log('ticket', v); await wait(500); if (/ 00/.test(v.ticket)) return { ticket: 'This one has been used.' }; setTicket(v.ticket) }}><GlassField name="ticket"><GlassFieldLabel>Number</GlassFieldLabel><GlassMaskedInput required uppercase mask="@@ ##-##" inputMode="none" className="w-full" literals /><GlassFieldError match="valueMissing">Type it in.</GlassFieldError></GlassField><GlassFormMessage /><GlassVirtualKeyboard size="sm" className="my-4 w-full" labels={{ enter: 'enter' }} /><GlassFormSubmit pendingLabel="Looking">Go in</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
    <GlassSheet side="bottom" open={guide} onOpenChange={setGuide}><GlassSheetContent><GlassSheetTitle>Audio guide</GlassSheetTitle><GlassSheetBody><GlassPlaylist className="w-full" title="Rooms" tracks={(Object.keys(rooms) as R[]).map((v) => ({ id: v, title: rooms[v][0], src: '/nowhere/' + v + '.mp3', duration: 60 }))} value={room} onValueChange={(v) => { log('guide', v); setRoom(v as R) }} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
