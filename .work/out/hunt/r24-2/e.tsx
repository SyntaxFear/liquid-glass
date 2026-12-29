import { useEffect, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
/** Locks itself after two quiet seconds once `Auto` is pressed, whatever is open. */
export function Auto() {
  const [locked, setLocked] = useState(false), [log, setLog] = useState<string[]>([]), [text, setText] = useState('')
  const soon = () => setTimeout(() => setLocked(true), 1500)
  return (
    <div className="flex flex-col gap-3 p-4">
      <GlassButton onClick={soon}>Lock soon</GlassButton>
      <GlassDialog><GlassDialogTrigger asChild><GlassButton>Write</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><GlassInput aria-label="Text" value={text} onChange={(e: any) => setText(e.target.value)} /><GlassSoftButton onClick={soon}>Lock soon</GlassSoftButton></GlassDialogContent></GlassDialog>
      <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setLocked(true)}>Lock now</GlassMenuItem><GlassMenuItem onSelect={() => { soon() }}>Lock soon</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { setLog((x) => [...x, String(l)]); setLocked(l) }} check={async (c) => { await wait(200); setLog((x) => [...x, c]); return c === '1234' }}>
        <GlassItemGroup><GlassItem title="Ana" description="Hello" onClick={() => toast('Read')} /></GlassItemGroup>
      </GlassLockScreen><output id="n">{log.join()}</output><GlassToaster />
    </div>
  )
}
/** A house plan: devices as points, with their battery, and a way to the next room. */
export function House() {
  const [room, setRoom] = useState('Kitchen'), [level, setLevel] = useState<Record<string, number | null>>({ Lamp: 15, Door: 80, Sensor: null }), [load, setLoad] = useState<string[]>([])
  useEffect(() => { if (!load.length) return; const t = setInterval(() => setLevel((l) => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, load.includes(k) && v !== null ? Math.min(100, v + 20) : v]))), 300); return () => clearInterval(t) }, [load])
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <GlassCard className="p-3">
        <h3 id="room">{room}</h3>
        <GlassHotspots aria-label="House">
          <svg viewBox="0 0 400 300" className="block h-auto w-full rounded-2xl"><rect width="400" height="300" fill={room === 'Kitchen' ? '#d9a441' : '#588b8b'} /><rect x="60" y="80" width="120" height="140" fill="#fff" /></svg>
          {Object.keys(level).map((k, i) => (
            <GlassHotspot key={k} x={20 + i * 25} y={30 + i * 20} label={k}>
              <GlassPopoverTitle>{k}</GlassPopoverTitle><GlassBattery value={level[k]} charging={load.includes(k)} label="Battery" />
              <GlassPopoverDescription>In the {room}</GlassPopoverDescription>
              <GlassSoftButton onClick={() => setLoad((l) => l.includes(k) ? l.filter((x) => x !== k) : [...l, k])}>{load.includes(k) ? 'Unplug' : 'Charge'}</GlassSoftButton><GlassPopoverClose>Done</GlassPopoverClose>
            </GlassHotspot>
          ))}
          <GlassHotspot x={95} y={50} label="Next room" mark="→" pulse={false} onClick={() => setRoom(room === 'Kitchen' ? 'Hall' : 'Kitchen')} />
        </GlassHotspots>
      </GlassCard>
      <GlassItemGroup>{Object.entries(level).map(([k, v]) => <GlassItem key={k} title={k} actions={<GlassBattery value={v} charging={load.includes(k)} aria-label={k} className="flex-row-reverse" />} />)}</GlassItemGroup>
      <GlassCard className="flex flex-wrap gap-4 p-4"><GlassBattery size="lg" value={level.Lamp} charging={load.includes('Lamp')} label="Lamp" /><GlassBattery size="md" value={0.5} max={1} label="Half" /><GlassBattery size="lg" value={3} label="Nearly nothing" /></GlassCard>
    </div>
  )
}
