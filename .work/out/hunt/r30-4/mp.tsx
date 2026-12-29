import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import * as OC from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
export const say = (n: string) => (...v: any[]) => void w.log.push([n, ...v.map((x) => (typeof x === 'object' && x && ('nativeEvent' in x || 'target' in x) ? 'event' : x))])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="#fff"/></svg>`)}`
const tile = ({ x, y }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="${(x + y) % 2 ? '#dfe9dc' : '#cfe0ea'}" d="M0 0h256v256H0z"/><path stroke="#fff" stroke-width="6" d="M0 90h256M120 0v256"/></svg>`)}`
export const PLACES = [
  { value: 'asia', label: 'Asia', children: [{ value: 'jp', label: 'Japan', children: [{ value: 'kyo', label: 'Kyoto' }, { value: 'osa', label: 'Osaka' }] }] },
  { value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'por', label: 'Porto' }] }] },
]
const Onb = () => {
  const [done, set] = useState(['a'])
  return <OC.GlassOnboardingChecklist title="Get ready" value={done} onValueChange={set} onDismiss={say('dismiss')} steps={[{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Say where you start', description: 'So that we know.', action: <GlassSoftButton onClick={() => set((d) => [...d, 'b'])}>Choose</GlassSoftButton> }, { value: 'c', label: 'Bring friends', description: 'They see it.', action: <GlassSoftButton onClick={() => set((d) => [...d, 'c'])}>Invite</GlassSoftButton> }]} />
}
const Res = () => { const [paid, set] = useState(false); return <GlassResultPage size="md" kind={paid ? 'done' : 'error'} title={paid ? 'Paid' : 'Your card was refused'} details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Amount">€ 412.00</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction onClick={() => set(!paid)}>{paid ? 'Again' : 'Another card'}</GlassResultPageAction><GlassResultPageAction variant="quiet">Close</GlassResultPageAction></>}>Nothing was paid.</GlassResultPage> }
const Gau = () => { const [v, set] = useState(40); return <div className="flex items-end gap-4"><GlassGauge value={v} label="Oven" size="lg" zones={[{ from: 0, label: 'Low', tone: 'green' }, { from: 60, label: 'High', tone: 'red' }]} target={70} showRange /><GlassGauge value={v} size="sm" label="Small" /><GlassSoftButton onClick={() => set(v > 60 ? 20 : 85)}>Heat</GlassSoftButton></div> }
const people = [{ id: 'n', name: 'Nino', stories: [{ id: '1', src: pic('#c85'), alt: 'one', caption: 'First words' }, { id: '2', src: pic('#58c'), alt: 'two' }] }, { id: 'm', name: 'Mateo', stories: [{ id: '3', src: pic('#5a6'), alt: 'three' }] }]
export const PARTS: Record<string, () => ReactNode> = {
  onb: () => <Onb />,
  story: () => <GlassStoryViewer people={people as any} duration={60} />,
  ticket: () => <GlassTicket title="Night of the Tides" description="Harbour Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }]} code="https://a.example/t/1" number="NT-1"><GlassSoftButton>Show the way</GlassSoftButton></GlassTicket>,
  json: () => <GlassJsonViewer title="order.json" search="Search" data={{ id: 1, customer: { name: 'Ana', address: { city: 'Tbilisi' } }, items: [{ sku: 'L' }, { sku: 'R' }] }} />,
  hold: () => <div className="flex flex-wrap gap-3"><GlassHoldButton variant="soft" successLabel="Left" pendingLabel="Leaving" onConfirm={() => { say('held')(); return wait(500) }} resetAfter={600}>Hold to leave</GlassHoldButton><GlassHoldButton onConfirm={() => wait(500)}>Hold in glass</GlassHoldButton></div>,
  result: () => <Res />,
  gauge: () => <Gau />,
  call: () => <GlassCallControls startedAt={Date.now() - 61000}><GlassCallControl kind="microphone" level={0.6} shortcut="mod+d" /><GlassCallControl kind="camera" /><GlassCallAction onAction={() => { say('leave')(); return wait(900) }} /></GlassCallControls>,
  feed: () => <GlassActivityFeed items={[{ id: '1', people: [{ name: 'Ana Beridze' }, { name: 'Kwame Mensah' }, { name: 'Yuki Ono' }, { name: 'Priya Raman' }], action: 'liked Harbour plan', time: Date.now() - 36e5, unread: true }, { id: '2', people: [{ name: 'Yuki Ono' }], action: 'moved it', body: 'Could the ferry stop on the north side?', time: Date.now() - 86e6 }]} onLoadMore={() => wait(600)} />,
  code: () => <GlassCodeEditor title="a.ts" lang="ts" defaultValue={'const a = 1\nconst b = [a, 2]\n'} problems={[{ line: 2, message: 'b is never used' }]} />,
  casc: () => <GlassCascader options={PLACES} search="Search" aria-label="Place" defaultValue={['asia', 'jp', 'kyo']} />,
  head: () => <GlassPageHeader title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#x">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Share</GlassSoftButton>} />,
  map: () => <GlassMap aria-label="Shops" className="h-64" tiles={tile} places={[{ id: 'a', lat: 41.7, lng: 44.8, label: 'Dry Bridge', detail: <GlassSoftButton>Go there</GlassSoftButton> }, { id: 'b', lat: 41.72, lng: 44.75, label: 'Vake' }] as any} />,
  sign: () => <GlassSignInButtons last="email" onSignIn={async (v) => { say('sign')(v); await wait(700); if (v === 'passkey') throw new Error('x') }}><GlassSignInButton value="email">Continue with email</GlassSignInButton><GlassSignInButton value="passkey">Continue with a passkey</GlassSignInButton></GlassSignInButtons>,
}
const q = () => new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
const Lines = ({ n = 6 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">Line {i + 1} of the page.</p>)}</>
const Grid = () => <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden"><div className="absolute top-10 left-10 size-52 rounded-full bg-[#0a84ff]" /><div className="absolute right-10 bottom-10 size-60 rounded-full bg-[#ff9f0a]" /></div>
export const Scene = () => {
  const part = PARTS[q().get('part') ?? 'onb'], frame = q().get('frame') ?? 'Page'
  const its = <div data-part="" className="flex w-full min-w-0 flex-col">{part()}</div>
  if (frame === 'Popover') return <main className="relative isolate min-h-[700px] p-4"><Grid /><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Edit</GlassPopoverTitle>{its}</GlassPopoverContent></GlassPopover><Lines /></main>
  if (frame === 'Dialog') return <main className="relative isolate min-h-[700px] p-4"><Grid /><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle>{its}</GlassDialogContent></GlassDialog><Lines /></main>
  if (frame === 'Sheet') return <main className="relative isolate min-h-[700px] p-4"><Grid /><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{its}<Lines n={8} /></GlassSheetBody></GlassSheetContent></GlassSheet><Lines /></main>
  return <main className="relative isolate min-h-[700px] p-4"><Grid /><div className="max-w-xl">{its}</div><Lines n={30} /></main>
}
