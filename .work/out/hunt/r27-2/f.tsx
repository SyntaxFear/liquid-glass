import { useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640"><rect width="360" height="640" fill="${c}"/></svg>`)}`
const people = ['Ana', 'Ben', 'Cy'].map((name, i) => ({ id: name, name, stories: Array.from({ length: 3 - i }, (_, k) => ({ id: name + k, src: pic(['#a33', '#3a3', '#33a'][k]), alt: `${name} ${k}`, caption: `Caption ${k}`, when: '2h' })) }))
export function Story() {
  const [seen, setSeen] = useState<string[]>([])
  return <div className="flex flex-col gap-3"><GlassStoryViewer people={people} duration={1.5} onSeen={(s) => setSeen((x) => [...x, s.id!])} actions={(p) => <input aria-label={`Answer ${p.name}`} className="h-10 w-full rounded-full bg-black/50 px-4" />} /><output data-seen>{seen.join()}</output></div>
}
export function Apps() {
  const [log, setLog] = useState('')
  return <div className="flex items-center gap-3"><GlassAppSwitcher defaultValue="b" onValueChange={setLog} apps={['Mail', 'Bank', 'Calendar and events', 'Docs', 'Notes'].map((l, i) => ({ value: 'abcde'[i], label: l, color: i ? '#168529' : undefined, disabled: i === 3 }))} /><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu><GlassButton>Go</GlassButton><output data-log>{log}</output></div>
}
export function Bat() { const [v, setV] = useState<number | null>(15); return <div className="flex flex-col items-start gap-4"><GlassBattery value={v} label="Phone" /><GlassBattery size="md" value={v} charging label="Watch" /><div className="flex gap-6"><GlassBattery size="lg" value={v} label="Car" /><GlassProgressCircle value={v ?? 0} aria-label="x" /></div><button data-up onClick={() => setV(82)}>up</button><button data-none onClick={() => setV(null)}>none</button></div> }
export function Votes() {
  const o = [{ value: 'a', label: 'At the lake', votes: 41 }, { value: 'b', label: 'On the roof', votes: 28 }, { value: 'c', label: 'Office', votes: 0 }]
  const [m, setM] = useState<string[]>([]); const [log, setLog] = useState<string[]>([])
  const [srv, setSrv] = useState<string | null>(null)
  return <div className="flex max-w-sm flex-col gap-4"><GlassPoll data-a question="Where?" options={o} onValueChange={(v) => setLog((l) => [...l, v])} /><GlassPoll data-b multiple question="Which?" options={o} voters={50} value={m} onValueChange={(v) => { setLog((l) => [...l, '[' + v.join('+') + ']']); setTimeout(() => setM(v), 150) }} /><GlassPoll data-c question="Server?" options={o} value={srv} onValueChange={(v) => setTimeout(() => setSrv(v), 100)} /><output data-log>{log.join()}</output></div>
}
export function Rad() {
  const [log, setLog] = useState<string[]>([]); const [d, setD] = useState(false)
  const i = <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
  const items = ['Photo', 'Note', 'Place', 'Song', 'Dialog'].map((label) => ({ label, icon: i, onSelect: () => { setLog((l) => [...l, label]); if (label === 'Dialog') setD(true) } }))
  return <div className="flex h-96 items-center justify-center"><GlassRadialMenu label="Add" items={items} /><GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle><input aria-label="t" /></GlassDialogContent></GlassDialog><output data-log>{log.join()}</output></div>
}
