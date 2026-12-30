import { useState } from 'react'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
const W = ({ children }: any) => <div className="relative h-40 overflow-hidden rounded-3xl bg-teal-800">{children}</div>
export const Ends = () => { const [n, set] = useState(4), [m, setM] = useState(false), [log, say] = useState(''); const kinds = ['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const; return <div className="flex flex-col gap-4 p-4">
  <button onClick={() => set(n - 1)}>less</button><button onClick={() => set(n + 1)}>more</button><output id="out">{log}</output>
  <W><GlassCallControls id="a" startedAt={Date.now() - 3599_000} className="absolute bottom-4 inset-x-4">{kinds.slice(0, n).map((k) => <GlassCallControl key={k} kind={k} pressed={k === 'microphone' ? m : undefined} onPressedChange={k === 'microphone' ? setM : undefined} level={k === 'microphone' ? 0.7 : undefined} />)}<GlassCallAction onAction={() => new Promise((d) => setTimeout(() => { say(log + 'x'); d(0) }, 800))} /></GlassCallControls></W>
  <W><GlassCallControls id="b" size="md" status="Ringing" className="fixed bottom-4 inset-x-4"><GlassCallAction kind="decline" onAction={() => say('declined')} /><GlassCallAction kind="answer" onAction={() => say('answered')} /></GlassCallControls></W>
  <div className="relative h-52 rounded-3xl bg-amber-200"><GlassCallControls id="c" showLabels className="absolute top-4 right-4 max-w-md"><GlassCallControl kind="microphone" disabled /><GlassCallControl kind="screen" /><GlassCallAction className="w-20" /></GlassCallControls></div>
  <GlassCallControls id="d"><GlassCallAction /></GlassCallControls><GlassCallControls id="e" startedAt={null}>{null}</GlassCallControls>
</div> }
