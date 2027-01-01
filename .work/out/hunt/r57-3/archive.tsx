// A sound archive: thousands of recordings in a list, one opened in a studio (equalizer, filter pad), the collectors one follows, what the others did meanwhile.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const WHO = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman']
const WHAT = ['Curlews at dusk', 'A mill wheel', 'Market in the rain', 'Shepherd calling her dogs across the valley, with a bell and two answers', 'Foghorn', 'Lullaby']
type Rec = { id: number; name: string; who: string; year: number }
const page = (from: number, n = 40): Rec[] => Array.from({ length: n }, (_, k) => ({ id: from + k, name: `${WHAT[(from + k) % 6]} ${from + k + 1}`, who: WHO[(from + k) % 4]!, year: 1931 + ((from + k) % 60) }))
const PRE: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], 'Less hiss': [0, 0, 0, -2, -6, -10], Voice: [-9, -3, 2, 5, 3, -4] }
const START = Date.now()
type Work = { gains: number[]; pad: { x: number; y: number } }
const ZERO: Work = { gains: PRE.Flat!, pad: { x: 50, y: 50 } }
export function App() {
  const [view, setView] = useState('list'), [recs, setRecs] = useState<Rec[]>([]), [q, setQ] = useState(''), [open, setOpen] = useState<Rec | null>(null), [shown, setShown] = useState(false)
  const [work, setWork] = useState<Record<number, Work>>({}), [now, setNow] = useState<Work>(ZERO), [follows, setFollows] = useState<string[]>(['Yuki Ono']), [dark, setDark] = useState(false)
  const [feed, setFeed] = useState<(GlassActivityEntry & { mine?: boolean })[]>([0, 1, 2, 3, 4].map((i) => ({ id: 'f' + i, people: [{ name: WHO[i % 4]! }], action: i < 3 ? 'liked Foghorn 5' : 'added A mill wheel', group: i < 3 ? 'fog' : undefined, time: START - (i * 7 + 1) * 36e5 })))
  const [list] = useState(createVirtualListController), fails = useRef(1), n = useRef(0)
  useEffect(() => { const t = setTimeout(() => setRecs(page(0)), 700); return () => clearTimeout(t) }, [])
  const found = useMemo(() => recs.filter((r) => (r.name + r.who).toLowerCase().includes(q.toLowerCase())), [recs, q])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q])
  const more = async () => { say('more'); await wait(600); if (recs.length === 80 && fails.current-- > 0) { toast.error('The archive does not answer'); throw new Error('no') } setRecs((a) => (a.length < 200 ? [...a, ...page(a.length)] : a)) }
  const see = (r: Rec) => { setOpen(r); setNow(work[r.id] ?? ZERO); setShown(true) }
  const keep = () => { const r = open!, was = work[r.id]; setWork((w) => ({ ...w, [r.id]: now })); say('kept ' + JSON.stringify(now)); setFeed((f) => [{ id: 'm' + n.current++, people: [{ name: 'You' }], action: <>cleaned <b>{r.name}</b></>, time: Date.now(), mine: true }, ...f])
    toast.success(`${r.name} kept`, { action: { label: 'Undo', onAction: () => { setWork((w) => { const c = { ...w }; if (was) c[r.id] = was; else delete c[r.id]; return c }); setFeed((f) => f.slice(1)) } } }) }
  const preset = Object.keys(PRE).find((k) => PRE[k]!.join() === now.gains.join()) ?? null
  ;(window as any).someone = () => setFeed((f) => [{ id: 'o' + n.current++, people: [{ name: WHO[n.current % 4]! }], action: 'added a recording', time: Date.now(), unread: true }, ...f])
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#">Echo House</GlassNavbarBrand>
        <GlassNavbarLinks>{[['list', 'Recordings'], ['feed', 'Activity'], ['people', 'Collectors']].map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={view === v} onClick={(e) => { e.preventDefault(); setView(v!) }}>{l}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction onClick={() => { setDark(!dark); document.documentElement.dataset.theme = dark ? 'light' : 'dark' }}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto max-w-2xl p-4 pt-20">
        {view === 'list' && <>
          <div className="mb-3 flex items-center gap-2"><GlassInput aria-label="Filter" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1" /><GlassButton onClick={() => list.scrollTo(found.length - 1, { align: 'end' })}>To the end</GlassButton></div>
          <p className="mb-2 text-sm">{found.length} of {recs.length}</p>
          <GlassVirtualList aria-label="Recordings" controller={list} items={found} itemKey={(r) => r.id} onReachEnd={!q && recs.length && recs.length < 200 ? more : undefined} empty={recs.length ? 'Nothing by that name' : 'Coming'} className="h-[420px]">
            {(r) => <GlassItem title={r.name} description={`${r.who}, ${r.year}${work[r.id] ? ' · cleaned' : ''}`} onClick={() => see(r)} actions={<GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${r.who}`} pressed={follows.includes(r.who)} onPressedChange={async (on) => { setFollows((f) => (on ? [...f, r.who] : f.filter((w) => w !== r.who))); say(`follow ${r.who} ${on}`) }} />} />}
          </GlassVirtualList></>}
        {view === 'feed' && <GlassPanel className="p-5"><GlassActivityFeed aria-label="Activity" hold={!feed[0]?.mine} items={feed} onLoadMore={feed.length < 12 ? async () => { await wait(500); setFeed((f) => [...f, ...[9, 10, 11, 12, 13].map((i) => ({ id: 'old' + i, people: [{ name: WHO[i % 4]! }], action: 'added Lullaby', time: START - i * 9 * 36e5 }))]) } : undefined} /></GlassPanel>}
        {view === 'people' && <div className="grid gap-4 sm:grid-cols-2">{WHO.map((w, i) => <GlassPanel key={w} className="flex flex-col gap-4 p-5"><GlassTestimonial name={w} description={follows.includes(w) ? 'You follow them' : 'Collector'} rating={i === 2 ? null : 5 - i} lines={2}>{i === 1 ? 'I carried the machine up there on a mule, and the mule can be heard in every one of the forty recordings, mostly when somebody sings. We never cut it out, and we never will.' : 'A place is what it sounds like.'}</GlassTestimonial><GlassFollowButton aria-label={`Follow ${w}`} pressed={follows.includes(w)} onPressedChange={async (on) => { setFollows((f) => (on ? [...f, w] : f.filter((x) => x !== w))); await wait(500); if (w === 'Kwame Mensah') { setFollows((f) => f.filter((x) => x !== w)); throw new Error('no') } }} onPressError={() => toast.error(`${w} is private`)} /></GlassPanel>)}</div>}
      </main>
      <GlassSheet side="right" open={shown} onOpenChange={setShown}>
        <GlassSheetContent>
          <GlassSheetTitle>{open?.name}</GlassSheetTitle>
          <GlassSheetBody>
            <div className="flex flex-col gap-5">
              <GlassSelect label="Preset" placeholder="By hand" value={preset} onValueChange={(v) => v && setNow((w) => ({ ...w, gains: PRE[v]! }))} options={Object.keys(PRE).map((v) => ({ value: v, label: v }))} />
              <GlassEqualizer aria-label="Equalizer" className="w-full" value={now.gains} onValueChange={(gains) => setNow((w) => ({ ...w, gains }))} onValueCommit={(g) => say('eq ' + g)} />
              <GlassXYPad aria-label="Filter" className="w-full" x={{ label: 'Cutoff', min: 20, max: 20000, step: 10, format: (v: number) => `${Math.round(v)} Hz` }} y={{ label: 'Resonance' }} value={{ x: 20 + now.pad.x * 199.8, y: now.pad.y }} onValueChange={({ x, y }) => setNow((w) => ({ ...w, pad: { x: (x - 20) / 199.8, y } }))} onValueCommit={(v) => say('pad ' + JSON.stringify(v))} />
              <GlassSoftButton onClick={() => setNow(ZERO)}>As it was</GlassSoftButton>
            </div>
          </GlassSheetBody>
          <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid" onClick={keep}>Keep</GlassSheetClose></GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassToaster />
    </div>)
}
