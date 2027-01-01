import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
const S = ['Ask', 'Look', 'Answer', 'Done']
/** A tour of a drawing: a button beside it goes on from the step that is read. */
export function Flow() { const [a, set] = useState<string | null>('Ask'); return <div className="p-6"><div className="w-96"><GlassFlowDiagram aria-label="Loan" data={S.slice(1).map((to, i) => ({ from: S[i], to }))} active={a} onActiveChange={set} /></div><GlassButton onClick={() => set(S[(S.indexOf(a ?? '') + 1) % 4])}>Next</GlassButton><p data-s="">{a ?? 'none'}</p></div> }
const D = S.map((of, i) => ({ of, a: i + 3, b: 6 - i }))
export function Radar() { const [a, set] = useState<number | null>(0); return <div className="p-6"><div className="w-96"><GlassRadarChart aria-label="Marks" data={D} x="of" series={[{ key: 'a' }]} active={a} onActiveChange={set} /></div><GlassButton onClick={() => set(((a ?? -1) + 1) % 4)}>Next</GlassButton><p data-s="">{a === null ? 'none' : S[a]}</p></div> }
export function Scatter() { const [a, set] = useState<number | null>(0); return <div className="p-6"><div className="w-96"><GlassScatterPlot aria-label="Marks" data={D} x="a" y="b" label="of" active={a} onActiveChange={set} /></div><GlassButton onClick={() => set(((a ?? -1) + 1) % 4)}>Next</GlassButton><p data-s="">{a === null ? 'none' : S[a]}</p></div> }
/** Left to itself: a press elsewhere puts it away, as before. */
export function Own() { return <div className="p-6"><div className="w-96"><GlassFlowDiagram aria-label="Loan" data={S.slice(1).map((to, i) => ({ from: S[i], to }))} defaultActive="Look" onActiveChange={(x) => ((window as any).heard ??= []).push(x)} /></div><GlassButton>Else</GlassButton></div> }
