import { useEffect, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import JoyDirections from '@/docs/demos/glass-joystick-directions'
import JoyTwo from '@/docs/demos/glass-joystick-two'
import JsonBig from '@/docs/demos/glass-json-viewer-log'
import ClockAt from '@/docs/demos/glass-analog-clock-places'
import LockCode from '@/docs/demos/glass-lock-screen-code'
export { JoyDirections, JoyTwo, JsonBig, ClockAt, LockCode }
const w = (typeof window === 'undefined' ? {} : window) as any
export const Joys = () => <div className="flex gap-4">
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassJoystick key={s} size={s} label={s} title={'T' + s} id={'j-' + s} color="tomato" format={({ x }) => 'x is ' + x} onValueChange={(v) => (w.v = v)} />)}
  <GlassJoystick aria-label="slow" id="j-de" locale="de" onHold={(v, s) => ((w.sum = (w.sum ?? 0) + v.x * 200 * s), (w.n = (w.n ?? 0) + 1))} />
</div>
const order = { id: 4120, status: 'paid', visitor: { city: 'Oslo', returning: { yes: 1 } }, items: [{ sku: 'LAMP-02', price: 48.5 }], 'a/b~c': { d: 1 }, m: new Map([['user', { deep: 1 }]]), s: new Set([1, 2]), big: 10n, when: new Date(0), none: undefined }
export const Json = () => { const [o, set] = useState<string[]>([]); return <div>
  <GlassJsonViewer id="un" title="order.json" data={order} search="Find" defaultExpanded={['/items', '/a~1b~0c']} onExpandedChange={(e) => (w.toldun = [...(w.toldun ?? []), e])} />
  <GlassJsonViewer id="con" title="own" data={order} search="Look" expanded={o} onExpandedChange={(e) => { (w.toldcon = [...(w.toldcon ?? []), e]); set(e) }} />
  <GlassJsonViewer id="w" aria-label="words" size="lg" variant="bare" data={{ a: [], b: {}, l: [1], o: { x: 1, y: 2 }, z: null }} copy={false} countLabel={(n, k) => `${n} ${k} st`} />
</div> }
export const Clocks = () => <div className="flex items-start gap-4">
  <GlassAnalogClock id="a" size="sm" numerals at="2026-10-16T09:00Z" timeZone="Asia/Tokyo" label="Tokyo" />
  <GlassAnalogClock id="b" className="w-52" at="2026-10-16T09:00Z" timeZone="UTC" seconds color="rgb(1, 2, 3)" locale="de" />
  <GlassAnalogClock id="c" size="md" at="never" emptyLabel="Nada" />
  <GlassAnalogClock id="d" size="lg" numerals={false} seconds aria-label="Local time" />
</div>
export const Lock = () => { const [l, set] = useState(false); w.lock = set; return <div style={{ height: 1500 }}>
  <GlassButton onClick={() => set(true)}>Lock</GlassButton>
  <GlassLockScreen locked={l} onLockedChange={(v) => { w.ev = [...(w.ev ?? []), v]; set(v) }} time={new Date('2026-10-16T09:05Z')} timeZone="Asia/Tbilisi" hour12 locale="en" codeLength={6} check={async (c) => { w.codes = [...(w.codes ?? []), c]; return (c === '123456' ? true : c === '222222' ? 'yes' : c === '333333' ? Promise.reject(1) : false) as any }}
    labels={{ locked: 'Zu', slide: 'Wisch', code: 'Kode', wrong: 'Nein', cancel: 'Weg' }} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Cam">C</GlassButton>}>
    <GlassItemGroup>{Array.from({ length: w.many ?? 12 }, (_, i) => <GlassItem key={i} title={'News ' + i} description="Now" />)}</GlassItemGroup>
  </GlassLockScreen></div> }
export const Box = () => <div className="flex gap-6">
  <div id="box" className="relative h-[560px] w-[320px] rounded-[40px] bg-white"><button id="under">Under</button><GlassLockScreen inline wallpaper={<div id="film" style={{ background: 'gold' }} />} dim={0.2} onLockedChange={(v) => (w.ev = v)} /></div>
  <button id="else" onClick={() => (w.else = 1)}>Else</button></div>
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
export const Tones = () => <div id="S" className="w-96"><GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9, tone: 'blue' }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} />
  <GlassStorageMeter label="Mac" max={128e9} data={[{ label: 'System', value: 41.2e9, tone: 'neutral' }, { label: 'Apps', value: 22.8e9 }, { label: 'Films', value: 6.1e9, tone: 'orange' }, { label: 'Music', value: 6.1e9 }]} /></div>
