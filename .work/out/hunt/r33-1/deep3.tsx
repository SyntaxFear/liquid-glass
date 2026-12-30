import { useMemo, useRef, useState } from 'react'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { ICONS } from './kit1'
const W = window as any
W.calls ??= []; const call = (n: string) => (...a: any[]) => { W.calls.push([n, ...a.map((x) => String(JSON.stringify(x)).slice(0, 80))]) }
/** A silent file, made here. */
const silent = (s: number) => { const n = 8000 * s, b = new DataView(new ArrayBuffer(44 + n)); const t = (o: number, x: string) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); t(0, 'RIFF'); b.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); t(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
const lines = Array.from({ length: 80 }, (_, i) => ({ time: i * 0.7, text: i % 9 === 8 ? '' : `Line ${i} of a song that goes on` }))
export function Song() {
  const audio = useRef<HTMLAudioElement>(null); const src = useMemo(() => silent(60), []); const [words, w] = useState(true), [player, p] = useState(true), [n, s] = useState(0); Object.assign(W, { words: w, player: p, song: s, audio })
  return <div>{player && <audio key={n} ref={audio} src={src} muted controls />}{words && <GlassLyrics lines={n ? lines.map((l) => ({ ...l, text: l.text && 'Other ' + l.text })) : lines} media={audio} className="w-80" />}<div className="h-[1500px]" /></div>
}
/** All in tabs whose panels come and go; the page keeps what is chosen. */
export function Tabs() {
  const [tab, t] = useState('a'); W.tab = t; const [at, sAt] = useState(40); W.at = sAt
  const [code, sCode] = useState('a\nb'), [draw, sDraw] = useState<any>(null), [icon, sIcon] = useState<string | null>('map-4'), [font, sFont] = useState<string | null>('Verdana'), [top, sTop] = useState(2), [keys, sKeys] = useState('mod+j'), [plan, sPlan] = useState([{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Wall', start: '2026-10-19' }])
  W.kept = () => JSON.stringify({ code, n: draw?.strokes.length ?? 0, icon, font, top, keys, plan: plan[0].start })
  return <div className="grid gap-4"><GlassTabs aria-label="Which" value={tab} onValueChange={t as any} options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'None' }]} />
    {tab === 'a' && <div className="grid w-[600px] gap-4">
      <GlassLyrics lines={lines} value={at} onValueChange={sAt} className="h-40 w-80" />
      <GlassCodeEditor aria-label="Code" value={code} onValueChange={sCode} rows={2} maxRows={3} />
      <GlassDrawingCanvas aria-label="Sheet" value={draw} onValueChange={sDraw} className="h-60" />
      <GlassIconPanel icons={ICONS} value={icon} onValueChange={sIcon} /><GlassFontPicker aria-label="Font" value={font} onValueChange={sFont} />
      <GlassCardStack aria-label="Pile" value={top} onValueChange={sTop} className="w-60">{[0, 1, 2, 3].map((i) => <p key={i}>Card {i}</p>)}</GlassCardStack>
      <GlassShortcutRecorder aria-label="Keys" value={keys} onValueChange={sKeys} /><GlassGanttChart aria-label="Plan" tasks={plan} onTasksChange={sPlan as any} now="2026-10-14" /><GlassHeatmapDays aria-label="Runs" data={Array.from({ length: 700 }, (_, i) => ({ date: new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10), value: i % 9 }))} />
    </div>}</div>
}
/** Keys, plan, drawing, editor and pile in a dialog: Escape is theirs first. */
export function Modal() {
  const [o, s] = useState(true); const [k, sk] = useState('mod+k')
  return <GlassDialog open={o} onOpenChange={(v) => { call('dialog')(v); s(v) }}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Settings</GlassDialogTitle><div className="mt-3 grid gap-3">
    <GlassShortcutRecorder aria-label="Search" value={k} onValueChange={sk} /><GlassShortcutRecorder aria-label="Note" defaultValue="alt+n" />
    <GlassGanttChart aria-label="Plan" defaultTasks={[{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }]} now="2026-10-14" onTasksChange={call('plan')} />
    <GlassDrawingCanvas aria-label="Sheet" className="h-52" onValueChange={call('draw')} />
    <GlassCardStack aria-label="Pile" className="w-60" onValueChange={call('stack')}><GlassSpotlightCard className="p-3">One <GlassSpotlightCard className="p-3">Inner</GlassSpotlightCard></GlassSpotlightCard><p>Two</p></GlassCardStack></div></GlassDialogContent></GlassDialog>
}
