// A model railway: the layout with its switches, one train under the hand, the timetable in code, and the fleet.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import type { GlassCodeToken } from '@/components/liquid-glass/glass-code-tokens'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const layout = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 120 60"><path fill="#7fa86b" d="M0 0h120v60H0z"/><path d="M20 10h80a20 20 0 0 1 0 40H20a20 20 0 0 1 0-40zM30 10l20 20h40l10 20" fill="none" stroke="#4b3f35" stroke-width="2"/></svg>')}`
const WORDS = /(\b(?:at|go|stop|wait|blow)\b)|(\d\d:\d\d|\d+)|(#.*)|("[^"]*"?)/g
/** The timetable's own small language. */
const colours = (code: string): GlassCodeToken[][] => code.split('\n').map((l) => { const out: GlassCodeToken[] = []; let at = 0; for (const m of l.matchAll(WORDS)) { if (m.index! > at) out.push({ text: l.slice(at, m.index) }); out.push({ text: m[0], kind: (m[1] ? 'keyword' : m[2] ? 'number' : m[3] ? 'comment' : 'string') as any }); at = m.index! + m[0].length } if (at < l.length) out.push({ text: l.slice(at) }); return out })
const PLAN = `# The morning
at 06:10 go "Coast Express"
at 06:40 stop "Lower Town"
  wait 2
at 07:05 go "Coast Express"`
const SWITCHES = [{ id: 'A', x: 25, y: 17, name: 'North points' }, { id: 'B', x: 42, y: 50, name: 'Yard points' }, { id: 'C', x: 83, y: 83, name: 'South points' }]
type Train = { code: string; name: string }
export function App() {
  const [page, setPage] = useState<'layout' | 'plan' | 'fleet' | 'keys'>('layout'), [set, setSet] = useState<Record<string, boolean>>({ A: true }), [open, setOpen] = useState<string | null>(null)
  const [speed, setSpeed] = useState(0), sp = useRef(0), [time, setTime] = useState(Date.UTC(2027, 0, 1, 6, 0)), [run, setRun] = useState(true), [fast, setFast] = useState(true)
  const [plan, setPlan] = useState<string | null>(null), [keys, setKeys] = useState<Record<string, string>>({ Whistle: 'w', Stop: 'space' }), [hearing, setHearing] = useState(false), [whistles, setWhistles] = useState(0)
  const [fleet, setFleet] = useState<Train[]>([{ code: 'CE-01', name: 'Coast Express' }]), [adding, setAdding] = useState(false), [scan, setScan] = useState(false), [code, setCode] = useState('')
  const [log, setLog] = useState<GlassActivityEntry[]>([])
  const tell = (action: string) => setLog((l) => [{ id: 'e' + l.length, people: [{ name: 'Ada Finn' }], action, time: Date.now() }, ...l].slice(0, 30))
  useEffect(() => { if (!run) return; const t = setInterval(() => setTime((x) => x + (fast ? 6e4 : 1e3)), fast ? 250 : 1000); return () => clearInterval(t) }, [run, fast])
  useShortcut(keys.Whistle, () => { say('whistle'); setWhistles((n) => n + 1); tell('blew the whistle') }, { enabled: !hearing && !!keys.Whistle } as any)
  const push = useCallback((v: { y: number }, s: number) => { sp.current = Math.max(-40, Math.min(120, sp.current + v.y * 90 * s)); setSpeed(Math.round(sp.current)) }, [])
  const halt = () => { sp.current = 0; setSpeed(0); tell('stopped the train') }
  const turn = (id: string, on: boolean) => { say(`${id} ${on}`); setSet((s) => ({ ...s, [id]: on })); tell(`set ${id} to ${on ? 'through' : 'branch'}`) }
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white"><main className="mx-auto flex max-w-4xl flex-col gap-5 p-4">
      <div className="flex flex-wrap items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Attic Line</h1><GlassTabs aria-label="Pages" value={page} onValueChange={setPage} options={[{ value: 'layout', label: 'Layout' }, { value: 'plan', label: 'Plan' }, { value: 'fleet', label: 'Fleet' }, { value: 'keys', label: 'Keys' }]} /></div>
      {page === 'layout' && <>
        <GlassHotspots aria-label="Points" className="overflow-hidden rounded-2xl"><img src={layout} width={1200} height={600} alt="The track from above" className="h-auto w-full" />{SWITCHES.map((s) => <GlassHotspot key={s.id} x={s.x} y={s.y} mark={s.id} pulse={false} side="right" label={s.name} open={open === s.id} onOpenChange={(o) => setOpen((n) => (o ? s.id : n === s.id ? null : n))} cardClassName="w-60"><GlassPopoverTitle>{s.name}</GlassPopoverTitle><GlassPopoverDescription>{set[s.id] ? 'Straight through' : 'To the branch'}</GlassPopoverDescription><div className="mt-3 flex items-center justify-between"><Switch label="Through" checked={!!set[s.id]} onChange={(c) => turn(s.id, c)} /><GlassPopoverClose>Done</GlassPopoverClose></div></GlassHotspot>)}<GlassHotspot x={100} y={0} label="Turn the lights on" mark="☼" pulse={false} onClick={() => say('lights')} /></GlassHotspots>
        <GlassBentoGrid>
          <GlassBentoTile variant="glass" title={<h2>Throttle</h2>} description="Push to go faster"><div className="flex items-center justify-center gap-4"><GlassJoystick axis="y" size="sm" aria-label="Throttle" onHold={push} onValueChange={(v) => say(`t ${v.y.toFixed(2)}`)} format={(v) => (v.y > 0 ? 'faster' : v.y < 0 ? 'slower' : 'as it is')} /><GlassButton size="sm" onClick={halt}>Stop</GlassButton></div></GlassBentoTile>
          <GlassBentoTile variant="glass" title={<h2>Speed</h2>}><div className="flex justify-center"><GlassGauge value={speed} min={-40} max={120} size="sm" aria-label="Speed" /></div></GlassBentoTile>
          <GlassBentoTile variant="glass" down={2} title={<h2>Railway time</h2>} description="A day in six minutes"><div className="flex flex-col items-center gap-4"><GlassAnalogClock at={time} timeZone="UTC" size="md" aria-label="Railway time" /><Switch label="Runs" checked={run} onChange={setRun} /><Switch label="Fast" checked={fast} onChange={setFast} /></div></GlassBentoTile>
          <GlassBentoTile across={2} title={<h2>What was done</h2>}><div className="max-h-40 overflow-y-auto"><GlassActivityFeed size="sm" aria-label="What was done" groupByDay={false} items={log} empty="Nothing yet" /></div></GlassBentoTile>
        </GlassBentoGrid></>}
      {page === 'plan' && <GlassForm className="max-w-xl" onSubmit={async (v: any) => { say('plan ' + JSON.stringify(v)); await wait(600); if (!/go/.test(v.plan)) return { plan: 'No train ever leaves.' }; setPlan(v.plan); tell('wrote a new plan') }}>
        <GlassField name="title"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue="Winter" className="w-full" /></GlassField>
        <GlassField name="plan"><GlassFieldLabel>Timetable</GlassFieldLabel><GlassCodeEditor required lang="plan" highlight={colours} defaultValue={plan ?? PLAN} rows={6} maxRows={10} wrap /><GlassFieldHint>at, go, stop, wait and blow.</GlassFieldHint><GlassFieldError match="valueMissing">Write one line at least.</GlassFieldError></GlassField>
        <div className="flex items-center gap-3"><GlassFormMessage sent="The trains know." className="ps-4" /><GlassButton type="reset" className="ms-auto">Back to before</GlassButton><GlassFormSubmit>Use it</GlassFormSubmit></div></GlassForm>}
      {page === 'fleet' && <div className="flex max-w-xl flex-col gap-4"><GlassItemGroup aria-label="Trains">{fleet.map((t) => <GlassItem key={t.code} title={t.name} description={t.code} />)}</GlassItemGroup><GlassButton className="self-start" onClick={() => setAdding(true)}>Add a train</GlassButton></div>}
      {page === 'keys' && <div className="flex max-w-sm flex-col gap-4">{['Whistle', 'Stop'].map((k) => <GlassField key={k}><GlassFieldLabel>{k}</GlassFieldLabel><GlassShortcutRecorder bare className="w-full" value={keys[k]} onRecordingChange={setHearing} refuse={(x) => (Object.entries(keys).some(([o, v]) => o !== k && v === x) ? 'Taken' : null)} onValueChange={(v) => { say(`${k}=${v}`); setKeys((o) => ({ ...o, [k]: v })) }} /></GlassField>)}<p role="status">{whistles} whistles</p></div>}
    </main>
    <GlassDialog open={adding} onOpenChange={(o) => { setAdding(o); if (!o) { setCode(''); setScan(false) } }}><GlassDialogContent><GlassDialogTitle>Add a train</GlassDialogTitle>
      <GlassForm className="mt-4" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); setFleet((f) => [...f, { code: v.code, name: v.name }]); tell(`added ${v.name}`); setAdding(false) }}><GlassField name="code"><GlassFieldLabel>Code under it</GlassFieldLabel><GlassInput required value={code} onValueChange={setCode} className="w-full" /></GlassField>
        {scan ? <Scan onCode={(c) => { setCode(c); setScan(false) }} /> : <GlassButton type="button" size="sm" onClick={() => setScan(true)}>Scan it</GlassButton>}
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /></GlassField>
        <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Add</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog></div>
  )
}
function Scan({ onCode }: { onCode: (c: string) => void }) {
  const [stream, setStream] = useState<MediaStream>(), n = useRef(0)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; const draw = () => { n.current++; x.fillStyle = '#655'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(220, 180, 200, 90) }; draw(); const t = setInterval(draw, 100), m = c.captureStream(); setStream(m); return () => { clearInterval(t); m.getTracks().forEach((k) => k.stop()) } }, [])
  const detector: GlassBarcodeDetector = { detect: async () => (n.current > 18 ? [{ rawValue: 'NB-22', format: 'code_128', boundingBox: { x: 220, y: 180, width: 200, height: 90 } }] : []) }
  return stream ? <GlassBarcodeScanner defaultActive manual={false} stream={stream} detector={detector} onScan={({ value }) => { say('scan ' + value); setTimeout(() => onCode(value), 700) }} className="w-full" /> : null
}
