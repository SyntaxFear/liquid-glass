import { Component } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><path fill="#c84" d="M0 0h90v160H0z"/></svg>')
const people = ['Nino', 'Mateo', 'Yuki', 'Ana', 'Lena', 'Kofi'].map((n) => ({ id: n, name: n, stories: [{ src: pic, alt: 'a' }] }))
const opts = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }]
const ppl = ['Yuki Ono', 'Ana Beridze', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber'].map((name, i) => ({ id: name, name, score: 1204 - i * 40 }))
const all: Record<string, (c: string) => any> = {
  receipt: (c) => <GlassReceipt className={c} title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'a', title: 'Enamel mug', price: 24, quantity: 2 }]} />,
  receiptbare: (c) => <GlassReceipt variant="bare" className={c} title="North & Pine" items={[{ id: 'a', title: 'Enamel mug', price: 24, quantity: 2 }]} />,
  code: (c) => <GlassCodeEditor className={c} title="a.ts" lang="ts" defaultValue={'const a = 1\nexport default a'} />,
  draw: (c) => <GlassDrawingCanvas className={c} aria-label="Sketch" />,
  flow: (c) => <GlassFlowDiagram className={c} aria-label="Flow" nodes={[{ id: 'a', label: 'A guest asks', description: 'By letter' }]} data={[{ from: 'a', to: 'b' }, { from: 'b', to: 'c', label: 'Yes' }]} />,
  flowh: (c) => <GlassFlowDiagram orientation="horizontal" className={c} aria-label="Flow h" data={[{ from: 'a', to: 'b' }, { from: 'b', to: 'c', label: 'Yes' }]} />,
  call: (c) => <GlassCallControls className={c} startedAt={Date.now()}><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallAction /></GlassCallControls>,
  story: (c) => <GlassStoryViewer className={c} people={people} />,
  signin: (c) => <GlassSignInButtons className={c}><GlassSignInButton value="e">Continue with email</GlassSignInButton><GlassSignInButton value="p">Continue with a passkey</GlassSignInButton></GlassSignInButtons>,
  signglass: (c) => <GlassSignInButtons variant="glass" layout="row" className={c}><GlassSignInButton value="e">Email</GlassSignInButton><GlassSignInButton value="p">Passkey</GlassSignInButton></GlassSignInButtons>,
  signone: (c) => <GlassSignInButtons><GlassSignInButton className={c} value="e">Continue with email</GlassSignInButton></GlassSignInButtons>,
  cascader: (c) => <GlassCascader aria-label="Place" options={opts} className={c} />,
  font: (c) => <GlassFontPicker aria-label="Font" className={c} />,
  board: (c) => <GlassLeaderboard aria-label="B" items={ppl} className={c} />,
  boardp: (c) => <GlassLeaderboard aria-label="Bp" podium items={ppl} className={c} />,
  clock: (c) => <GlassAnalogClock className={c} label="Oslo" />,
  clockb: (c) => <GlassAnalogClock variant="bare" className={c} />,
  result: (c) => <GlassResultPage className={c} title="Paid" actions={<GlassResultPageAction>Go</GlassResultPageAction>}>Your trip is booked.</GlassResultPage>,
  resultb: (c) => <GlassResultPage title="Paid" actions={<GlassResultPageAction className={c}>Go to my trips</GlassResultPageAction>} />,
  progress: (c) => <GlassScrollProgress className={`static ${c}`} />,
  qitem: (c) => <GlassQuickLook files={[{ name: 'a.txt', content: 'x' }]}><GlassQuickLookItem index={0} className={c}>a.txt</GlassQuickLookItem></GlassQuickLook>,
  totop: (c) => <GlassBackToTop after={0} className={c} />,
  callone: (c) => <GlassCallControls><GlassCallControl kind="microphone" className={c} /><GlassCallAction className={c} /></GlassCallControls>,
}
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
const P = () => decodeURIComponent(new URLSearchParams(location.search).get('d')!.split('/')[2] ?? '').replace('~', '/')
const W = () => new URLSearchParams(location.search).get('d')!.split('/')[3] ?? 'block'
export const One = () => { const w = W(), c = P(); return <div style={{ padding: 16 }}>{Object.entries(all).map(([k, C]) => <Held key={k}><div data-k={k} style={{ marginBottom: 12, position: 'relative', isolation: 'isolate', ...(w === 'flex' ? { display: 'flex' } : w === 'col' ? { display: 'flex', flexDirection: 'column' } : w === 'grid' ? { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' } : { display: 'flow-root' }) }}>{C(c)}</div><div data-r={k} style={{ height: 0, overflow: 'hidden', position: 'relative', ...(w === 'flex' ? { display: 'flex' } : w === 'col' ? { display: 'flex', flexDirection: 'column' } : w === 'grid' ? { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' } : { display: 'flow-root' }) }}><div className={c}>x</div></div></Held>)}</div> }
