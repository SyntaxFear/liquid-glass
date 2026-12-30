import { useState } from 'react'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const W = (typeof window === 'undefined' ? {} : window) as any
W.log = []
const log = (s: string) => W.log.push(s)
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="6" /></svg>
export function Lock() {
  const [locked, set] = useState(true)
  return <div className="p-6"><button>Outside</button>
    <div id="box" className="relative mt-4 h-[560px] w-full max-w-sm rounded-3xl"><button>Inside</button>
      <GlassLockScreen inline locked={locked} onLockedChange={() => { log('asked'); if (W.may) set(false) }} hour12={false} timeZone="Asia/Tbilisi" time={new Date('2026-06-01T10:05:00Z')} wallpaper={<div id="wall" className="size-full bg-teal-700" />}
        start={<GlassButton size="lg" aria-label="Torch" className="w-12 px-0!"><I /></GlassButton>} end={<GlassButton size="lg" aria-label="Camera" className="w-12 px-0!"><I /></GlassButton>}>
        {Array.from({ length: 12 }, (_, i) => <p key={i} className="p-3">News {i}</p>)}</GlassLockScreen></div></div>
}
export function Ring() {
  const [n, setN] = useState(4)
  return <div className="p-6"><button onClick={() => setN(3)}>fewer</button>
    <div id="cut" className="relative h-80 w-full overflow-hidden rounded-3xl border"><GlassRadialMenu label="Corner" className="absolute right-4 bottom-4" onOpenChange={(o) => log('open ' + o)} items={['Apple', 'Bread', 'Cake', 'Date', 'Egg'].slice(0, n + 1).map((label, i) => ({ label, icon: <I />, disabled: i === 1, onSelect: () => log(label) }))} /></div>
    <div className="mt-40 mb-40 flex justify-center"><GlassRadialMenu label="Top" spread="top" items={['One', 'Two', 'Three'].map((label) => ({ label, icon: <I />, onSelect: () => log(label) }))} /></div></div>
}
export function Forms() {
  const [v, setV] = useState<string | number | null>('b')
  const [slot, setSlot] = useState<string | null>('2026-10-16T09:00')
  const [slots, setSlots] = useState<any[]>(['2026-10-16T09:00', { value: '2026-10-16T09:30', label: 'Half ten', disabled: true }, '2026-10-16T17:30', '2026-11-02T12:00'])
  W.takeSlot = () => setSlots((s) => s.slice(1))
  return <form className="flex max-w-xl flex-col gap-8 p-6" onSubmit={(e) => { e.preventDefault(); log('form ' + JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}>
    <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker intro={false} defaultValue={null} required options={['S', 'M', 'L', 'XL']} /></GlassField>
    <GlassWheelPicker intro={false} aria-label="Refuses" value={v} onValueChange={(x: any) => { log('v ' + x); if (x !== 'c') setV(x) }} options={['a', 'b', 'c', { value: 'd', label: 'Dee', disabled: true }, 'e']} />
    <GlassWheelPicker intro={false} aria-label="Two" ><GlassWheel loop aria-label="Way" options={['N', 'E', 'S', 'W']} name="way" /><GlassWheel aria-label="Kg" unit="kg" options={[1, 2, 3, 4, 5, 6, 7, 8]} defaultValue={3} name="kg" /></GlassWheelPicker>
    <GlassBookingSlots aria-label="Visit" name="slot" today="2026-10-15" hourCycle={24} weekStartsOn={1} slots={slots} value={slot} onValueChange={setSlot}><p>Clock of Tbilisi</p></GlassBookingSlots>
    <GlassBookingSlots aria-label="Empty" slots={[]} empty="Nobody is free" />
    <GlassHoldButton duration={400} resetAfter={600} successLabel="Done" onConfirm={() => log('held')}>Hold me</GlassHoldButton>
    <GlassHoldButton duration={400} errorLabel="Did not go" onConfirmError={(e) => log('err ' + (e as Error).message)} onConfirm={() => { throw new Error('x') }}>Hold and fail</GlassHoldButton>
    <button type="submit">Send all</button><button type="reset">Reset all</button>
  </form>
}
export function Scan() {
  const [w] = useState(() => ({ detect: async () => (W.codes ?? []).map((rawValue: string) => ({ rawValue, format: 'ean_13', boundingBox: { x: 40, y: 40, width: 80, height: 40 }, cornerPoints: [] })) }))
  const [stream] = useState(() => { if (typeof document === 'undefined') return undefined; const c = document.createElement('canvas'); c.width = 320; c.height = 240; const g = c.getContext('2d')!; setInterval(() => { g.fillStyle = '#777'; g.fillRect(0, 0, 320, 240) }, 60); return c.captureStream(15) })
  return <div className="flex max-w-md flex-col gap-8 p-6"><div id="s1"><GlassBarcodeScanner continuous manual={false} detector={w as any} stream={stream} onScan={(s) => log('scan ' + s.value)} onActiveChange={(a) => log('active ' + a)} /></div>
    <div id="s2"><GlassBarcodeScanner onScan={(s) => log('typed ' + JSON.stringify(s))} /></div></div>
}
export function Ask() {
  const [version, setV] = useState(1)
  const [cats, setC] = useState([{ id: 'need', label: 'Necessary', required: true }, { id: 'stat', label: 'Statistics' }] as any[])
  const { choice, ask, forget } = useCookieConsent({ storageKey: 'shop', version })
  return <main className="p-6"><GlassCookieConsent storageKey="shop" version={version} align="center" categories={cats} onConsent={(c) => log(JSON.stringify(c))} />
    <p id="now">{JSON.stringify(choice)}</p><button onClick={ask}>ask</button><button onClick={forget}>forget</button><button onClick={() => setV(2)}>v2</button><button onClick={() => setC((c) => [...c, { id: 'ads', label: 'Ads' }])}>newcat</button></main>
}
export function Res() {
  const [k, setK] = useState<any>('pending')
  return <main className="p-6"><button onClick={() => setK('error')}>error</button><button onClick={() => setK('warning')}>warning</button><button onClick={() => setK('done')}>done</button>
    <GlassResultPage kind={k} title={'It is ' + k} level={3} actions={<><GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction><GlassResultPageAction variant="quiet">Other</GlassResultPageAction></>}>Words of {k}</GlassResultPage></main>
}
