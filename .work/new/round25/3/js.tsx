import { useEffect, useRef, useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const W: any = { en: 'Camera', de: 'Kameraschwenkgeschwindigkeit', ka: 'კამერის მოძრაობის სიჩქარე', ar: 'سرعة الكاميرا' }
export const Places = () => <Everywhere of={(c, i) => <GlassJoystick key={i} label={W[document.documentElement.lang]} size={(['md', 'lg', 'sm'] as const)[i % 3]} className={c} />} />
export const Single = () => <GlassJoystick label={W[document.documentElement.lang]} />
export const Later = () => <LaterTab><GlassJoystick label="Cam" /></LaterTab>
// a camera on a server: it moves with onHold, sends at most every 100 ms, and the connection goes now and then
export function Camera() {
  const [on, setOn] = useState(true), pan = useRef({ x: 0, y: 0 }), out = useRef<HTMLOutputElement>(null), [log, setLog] = useState<string[]>([]), last = useRef(0), [open, setOpen] = useState(true)
  return <div className="flex flex-col items-start gap-4"><GlassJoystick label="Camera" disabled={!on} onHold={(v, s) => { pan.current.x += v.x * 90 * s; pan.current.y += v.y * 90 * s; out.current!.textContent = `${pan.current.x.toFixed(0)} ${pan.current.y.toFixed(0)}`; if (performance.now() - last.current > 100) { last.current = performance.now() } }} onValueChange={(v) => setLog((l) => [...l, `${v.x},${v.y}`])} /><output ref={out} data-out="" /><button onClick={() => setTimeout(() => setOn((o) => !o), 600)}>toggle</button><p data-log="">{log.join(' ')}</p></div>
}
const LW: any = { de: { locked: 'Gesperrt', slide: 'Zum Entsperren schieben', code: 'Sicherheitscode eingeben', checking: 'Wird überprüft', wrong: 'Der Code ist nicht richtig. Bitte noch einmal.', cancel: 'Abbrechen' }, ka: { locked: 'დაბლოკილია', slide: 'გასახსნელად გადაასრიალეთ', code: 'შეიყვანეთ კოდი', checking: 'მოწმდება', wrong: 'კოდი არასწორია. სცადეთ ხელახლა.', cancel: 'გაუქმება' }, ar: { slide: 'اسحب للفتح', code: 'أدخل الرمز', wrong: 'رمز غير صحيح', cancel: 'إلغاء' }, en: {} }
export function Lock() {
  const [l, setL] = useState(true), [n, setN] = useState(0), lang = document.documentElement.lang
  return <div><button data-lock="" onClick={() => setL(true)}>Lock</button><p data-n="">{n}</p><GlassLockScreen locked={l} onLockedChange={(x) => { setL(x); setN((n) => n + 1) }} labels={LW[lang]} codeLength={6} check={(c) => new Promise((r) => setTimeout(() => r(c === '123456'), 300))} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Camera">C</GlassButton>}><GlassItemGroup>{Array.from({ length: 6 }, (_, i) => <GlassItem key={i} title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />)}</GlassItemGroup></GlassLockScreen></div>
}
export const Frames = () => <Everywhere of={(c, i) => <div key={i} className="relative h-[420px] w-full min-w-0 max-w-[300px] overflow-clip rounded-3xl bg-neutral-200"><p>below</p><GlassLockScreen inline labels={LW[document.documentElement.lang]}>{'note'}</GlassLockScreen></div>} />
// A kiosk: locks itself after 1.5 s of nothing, with a list that has its own dialogs; keeps what was typed
export function Kiosk() {
  const [l, setL] = useState(false), t = useRef(0), arm = () => { clearTimeout(t.current); t.current = window.setTimeout(() => setL(true), 1500) }
  useEffect(() => { addEventListener('keydown', arm); addEventListener('pointerdown', arm); return () => { removeEventListener('keydown', arm); removeEventListener('pointerdown', arm) } }, [])
  return <div className="p-6"><label>Order <input data-order="" className="border" /></label><GlassButton>Send</GlassButton><GlassLockScreen locked={l} onLockedChange={setL} /></div>
}
