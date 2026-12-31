import { useEffect, useRef, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
const W = () => window as any
const log = (k: string, v: any) => void ((W().log ??= {})[k] ??= []).push(v)

export function Joy() {
  const [at, set] = useState({ x: 100, y: 100 })
  const [off, turn] = useState(false)
  useEffect(() => { W().turnOff = turn }, [])
  return (
    <div className="flex flex-wrap gap-6 pb-[900px]">
      <GlassJoystick label="Camera" id="cam" data-x="1" title="Camera stick" className="ms-2" onHold={({ x, y }, s) => { log('hold', [x, y, s]); set((p) => ({ x: p.x + x * 200 * s, y: p.y - y * 200 * s })) }} onValueChange={(v) => log('cam', `${v.x},${v.y}`)} disabled={off} />
      <GlassField><GlassFieldLabel>Crane</GlassFieldLabel><GlassJoystick size="lg" axis="y" color="tomato" format={(v) => `up ${v.y}`} onValueChange={(v) => log('crane', `${v.x},${v.y}`)} /></GlassField>
      <GlassJoystick size="sm" aria-label="Walk" directions={4} deadZone={0.4} locale="de" onValueChange={(v) => log('walk', `${v.x},${v.y}`)} />
      <fieldset disabled><GlassJoystick label="Off" onValueChange={(v) => log('off', v)} /></fieldset>
      <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Steer</GlassDialogTitle><GlassJoystick label="In dialog" onValueChange={(v) => log('dlg', `${v.x},${v.y}`)} /></GlassDialogContent></GlassDialog>
      <output id="at">{Math.round(at.x)},{Math.round(at.y)}</output>
    </div>
  )
}
export function Conf() {
  const [saved, set] = useState(80)
  const [won, win] = useState(false)
  const [n, more] = useState(0)
  return (
    <div className="flex flex-col items-start gap-4 p-20">
      <GlassConfetti active={saved >= 100} className="mt-2" id="box" onEnd={() => log('end', performance.now())}>
        <GlassProgressCircle value={saved} label="For the bicycle" />
      </GlassConfetti>
      <GlassButton onClick={() => set((s) => s + 10)}>Save 10</GlassButton>
      <GlassButton onClick={() => set(80)}>Spend</GlassButton>
      <GlassButton onClick={() => win((w) => !w)}>Win</GlassButton>
      <GlassConfetti active={won} count={999} spread={20} colors={['rgb(1,200,3)']} onEnd={() => log('end2', 1)} />
      <GlassButton onClick={(event) => { void throwConfetti(event.currentTarget, { count: 30, spread: 0 }).then(() => log('p', 1)); more(n + 1) }}>Throw {n}</GlassButton>
      <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Well done</GlassDialogTitle><GlassButton onClick={() => void throwConfetti({ x: 300, y: 300 })}>Again</GlassButton><GlassButton onClick={() => log('under', 1)}>Under</GlassButton></GlassDialogContent></GlassDialog>
    </div>
  )
}
export const ConfStart = () => <GlassConfetti active onEnd={() => log('end', 1)}><b>Won</b></GlassConfetti>
const pic = (i: number, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="hsl(${(i * 360) / n} 70% 60%)"/><text x="150" y="170" font-size="80">${i}</text></svg>`)}`
const photos = Array.from({ length: 36 }, (_, i) => pic(i, 36))
export const View = () => <div className="w-80"><GlassViewer360 alt="A chair of oak" images={photos} onValueChange={(v) => log('v', v)} onValueCommit={(v) => log('c', v)} id="v" /></div>
export function ViewSet() {
  const [side, set] = useState(0)
  return (
    <div className="flex flex-col gap-3 pb-[900px]">
      <div className="w-80"><GlassViewer360 alt="A shoe" images={photos} value={side} onValueChange={(v) => { log('v', v); set(v) }} onValueCommit={(v) => log('c', v)} autoPlay duration={4} ratio="4 / 3" fit="cover" label="Turn the shoe" playLabel="Go" pauseLabel="Halt" locale="de" /></div>
      <GlassButton onClick={() => set(180)}>Back</GlassButton><GlassButton onClick={() => set(270)}>Left</GlassButton><output id="side">{side}</output>
      <div className="w-60"><GlassViewer360 alt="B" images={photos} reverse ring={false} defaultValue={90} onValueChange={(v) => log('b', v)} className="h-72" /></div>
      <fieldset disabled className="w-60"><GlassViewer360 alt="C" images={photos.slice(0, 1).concat('/nope.jpg')} onValueChange={(v) => log('off', v)} /></fieldset>
    </div>
  )
}
export const Keys = () => <div><GlassInput aria-label="Name" inputMode="none" onKeyDown={(e) => log('kd', e.key)} />
<GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></div>
export function KeysSet() {
  const [mail, set] = useState('')
  const area = useRef<HTMLTextAreaElement>(null)
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&')) }} className="flex flex-col gap-3">
        <GlassInput name="mail" type="email" required aria-label="Mail" value={mail} maxLength={12} onChange={(e) => set(e.target.value.toLowerCase().replace(/ /g, ''))} />
        <GlassInput name="amount" type="number" aria-label="Amount" />
        <div contentEditable suppressContentEditableWarning id="ed" className="rounded border p-2">Hi</div>
        <GlassVirtualKeyboard extra={['@', '.com', '-', '_', '/', '#6']} labels={{ enter: 'Go' }} listen layout="qwertz" id="kb1" />
      </form>
      <GlassTextarea ref={area} aria-label="Note" />
      <GlassVirtualKeyboard target={area} layout={{ rows: ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю'] }} size="sm" locale="ru" id="kb2" className="w-full" />
      <GlassVirtualKeyboard layout={{ rows: ['abc', 'def', 'ghi'], shifted: ['123', '456', '789'] }} disabled id="kb3" className="h-80 w-72" />
    </div>
  )
}
