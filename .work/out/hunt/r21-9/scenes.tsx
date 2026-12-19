import { useEffect, useState } from 'react'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassTrace, GlassTraceSources } from '@/components/liquid-glass/glass-trace'

const log = (...x: unknown[]) => ((window as any).log ??= []).push(x)
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><path fill="#cfe3ee" d="M0 0h800v600H0z"/><path fill="#c8402f" d="M100 100h300v300H100z"/></svg>')}`

export function PromptFail() {
  const [n, setN] = useState(0)
  return (
    <GlassPromptInput className="w-96" accept="*" placeholder="Ask" upload={async (file) => { log('upload', file.name); await new Promise((r) => setTimeout(r, 300)); if (!(window as any).works) throw 'No signal'; return 'id-1' }}
      onSend={(p) => { log('send', p.text, p.files.map((f) => [f.file.name, f.result]), p.mentions); setN(n + 1); if (p.text === 'fail') return new Promise((_, no) => setTimeout(no, 400)); if (p.text === 'wait') return new Promise((ok) => setTimeout(ok, 1500)) }}
      commands={[{ value: 'plan', label: '/plan', text: 'Make a plan ' }, { value: 'clear', label: '/clear', onSelect: () => log('clear') }]}
      mentions={[{ value: 'ana', label: 'Ana Beridze' }, { value: 'kofi', label: 'Kofi Mensah' }]}>
      <GlassPromptTool icon={<i>o</i>} onClick={() => log('tool')}>Press</GlassPromptTool>
      <GlassPromptModel models={[{ value: 'a', label: 'Fast' }, { value: 'b', label: 'Careful' }]} disabled />
    </GlassPromptInput>
  )
}
export function TraceLive() {
  const [on, setOn] = useState(true)
  useEffect(() => { const t = setTimeout(() => setOn(false), 1500); return () => clearTimeout(t) }, [])
  return (
    <div className="w-96">
      <GlassTrace data-testid="t" defaultOpen running={on} steps={[{ id: 'a', kind: 'think', title: 'Thinking', status: on ? 'running' : 'done', detail: 'Some thoughts here' }]} />
      <GlassTraceSources sources={Array.from({ length: 9 }, (_, i) => ({ title: `Page ${i}`, url: `https://www.example${i}.com/x` }))} />
    </div>
  )
}
export function Files() {
  return (
    <GlassAttachmentGroup aria-label="Files">
      <GlassAttachment file={{ name: 'One.png', size: 3000 }} src={pic} alt="One" />
      <GlassAttachment file={{ name: 'Two.png', size: 3000 }} src={pic} alt="Two" variant="row" />
      <GlassAttachment file={{ name: 'Three.pdf', size: 3000 }} size="lg" />
      <GlassAttachment file={{ name: 'Four.pdf', size: 3000 }} size="sm" onRemove={() => log('remove')} />
      <GlassAttachment file={{ name: 'Five.pdf', size: 3000 }} variant="tile" size="lg" />
    </GlassAttachmentGroup>
  )
}
export function Chat() {
  const [n, setN] = useState(20)
  const [first, setFirst] = useState(0)
  const [chat, setChat] = useState(0)
  ;(window as any).add = (k = 1) => setN((x) => x + k)
  ;(window as any).chat = () => setChat((x) => x + 1)
  return (
    <GlassMessageScroller key={chat} aria-label="Chat" className="h-80 w-96" onReachStart={first > -10 ? () => { log('older'); return new Promise<void>((ok, no) => setTimeout(() => { if ((window as any).fails) return no(); setFirst((x) => x - 5); ok() }, 500)) } : undefined}>
      {Array.from({ length: n - first }, (_, i) => i + first).map((i) => <GlassMessage key={i} name={i % 2 ? 'Ana' : 'Kofi'} time="9:41" actions={<GlassMessageAction label="Reply">x</GlassMessageAction>}>{`Message ${i}`}</GlassMessage>)}
    </GlassMessageScroller>
  )
}
export function Words() {
  return (
    <div className="w-96">
      <GlassMarker>Yesterday</GlassMarker>
      <GlassMessage name="Ana" time="9:41" actions={<GlassMessageAction label="Reply">x</GlassMessageAction>}>{'Two\nlines'}</GlassMessage>
      <GlassMessage from="me" status="read" time="9:42" onReact={(e) => log('react', e)} reactions={[{ emoji: 'A', count: 2, mine: true, label: 'Nino' }]}>Mine</GlassMessage>
      <GlassMessage variant="plain" name="Guide" actions={<GlassMessageAction label="Good">x</GlassMessageAction>}>Plain</GlassMessage>
      <GlassMarker variant="plain" tone="green">Joined</GlassMarker>
      <GlassAudioPlayer data-testid="none" label="None" src="/missing.mp3" />
    </div>
  )
}
export function Quiz() {
  return (
    <GlassQuestionnaire aria-label="Q" onComplete={(a) => { log('done', a); if (!(window as any).works) return Promise.reject() }} onAnswersChange={(a) => log('change', a)} questions={[
      { id: 'a', title: 'One?', options: [{ value: 'x', label: 'X' }, { value: 'y', label: 'Y' }], other: true, required: true },
      { id: 'b', type: 'multiple', title: 'Many?', options: [{ value: 'p', label: 'P' }, { value: 'q', label: 'Q' }], other: true },
      { id: 'c', type: 'scale', title: 'Scale?', min: 1, max: 10, minLabel: 'low', maxLabel: 'high' },
      { id: 'd', type: 'text', title: 'Text?' },
    ]} />
  )
}
export function PlainBox() { return <div data-box="" className="h-80 w-96 overflow-y-auto">{Array.from({ length: 25 }, (_, i) => <p key={i} className="h-[90px]">Message {i}</p>)}</div> }
export function Bare() { return <GlassMessageScroller aria-label="Bare" className="h-80 w-96">{Array.from({ length: 25 }, (_, i) => <GlassMessage key={i} name={i % 2 ? 'Ana' : 'Kofi'} time="9:41">{`Message ${i}`}</GlassMessage>)}</GlassMessageScroller> }
import { GlassMessageScroller as NewScroller } from './scroller-new'
const Long = ({ of: Box }: { of: typeof GlassMessageScroller }) => {
  const [n, setN] = useState(25)
  ;(window as any).add = () => setN((x) => x + 1)
  return <div style={{ height: 1600 }}><Box aria-label="Bare" className="h-80 w-96">{Array.from({ length: n }, (_, i) => <GlassMessage key={i} name={i % 2 ? 'Ana' : 'Kofi'} time="9:41">{`Message ${i}`}</GlassMessage>)}</Box></div>
}
export const LongOld = () => <Long of={GlassMessageScroller} />
export const LongNew = () => <Long of={NewScroller} />
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
function tone() { const n = 16000, d = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((w, i) => d.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128 + 90 * Math.sin(i / 5)); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) }
export function Lazy() { const [a] = useState(() => [tone(), tone()]); return <div className="flex flex-col gap-3"><GlassAudioPlayer preload="none" src={a[0]} label="lazy" duration={2} /><GlassAudioPlayer preload="none" src={a[1]} label="given" duration={2} peaks={[1, 0.2, 1, 0.2]} /></div> }
export function Voice() { const [off, setOff] = useState(false); (window as any).off = () => setOff(true); return <GlassVoiceInput maxDuration={1} disabled={off} onSend={(r) => log('send', Math.round(r.duration), r.blob.type, r.text)} onCancel={() => log('cancel')} onOpenChange={(o) => log('open', o)} /> }
export function Lazy2() { const [a] = useState(() => [tone(), tone(), tone()]); return <div className="flex flex-col gap-3"><GlassAudioPlayer src={a[0]} label="plain" /><GlassAudioPlayer src={a[1]} label="said" duration={2} /><GlassAudioPlayer preload="none" src={a[2]} label="none" /></div> }
import { GlassAudioPlayer as NewPlayer } from './audio-new'
export function Lazy3() { const [a] = useState(() => [tone(), tone()]); return <div className="flex flex-col gap-3"><GlassAudioPlayer src={a[0]} label="old" /><NewPlayer src={a[0]} label="new" /><NewPlayer preload="none" duration={2} src="/two.wav" label="none" /><NewPlayer preload="none" duration={2} peaks={[1, 0.3]} src="/two.wav" label="given" /></div> }
