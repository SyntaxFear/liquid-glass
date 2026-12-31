import { useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import A1 from '@/docs/demos/glass-stopwatch-basic'
import A2 from '@/docs/demos/glass-stopwatch-plain'
import B1 from '@/docs/demos/glass-shortcut-recorder-basic'
import B2 from '@/docs/demos/glass-shortcut-recorder-settings'
import B3 from '@/docs/demos/glass-shortcut-recorder-bare'
import C1 from '@/docs/demos/glass-word-cloud-basic'
import C2 from '@/docs/demos/glass-word-cloud-seasons'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const useP = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); W.n = (W.n ?? 0) + 1; return p }
export const Demos = () => <main className="flex flex-col items-center gap-8 p-4"><A1 /><A2 /><B1 /><B2 /><B3 /><C1 /><C2 /></main>
export const Watch = () => { const p = useP(); return <main className="p-4" key={p.k}><GlassStopwatch id="k" aria-label="Run" onLapsChange={(l) => log('laps', l)} onRunningChange={(r, ms) => log('run', r, ms)} onReset={() => log('reset')} {...p} /></main> }
export const Kept = () => { const [run, setRun] = useState(false); const [laps, setLaps] = useState<number[]>([]); return <main className="p-4"><button id="ext" onClick={() => setRun(!run)}>ext</button><GlassStopwatch aria-label="Run" running={run} onRunningChange={(r, ms) => { log(r, ms); setRun(r) }} laps={laps} onLapsChange={setLaps} precision={1} size="lg" /><output>{laps.join()}</output></main> }
export const Rec = () => { const p = useP(); const ref = useRef<HTMLButtonElement>(null); W.ref = ref; const [keys, setKeys] = useState('mod+k'); useShortcut(keys, () => log('opened'))
  return <main className="grid justify-items-start gap-5 p-4"><form id="f" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={(k) => { log('v', k); setKeys(k) }} onRecordingChange={(r) => log('rec', r)} /><GlassField name="two"><GlassFieldLabel>Second</GlassFieldLabel><GlassShortcutRecorder required ref={ref} onValueChange={(k) => log('two', k)} {...p} /><GlassFieldError /></GlassField><button>Send</button><button type="reset">Reset</button></form><GlassShortcutRecorder name="three" form="f" defaultValue="alt+f4" size="lg" aria-label="three" /></main> }
export const Cloud = () => { const p = useP(); return <main className="p-4"><GlassWordCloud id="k" aria-label="What guests wrote" data={[{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }]} format={(v) => `${v} times`} onActiveChange={(a) => log(a)} {...p} /></main> }
export const Pics = () => <main className="flex flex-col items-center gap-6 p-4">
  <GlassStopwatch aria-label="a" size="lg" defaultValue={36e5 * 11 + 754321} defaultLaps={[61000, 59000, 3e5]} lapName={(n) => `Runde ${n}`} fastestLabel="Schnellste" slowestLabel="Langsamste" startLabel="Weiter" resetLabel="Zurücksetzen" locale="de" />
  <GlassStopwatch aria-label="b" size="sm" disabled precision={1} />
  <GlassShortcutRecorder aria-label="c" size="sm" className="w-48" value="mod+alt+shift+backspace" /><GlassShortcutRecorder aria-label="d" size="lg" className="w-full rounded-2xl" placeholder="Nothing yet, press to choose your own keys for it" /><GlassShortcutRecorder aria-label="e" disabled value="mod+k" material="tinted" />
  <GlassWordCloud aria-label="f" height={160} defaultActive={1} className="max-w-md" data={[{ label: 'very good service', value: 9, tone: 'green' }, { label: 'loud', value: 9, tone: 'red' }, { label: 'fine', value: 1 }, { label: 'zero', value: 0 }, { label: 'none', value: null }]} />
</main>
