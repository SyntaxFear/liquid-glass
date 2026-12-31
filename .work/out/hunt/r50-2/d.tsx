import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
const W = () => window as any
const log = (k: string, v: any) => void ((W().log ??= {})[k] ??= []).push(v)
const send = (e: any) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].join('&')) }
const Text = ({ n = 30 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-3">Paragraph {i} <a href="#x">link {i}</a></p>)}</>

export const Head = () => (
  <main className="px-4">
    <GlassPageHeader title="Svaneti" description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => log('share', 1)}>Share</GlassSoftButton>} />
    <Text />
  </main>
)
export const HeadSet = () => (
  <main className="px-4">
    <section id="s1"><GlassPageHeader className="top-20" title="First part" level={2} description={<>A line <a href="#d">deep</a></>} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => log('back', 1)}>All trips</button></GlassPageHeaderBack>} actions={<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onClick={() => log('del', 1)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu>}><GlassChip>Hard</GlassChip></GlassPageHeader><Text n={20} /></section>
    <section id="s2"><GlassPageHeader title="Second part" level={2} /><Text n={20} /></section>
    <GlassPageHeader sticky={false} title="Members" level={3} actions={<GlassSoftButton size="lg">Add</GlassSoftButton>} />
    <div className="h-80 overflow-auto" id="box"><GlassPageHeader title="Boxed" level={4} back={<GlassPageHeaderBack href="#b">Up</GlassPageHeaderBack>} /><Text n={20} /></div>
  </main>
)
export function Rec() {
  const [keys, setKeys] = useState('mod+k')
  useShortcut(keys, () => log('open', keys))
  return <div className="flex flex-col gap-3"><GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={(k) => { log('v', k); setKeys(k) }} onRecordingChange={(r) => log('r', r)} /><output id="k">{keys}</output><input aria-label="after" /></div>
}
export const RecSet = () => (
  <form onSubmit={send} className="flex flex-col gap-3">
    <GlassField name="save"><GlassFieldLabel>Save</GlassFieldLabel><GlassShortcutRecorder required placeholder="None yet" refuse={(k) => (k === 'mod+s' ? 'Taken by Save' : null)} size="lg" className="w-48" /><GlassFieldError /></GlassField>
    <GlassShortcutRecorder aria-label="Shoot" bare name="shoot" defaultValue="space" labels={{ press: 'Drück', clear: 'Weg' }} />
    <GlassShortcutRecorder aria-label="Off" disabled name="off" defaultValue="mod+x" />
    <GlassButton type="submit">Go</GlassButton>
  </form>
)
export function Call() {
  const [m, setM] = useState(false), [c, setC] = useState(false), [s, setS] = useState(false)
  const [start] = useState(() => Date.now() - 3723000)
  return (
    <div className="relative h-[600px] bg-[linear-gradient(120deg,#225,#a53,#2a6)]">
      <GlassCallControls startedAt={start} className="absolute inset-x-0 bottom-6">
        <GlassCallControl kind="microphone" pressed={m} onPressedChange={setM} level={0.7} shortcut="mod+d" />
        <GlassCallControl kind="camera" pressed={c} onPressedChange={setC} />
        <GlassCallControl kind="screen" pressed={s} onPressedChange={(v, d) => { log('s', [v, !!d]); setS(v) }} />
        <GlassCallAction kind="leave" onAction={() => { log('leave', 1); return new Promise((_, no) => setTimeout(() => no(new Error('net')), 1200)) }} onActionError={(e: any) => log('err', e.message)} />
      </GlassCallControls>
    </div>
  )
}
export function CallIn() {
  const [st, set] = useState('Ana is calling')
  return <GlassCallControls status={st} showLabels size="xl"><GlassCallAction kind="decline" /><GlassCallControl kind="hand" label="Hand hoch" tone="orange" defaultPressed /><GlassCallAction kind="answer" label="Take it" onAction={() => set('Connected')} /></GlassCallControls>
}
