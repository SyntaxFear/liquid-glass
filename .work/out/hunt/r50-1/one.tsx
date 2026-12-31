import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const W: any = window
W.said ??= []
const Lines = ({ n = 80 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">{i % 5 ? `Line ${i}` : <a href="#x">Link {i}</a>}</p>)}</>
export const Top = () => <><main><Lines /></main><GlassBackToTop /></>
export const TopRing = () => <><Lines /><GlassBackToTop showProgress extended position="bottom-center" label="Nach oben" after={100} buttonClassName="bg-[#0088ff] text-white" material="tinted" className="z-50" style={{ opacity: 0.99 }} data-x="1" /></>
export const TopFrame = () => <div className="relative h-96"><div id="box" className="h-96 overflow-y-auto"><Lines /></div><GlassBackToTop className="absolute" size="md" /></div>
export const TopFab = () => <><Lines /><GlassBackToTop className="bottom-24" /><GlassFloatingActionButton label="New" actions={[{ label: 'Note', icon: <b>N</b>, onSelect() {} }, { label: 'Photo', icon: <b>P</b>, onSelect() {} }] as any} /></>
export const TopMine = () => <><Lines /><GlassBackToTop icon={<svg viewBox="0 0 24 24" data-mine=""><path d="M4 4h9" stroke="red" /></svg>} position="bottom-start" onClick={(e) => { W.said.push('c'); e.preventDefault() }} /></>

export function Lock() {
  const [locked, setLocked] = useState(false)
  return <div><GlassButton onClick={() => setLocked(true)}>Lock</GlassButton><a href="#a">A link</a>
    <GlassLockScreen locked={locked} onLockedChange={(v) => { W.said.push(v); setLocked(v) }} wallpaper="/bay.jpg"><GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup></GlassLockScreen></div>
}
export function LockCode() {
  const [locked, setLocked] = useState(true)
  return <div><GlassButton onClick={() => setLocked(true)}>Lock</GlassButton>
    <GlassLockScreen locked={locked} onLockedChange={setLocked} codeLength={6} hour12={false} time={new Date('2026-10-16T09:05Z')} timeZone="Asia/Tbilisi" locale="de" check={async (c) => { W.said.push(c); await new Promise((r) => setTimeout(r, 300)); if (c === '000000') throw new Error('net'); return c === '123456' }}
      labels={{ locked: 'Gesperrt', slide: 'Schieben', code: 'Code', checking: 'Prüfe', wrong: 'Falsch', cancel: 'Zurück' }}
      start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Camera" onClick={() => W.said.push('cam')}>C</GlassButton>} >
      {Array.from({ length: 12 }, (_, i) => <GlassItem key={i} title={`Note ${i}`} description="Words" />)}</GlassLockScreen></div>
}
export const LockInline = () => <div><button id="out">outside</button><div className="relative h-[560px] w-80 rounded-[40px]"><button id="in">inside</button><GlassLockScreen inline wallpaper={<div className="bg-orange-500" />} dim={0.2} onLockedChange={(v) => W.said.push(v)}><p>Hello</p></GlassLockScreen></div></div>
export const LockStuck = () => <GlassLockScreen locked onLockedChange={(v) => W.said.push(v)} />

export const Clocks = () => <div className="grid grid-cols-3 items-start gap-6" id="g"><GlassAnalogClock seconds aria-label="Local time" /><GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" /><GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />
  <GlassAnalogClock size="sm" at="2026-10-16T09:00Z" timeZone="Asia/Tbilisi" locale="ar-EG" numerals label="Tbilisi" /><GlassAnalogClock at="nonsense" emptyLabel="Keine Zeit" /><GlassCard className="p-5"><GlassAnalogClock variant="bare" seconds color="#ff3b30" at={Date.UTC(2026, 0, 1, 3, 15, 20)} timeZone="UTC" id="bare" data-k="1" /></GlassCard><GlassAnalogClock timeZone="Mars/One" /></div>
export function ClockTurn() { const [at, set] = useState('2026-10-16T09:00Z'); W.at = set; return <GlassAnalogClock at={at} timeZone="UTC" seconds /> }
