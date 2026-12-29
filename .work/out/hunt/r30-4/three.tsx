import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
const PLACES = [
  { value: 'asia', label: 'Asia', children: [{ value: 'jp', label: 'Japan', children: [{ value: 'kyo', label: 'Kyoto' }, { value: 'osa', label: 'Osaka' }] }] },
  { value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'por', label: 'Porto' }] }] },
]
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...v: any[]) => void w.log.push(v)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const tile = ({ x, y }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="${(x + y) % 2 ? '#dfe9dc' : '#cfe0ea'}" d="M0 0h256v256H0z"/></svg>`)}`
const at = () => { const e = document.activeElement as any; return e?.getAttribute('aria-label') ?? (e?.textContent || e?.tagName).slice(0, 30) }
const Page = ({ children }: any) => <main className="p-4 flex flex-col items-start gap-4">{children}<GlassButton>after</GlassButton></main>
/** A dialog of the page's own around a part, which the part's callback shuts. */
const Held = ({ children, pop }: any) => { const [o, set] = useState(false); const shut = () => flushSync(() => set(false)); return pop
  ? <Page><GlassPopover open={o} onOpenChange={set}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Box</GlassPopoverTitle>{children(shut)}</GlassPopoverContent></GlassPopover></Page>
  : <Page><GlassDialog open={o} onOpenChange={set}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Box</GlassDialogTitle>{children(shut)}</GlassDialogContent></GlassDialog></Page> }

export const CascForm = () => { const [v, set] = useState<string[] | null>(null); const f = useRef<HTMLFormElement>(null); return <Page><form ref={f} onSubmit={(e) => { e.preventDefault(); say('submit', String(new FormData(e.currentTarget).get('place'))) }}><GlassCascader name="place" aria-label="Place" options={PLACES} value={v} onValueChange={(n, o) => { flushSync(() => set(n)); say('value', n?.join('/') ?? null, o.map((x) => x.label).join('/'), String(new FormData(f.current!).get('place'))); f.current!.requestSubmit() }} onOpenChange={(x) => say('open', x)} /></form></Page> }
export const CascDialog = () => <Held>{(shut: any) => <GlassCascader aria-label="Place" options={PLACES} search="Search" onValueChange={(n) => { say('value', n?.join('/')); shut() }} />}</Held>
export const CascPop = () => <Held pop>{() => <GlassCascader aria-label="Place" options={PLACES} search="Search" onValueChange={(n) => say('value', n?.join('/'))} />}</Held>
export const CodeForm = () => { const [v, set] = useState('a'); const f = useRef<HTMLFormElement>(null), r = useRef<HTMLTextAreaElement>(null); return <Page><form ref={f} onSubmit={(e) => { e.preventDefault(); say('submit', String(new FormData(e.currentTarget).get('code'))) }}><GlassCodeEditor ref={r} name="code" aria-label="Code" value={v} onValueChange={(n) => { flushSync(() => set(n)); say('value', n, r.current!.value, String(new FormData(f.current!).get('code')), at()); if (n.endsWith(';')) f.current!.requestSubmit() }} /></form></Page> }
export const CodeDialog = () => <Held>{(shut: any) => <GlassCodeEditor aria-label="Code" title="a.ts" lang="ts" defaultValue={'const a = 1\nconst b = 2'} problems={[{ line: 2, message: 'b is never used' }]} onValueChange={(v) => { if (v.includes('done')) shut() }} />}</Held>
export const Sign = () => <Held>{(shut: any) => <GlassSignInButtons last="email" onSignIn={async (v) => { say('sign', v); await wait(300); if (v === 'bad') throw new Error('no'); shut() }}><GlassSignInButton value="email">Email</GlassSignInButton><GlassSignInButton value="bad">Bad</GlassSignInButton></GlassSignInButtons>}</Held>
export const SignTwo = () => { const [o, set] = useState(false); return <Page><GlassSignInButtons onSignIn={(v) => { say('sign', v); if (v === 'email') flushSync(() => set(true)) }}><GlassSignInButton value="email">Email</GlassSignInButton><GlassTooltip content="Your company"><GlassSignInButton value="work">Work</GlassSignInButton></GlassTooltip></GlassSignInButtons><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Your email</GlassDialogTitle><GlassSelect aria-label="Kind" options={[{ value: '1', label: 'One' }]} /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></Page> }
export const Call = () => { const [m, set] = useState(false), [o, ask] = useState(false); return <Page><GlassCallControls startedAt={Date.now() - 9000}><GlassCallControl kind="microphone" pressed={m} onPressedChange={(v) => { flushSync(() => set(v)); say('mute', v, at()) }} /><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>Devices</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => ask(true)}>Settings</GlassMenuItem></GlassMenuContent></GlassMenu><GlassCallAction onAction={() => { say('leave'); ask(true) }} /><GlassCallAction kind="answer" onAction={async () => { say('answer'); await wait(200); throw new Error('line') }} onActionError={(e: any) => say('err', e.message, at())} /></GlassCallControls><GlassDialog open={o} onOpenChange={ask}><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><GlassSelect aria-label="Mic" options={[{ value: '1', label: 'One' }]} /><GlassDialogClose>Stay</GlassDialogClose></GlassDialogContent></GlassDialog></Page> }
export const CallDialog = () => <Held>{(shut: any) => <GlassCallControls status="Rings"><GlassCallControl kind="camera" /><GlassCallAction onAction={() => { say('leave'); shut() }} /></GlassCallControls>}</Held>
const New = () => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Answer it</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Answer</GlassDialogTitle><GlassSelect aria-label="Tone" options={[{ value: '1', label: 'One' }]} /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
export const Feed = () => <Held>{() => { const now = Date.now(); return <GlassActivityFeed onLoadMore={() => { say('more', at()); return wait(200) }} items={[{ id: '1', people: ['Ana', 'Kwame', 'Yuki', 'Priya'].map((name) => ({ name })), action: 'liked it', time: now - 36e5, body: <New /> }, { id: '2', people: [{ name: 'Yuki' }], action: 'moved it', time: now - 72e5 }]} /> }}</Held>
export const FeedLoads = () => { const [n, set] = useState(3); const now = 1.76e12; return <Page><GlassActivityFeed items={Array.from({ length: n }, (_, i) => ({ id: `${i}`, people: [{ name: 'Ana' + i }], action: 'did', time: now - i * 1e6 }))} onLoadMore={n > 5 ? undefined : async () => { say('more'); await wait(200); flushSync(() => set(n + 3)) }} /></Page> }
export const Head = () => { const [o, set] = useState(false); return <main><GlassPageHeader title="Svaneti" back={<GlassPageHeaderBack href="#x">Trips</GlassPageHeaderBack>} actions={<><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set(true)}>Rename</GlassMenuItem></GlassMenuContent></GlassMenu><New /></>} /><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassSelect aria-label="Kind" options={[{ value: '1', label: 'One' }]} /></GlassDialogContent></GlassDialog>{Array.from({ length: 60 }, (_, i) => <p key={i} className="p-2">Line {i}</p>)}</main> }
export const Json = () => <Held>{(shut: any) => { return <JsonIn shut={shut} /> }}</Held>
const JsonIn = ({ shut }: any) => { const [e, set] = useState<string[]>(['']); return <GlassJsonViewer search="Search" expanded={e} onExpandedChange={(n) => { flushSync(() => set(n)); say('exp', n.join(), at()); if (n.includes('/bye')) shut() }} data={{ id: 1, who: { name: 'Ana', at: { city: 'Tbilisi' } }, bye: { a: 1 } }} /> }
export const Gau = () => <Page><GlassGauge value={40} label="Oven" size="lg"><New /></GlassGauge></Page>
export const MapHeld = () => <Held>{() => <MapIn />}</Held>
const MapIn = () => { const [s, set] = useState<string | null>(null); const r = useRef<GlassMapHandle>(null); return <GlassMap ref={r} aria-label="Shops" className="h-72" tiles={tile} selected={s} onSelectedChange={(v) => { flushSync(() => set(v)); say('sel', v, at()) }} onValueChange={() => { w.moves = (w.moves ?? 0) + 1 }} onValueCommit={(v) => say('rest', +v.zoom.toFixed(2))} places={[{ id: 'a', lat: 41.7, lng: 44.8, label: 'Dry Bridge', detail: <GlassSoftButton onClick={() => set(null)}>Go there</GlassSoftButton> }, { id: 'b', lat: 41.72, lng: 44.75, label: 'Vake', detail: 'Open' }]} /> }
