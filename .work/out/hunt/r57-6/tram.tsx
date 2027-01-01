'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const sky = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200"><path fill="#f6b38b" d="M0 0h100v200H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/><circle cx="70" cy="84" r="11" fill="#fff1c9"/></svg>')}`
const news = [{ id: 'depot', name: 'The depot', stories: [{ id: 'n1', src: sky, alt: 'The new points at the bridge', caption: 'Slowly over the bridge', when: '1h' }, { id: 'n2', src: sky, alt: 'The canteen', caption: 'Soup until two', when: '20m' }] }]
let tries = 0
export const App = () => {
  const [tab, setTab] = useState('drive'), [locked, setLocked] = useState(false), [speed, setSpeed] = useState(0), [on, setOn] = useState(false)
  const [done, setDone] = useState<string[]>([]), [late, setLate] = useState(0), [call, setCall] = useState<null | 'rings' | 'runs'>(null), [exp, setExp] = useState<string | null>(null)
  const [rules, setRules] = useState(false), [story, setStory] = useState(false), [say, setSay] = useState(''), [sent, setSent] = useState<string[]>([]), [secs, setSecs] = useState(0), [sheet, setSheet] = useState(false)
  const idle = useRef(0)
  useEffect(() => { if (!on) { setSpeed(0); return } const t = setInterval(() => setSpeed((s) => (s >= 48 ? 31 : s + 7)), 1000); return () => clearInterval(t) }, [on])
  useEffect(() => { if (call !== 'runs') return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t) }, [call])
  Object.assign(W, { ring: () => { setSecs(0); setCall('rings'); setExp('call') }, lock: () => setLocked(true), late: setLate })
  const check = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  const acts: GlassActivity[] = []
  if (call) acts.push({ id: 'call', label: call === 'rings' ? 'The control room is calling' : 'Call with the control room', leading: <I d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />, trailing: call === 'rings' ? 'Control' : `0:${String(secs).padStart(2, '0')}`, content: <><GlassPopoverTitle>Control room</GlassPopoverTitle><GlassPopoverDescription>{call === 'rings' ? 'They want to speak to you.' : `0:${String(secs).padStart(2, '0')}`}</GlassPopoverDescription><div className="grid grid-cols-2 gap-2"><GlassSoftButton size="lg" variant="destructive" onClick={() => { setCall(null); setExp(null) }}>{call === 'rings' ? 'Not now' : 'Hang up'}</GlassSoftButton>{call === 'rings' && <GlassSoftButton size="lg" variant="solid" onClick={() => { setCall('runs'); setExp(null) }}>Answer</GlassSoftButton>}</div></> })
  if (late) acts.push({ id: 'late', label: 'You are late', leading: <I d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18" />, trailing: `+${late} min`, content: <><GlassPopoverTitle>{`${late} minutes late`}</GlassPopoverTitle><GlassPopoverDescription>The bridge was open.</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => { setSent((a) => [...a, `Late by ${late}`]); toast('Said to all'); setExp(null) }}>Say it in the tram</GlassSoftButton></> })
  return <div className="relative min-h-dvh pb-32">
    <GlassDynamicIsland activities={acts} expanded={exp} onExpandedChange={(e) => { log('exp ' + e); setExp(e) }} className="fixed inset-x-0 top-3 z-40" />
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={(t: any) => { log('tab ' + t); setTab(t) }} items={[{ value: 'drive', label: 'Drive', icon: <I d="M4 15V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM4 11h16M8 21l1-3M16 21l-1-3" /> }, { value: 'say', label: 'Say', icon: <I d="M4 5h16v11H9l-5 4z" /> }, { value: 'rules', label: 'Rules', icon: <I d="M6 3h9l4 4v14H6z" /> }] as any} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2">
      <GlassTabBarPanel value="drive"><div className="mx-auto max-w-3xl space-y-6 p-4 pt-20"><div className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Line 7 to the harbour</h1><GlassButton onClick={() => setLocked(true)}>Pause</GlassButton></div>
        <GlassBentoGrid columns={3}><GlassBentoTile across={2} title={<h2>Speed</h2>}><div className="flex h-full items-center justify-center gap-6"><GlassGauge size="lg" label="Speed" value={on ? speed : null} max={60} target={50} format={(v) => `${v} km/h`} emptyLabel="Standing" zones={[{ from: 0, label: 'Right', tone: 'green' }, { from: 45, label: 'Too fast', tone: 'red' }]} /><GlassSoftButton size="lg" disabled={done.length < 2} onClick={() => setOn(!on)}>{on ? 'Stop' : 'Go'}</GlassSoftButton></div></GlassBentoTile><GlassBentoTile title={<h2>News</h2>} description="From the depot"><div className="flex h-full items-end"><GlassSoftButton onClick={() => setStory(true)}>Look</GlassSoftButton></div></GlassBentoTile></GlassBentoGrid>
        <GlassOnboardingChecklist readOnly title="Before you leave" doneTitle="Ready to leave" value={done} className="w-full" steps={[{ value: 'doors', label: 'Try the doors', description: 'All four, twice.', action: <GlassSoftButton onClick={() => check('doors')}>They shut</GlassSoftButton> }, { value: 'rules', label: 'Read today’s rule', description: 'One page.', action: <GlassSoftButton onClick={() => setRules(true)}>Read it</GlassSoftButton> }, { value: 'log', label: 'Take the log along', action: <GlassDownloadButton variant="soft" label="The log" filename="log.txt" onDownload={async ({ signal, progress }: GlassDownload) => { for (let k = 0; k <= 10; k++) { signal.throwIfAborted(); progress(k / 10); await wait(150) } check('log'); return new Blob(['l']) }} /> }]} />
        <GlassSpotlightGroup className="grid grid-cols-2 gap-3">{['Harbour 12:04', 'Market 12:09'].map((t) => <GlassSpotlightCard key={t} className="p-4"><p className="font-semibold">{t}</p></GlassSpotlightCard>)}</GlassSpotlightGroup></div></GlassTabBarPanel>
      <GlassTabBarPanel value="say"><div className="mx-auto max-w-xl space-y-4 p-4 pt-20"><h1 className="text-2xl font-semibold">Say it in the tram</h1><GlassTextarea aria-label="What" value={say} onChange={(e: any) => setSay(e.target.value)} className="w-full" /><GlassButton disabled={!say.trim()} onClick={() => { setSent((a) => [...a, say]); setSay('') }}>Say it</GlassButton><GlassPanel className="p-4"><ul id="sent" className="space-y-2">{sent.length ? sent.map((s, i) => <li key={i}>{s}</li>) : <li className="opacity-70">Nothing said yet</li>}</ul></GlassPanel></div></GlassTabBarPanel>
      <GlassTabBarPanel value="rules"><div className="mx-auto max-w-xl space-y-4 p-4 pt-20"><h1 className="text-2xl font-semibold">Rules</h1><div className="relative"><GlassScrollProgress className="absolute" /><div className="h-72 overflow-y-auto pe-2 leading-7" tabIndex={0} role="group" aria-label="The rules" id="box">{Array.from({ length: 9 }, (_, i) => <p key={i} className="mb-4">{i + 1}. Nobody gets on after the bell. Whoever runs is waited for, if the one behind is not in a hurry.</p>)}</div></div><GlassSoftButton size="lg" onClick={() => setSheet(true)}>The whole book</GlassSoftButton></div></GlassTabBarPanel>
    </GlassTabBar>
    <GlassStoryViewer people={news} row={false} open={story} onOpenChange={setStory} actions={<GlassButton size="lg" className="w-full" onClick={() => { setStory(false); setTab('say') }}>Say it to all</GlassButton>} />
    <GlassDialog open={rules} onOpenChange={setRules}><GlassDialogContent className="w-[min(40rem,calc(100%-2rem))]"><GlassDialogTitle>Today’s rule</GlassDialogTitle><GlassPdfViewer src="/guide.pdf" load={openPdf} defaultZoom="page" defaultPage={2} aria-label="The rule" className="h-[24rem]" actions={<GlassToolbarButton label="Print" icon={<I d="M6 9V3h12v6M6 18H3v-9h18v9h-3M7 14h10v7H7z" />} onClick={() => log('print')} />} /><GlassDialogFooter><GlassDialogClose>Later</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => check('rules')}>I have read it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>The book</GlassSheetTitle><GlassSheetBody><GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The book" className="h-[26rem] shrink-0" /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassLockScreen locked={locked} onLockedChange={(l) => { log('locked ' + l); setLocked(l) }} wallpaper={new URLSearchParams(location.search).get('theme') === 'dark' ? undefined : sky} check={async (c) => { log('code ' + c); await wait(500); if (!tries++) throw new Error('offline'); return c === '7777' }} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Call the control room" onClick={() => log('sos')}><I d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></GlassButton>}><GlassItemGroup><GlassItem media={<GlassAvatar name="Control room" size="md" aria-hidden />} title="Control room" description={late ? `You are ${late} minutes late` : 'All is well'} meta="now" /></GlassItemGroup></GlassLockScreen>
    <GlassToaster />
  </div>
}
