import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const pic = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#e7dfd0"/><circle cx="150" cy="140" r="80" fill="#8a6d4b"/>${i === 12 ? '<text x="150" y="155" text-anchor="middle" font-size="44" fill="#fff">4071</text>' : `<circle cx="${150 + Math.sin(i / 24 * 6.283) * 60}" cy="140" r="12" fill="#333"/>`}</svg>`)}`
const WAYS = [{ from: 'Hall', to: 'The box' }, { from: 'The box', to: 'The organ', label: 'Code' }, { from: 'The box', to: 'The cellar', label: 'Key' }, { from: 'The cellar', to: 'Hall' }, { from: 'The organ', to: 'Out' }]
export function Escape() {
  const [tab, setTab] = useState('play'), [room, setRoom] = useState('Hall'), [pin, setPin] = useState(''), [lock, setLock] = useState(false), [organ, setOrgan] = useState(false), [levels, setLevels] = useState([0, 0, 0, 0]), [left, setLeft] = useState(3540), [hints, setHints] = useState(0), [vote, setVote] = useState<string | null>(null), [ended, setEnded] = useState(false), [teams, setTeams] = useState<any[]>([]), [ticket, setTicket] = useState<'valid' | 'used'>('valid'), [quit, setQuit] = useState(false), [side, setSide] = useState(0), [asked, setAsked] = useState(false), [hide, setHide] = useState(false)
  const [told, setTold] = useState<any[]>([{ id: '0', people: [{ name: 'The house' }], action: 'let you in', time: Date.now() - 60000 }]), n = useRef(1)
  const tell = (who: string, action: any, more: any = {}) => setTold((l) => [{ id: String(n.current++), people: [{ name: who }], action, time: Date.now(), ...more }, ...l])
  W.tell = tell
  useEffect(() => { const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(t) }, [])
  useEffect(() => { const t = setTimeout(() => setTeams([{ label: 'Came in', value: 412 }, { label: 'Opened the box', value: 377 }, { label: 'Played the organ', value: 190 }, { label: 'Got out', value: 121, tone: 'green' }]), 1500); return () => clearTimeout(t) }, [])
  const tryPin = async (v: string) => { log('try', v); setAsked(true); await wait(500); setAsked(false); if (v === '4071') { setLock(false); setRoom('The organ'); tell('You', 'opened the box'); toast.success('The box is open') } else { setPin(''); tell('You', `tried ${v}`, { group: 'try' }); toast.error('Nothing moves') } }
  const play = (v: number[]) => { log('play', v); if (v[0] > v[1] && v[2] < 0) { setOrgan(false); setRoom('Out'); setTicket('used'); tell('You', 'got out'); toast.success('You are out!') } }
  const out = room === 'Out'
  return <div className="min-h-screen bg-[#efe9df] text-neutral-900 dark:bg-[#1a1714] dark:text-white">
    <GlassTabBar aria-label="Parts" value={tab} onValueChange={setTab} className="fixed bottom-5 left-1/2 -translate-x-1/2 z-20" items={[{ value: 'play', label: 'Play', icon: <Glyph name="check" /> }, { value: 'map', label: 'Map', icon: <Glyph name="search" /> }, { value: 'log', label: 'Log', icon: <Glyph name="minus" /> }, { value: 'teams', label: 'Teams', icon: <Glyph name="plus" /> }]}>
      <GlassTabBarPanel value="play"><main className="mx-auto grid max-w-xl grid-cols-1 gap-4 p-4 pb-40"><div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">{room}</h1><GlassGauge size="sm" value={left / 60} max={60} format={(v) => `${Math.floor(v)}m`} zones={[{ from: 0, label: 'Hurry', tone: 'red' }, { from: 10, label: 'Time left', tone: 'blue' }]} aria-label="Time left" /></div>
        {room === 'Hall' && <><GlassPanel className="p-4"><GlassViewer360 alt="A clay jug" images={Array.from({ length: 24 }, (_, i) => pic(i))} value={side} onValueChange={setSide} /></GlassPanel><GlassSpotlightGroup className="grid grid-cols-2 gap-3"><GlassSpotlightCard className="p-4">A jug on a shelf. Turn it.</GlassSpotlightCard><GlassSpotlightCard className="grid gap-2 p-4">A box with a lock.<GlassSoftButton onClick={() => setLock(true)}>Try the lock</GlassSoftButton></GlassSpotlightCard></GlassSpotlightGroup></>}
        {room === 'The organ' && <GlassPanel className="grid gap-3 p-4"><p>Four pipes. The first louder than the second, the third quiet.</p><GlassButton onClick={() => setOrgan(true)}>Sit down at the organ</GlassButton></GlassPanel>}
        {out && <><p>It took you {Math.round((3600 - left) / 60)} minutes and {hints} hints.</p><GlassPoll question="Which house next?" value={vote} onValueChange={(v) => { log('vote', v); setVote(v) }} ended={ended} note={ended ? 'Ended' : '2 days left'} options={[{ value: 'ship', label: 'The ship', votes: 31 }, { value: 'mill', label: 'The mill in the woods behind the lake', votes: 12 }, { value: 'moon', label: 'The moon', votes: 0 }]} /><GlassSoftButton onClick={() => setEnded(!ended)}>{ended ? 'Open it' : 'End it'}</GlassSoftButton></>}
        <GlassTicket title="The organ builder's house" description="Mill Lane 4" details={[{ label: 'Team', value: 'You and 3' }, { label: 'Start', value: '18:00' }]} code="https://escape.example/42" number="E-42" status={ticket} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="map"><main className="mx-auto max-w-xl p-4 pb-40"><GlassFlowDiagram aria-label="The house" orientation="horizontal" data={WAYS} active={room} nodes={[{ id: room, tone: 'blue', description: 'You are here' }]} onActiveChange={(a) => log('map', a)} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="log"><main className="mx-auto max-w-xl p-4 pb-40"><GlassPanel className="p-4"><GlassActivityFeed aria-label="Log" hold items={told} /></GlassPanel></main></GlassTabBarPanel>
      <GlassTabBarPanel value="teams"><main className="mx-auto max-w-xl p-4 pb-40"><GlassPanel className="p-4"><GlassFunnelChart aria-label="All teams" data={teams} /></GlassPanel><GlassItemGroup className="mt-4" aria-label="More"><GlassItem title="Give up" onClick={() => setQuit(true)} /></GlassItemGroup></main></GlassTabBarPanel>
    </GlassTabBar>
    {!out && <GlassRadialMenu label="Help" className="fixed right-4 bottom-28 z-10" icon={<Glyph name="search" />} items={[{ label: 'A hint', icon: <Glyph name="plus" />, onSelect: () => { setHints(hints + 1); toast(room === 'Hall' ? 'Look at the back of the jug' : 'Listen: loud, less loud, quiet') } }, { label: 'Call the house', icon: <Glyph name="check" />, onSelect: () => tell('The house', 'is listening') }, { label: 'Give up', icon: <Glyph name="minus" />, onSelect: () => setQuit(true) }]} />}
    <GlassSheet open={lock} onOpenChange={(o) => { setLock(o); if (!o) setPin('') }}><GlassSheetContent><GlassSheetTitle>Four digits</GlassSheetTitle><GlassSheetBody><div className="grid justify-items-center gap-5 pb-4"><GlassOtpInput aria-label="Code" length={4} value={pin} onValueChange={setPin} disabled={asked} onComplete={tryPin} /><GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={tryPin} disabled={asked} corner={<GlassSoftButton variant="bare" onClick={() => { setLock(false); setPin("") }}>Leave</GlassSoftButton>} /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={organ} onOpenChange={setOrgan}><GlassDialogContent><GlassDialogTitle>The organ</GlassDialogTitle><GlassEqualizer aria-label="Pipes" bands={['I', 'II', 'III', 'IV']} value={levels} onValueChange={setLevels} onValueCommit={play} className="w-full" /><GlassDialogFooter><GlassDialogClose onClick={() => setLevels([0, 0, 0, 0])}>Get up</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={quit} onOpenChange={setQuit}><GlassDialogContent><GlassDialogTitle>Give up?</GlassDialogTitle><GlassDialogDescription>The door opens and the clock stops.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setRoom('Out'); setTicket('used') }}>Give up</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
