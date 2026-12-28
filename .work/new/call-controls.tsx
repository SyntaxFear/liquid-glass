import { useEffect, useRef, useState } from 'react'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="6" /></svg>
const All = ({ onAction }: { onAction?: () => unknown }) => <><GlassCallControl kind="microphone" onPressedChange={(on) => say(`mic ${on}`)} shortcut="mod+d" /><GlassCallControl kind="camera" defaultPressed /><GlassCallControl kind="screen" /><GlassCallAction onAction={onAction} /></>
export const Basic = () => <GlassCallControls><All onAction={() => say('leave')} /></GlassCallControls>
export const Many = () => <GlassCallControls startedAt={0} showLabels>{(['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const).map((k) => <GlassCallControl key={k} kind={k} />)}<GlassCallControl label="Notes" icon={<Dot />} /><GlassCallAction kind="answer" /><GlassCallAction kind="decline" /><GlassCallAction /></GlassCallControls>
export const None = () => <GlassCallControls />
export const Long = () => <GlassCallControls showLabels status="დაკავშირება მიმდინარეობს, გთხოვთ ცოტა ხანს დაელოდოთ, მალე გიპასუხებენ"><GlassCallControl kind="screen" label="Bildschirmübertragungseinstellungen" /><GlassCallControl kind="hand" label="ხელის აწევა" /><GlassCallAction label="مغادرة المكالمة" /></GlassCallControls>
/** window.level(n) */
export const Voice = () => { const [l, set] = useState<number>(0); w().level = set; return <GlassCallControls><GlassCallControl kind="microphone" level={l} /></GlassCallControls> }
/** The work is the test's: window.done(), window.fail() */
export const Waits = () => { const [there, set] = useState(true); w().leave = () => set(false); return there ? <GlassCallControls><GlassCallAction kind="answer" onAction={() => { say('answer'); return new Promise<void>((a, b) => { w().done = a; w().fail = () => b(new Error('no line')) }) }} onActionError={(e) => say(String(e))} /></GlassCallControls> : null }
export const Throws = () => <GlassCallControls><GlassCallAction onAction={() => { throw new Error('now') }} onActionError={(e) => say(String(e))} /></GlassCallControls>
/** window.since(ms ago | null), window.status(words) */
export const Clock = () => { const [at, set] = useState<number | null>(null); const [s, put] = useState(''); w().since = (ago: number | null) => set(ago === null ? null : Date.now() - ago); w().words = put; return <GlassCallControls startedAt={at} status={s}><GlassCallControl kind="microphone" /></GlassCallControls> }
export const Refusing = () => <GlassCallControls><GlassCallControl kind="microphone" pressed={false} onPressedChange={(on) => say(on)} /></GlassCallControls>
export const Off = () => <GlassCallControls><GlassCallControl kind="microphone" disabled /><GlassCallControl kind="camera" /><GlassCallAction disabled onAction={() => say('leave')} /></GlassCallControls>
export const Own = () => { const r = useRef<HTMLButtonElement>(null); w().ref = r; return <GlassCallControls id="own" data-x="1" aria-label="Meeting" size="xl" className="w-80"><GlassCallControl ref={r} kind="microphone" id="mic" tone="orange" onClick={() => say('click')} /><GlassCallAction id="end" className="w-24" onClick={(e) => { say('stop'); e.preventDefault() }} onAction={() => say('leave')} /></GlassCallControls> }
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say('sent') }}><GlassCallControls><All /></GlassCallControls></form>
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><button>before</button><GlassCallControls><All /></GlassCallControls></GlassDialogContent></GlassDialog>
export const Again = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, []); return <div data-draws={n}><GlassCallControls startedAt={5}><GlassCallControl kind="microphone" level={0.5} /><GlassCallControl label="Notes" icon={<Dot />} /><GlassCallAction icon={<Dot />} onAction={() => {}} /></GlassCallControls></div> }
/** Over a dark film on a light page, and the other way round. */
export const Over = () => <div className="relative isolate h-72 w-[30rem]"><button aria-label="Film" onClick={() => say('film')} className="absolute inset-0 bg-[#101215] dark:bg-[#faf6ea]" /><GlassCallControls showLabels size="xl" className="absolute inset-x-0 bottom-5"><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /></GlassCallControls></div>
