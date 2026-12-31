'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
/** A chess club's app: games with what people say about them, the friends abroad, the dues, the club's song. */
type Game = { id: number; white: string; black: string; opening: string; talk: number }
const NAMES = ['Ana', 'Boris', 'Chen', 'Dalia', 'Emil', 'Farah', 'Goran'], OPEN = ['Sicilian', 'French', 'Italian', 'Caro-Kann', 'Queen’s Gambit']
const GAMES: Game[] = Array.from({ length: 230 }, (_, i) => ({ id: i + 1, white: NAMES[i % 7], black: NAMES[(i * 3 + 1) % 7], opening: OPEN[(i * 7) % 5], talk: i % 4 }))
let asked = 0
const fetchGames = async (q: string, from: number) => { log(`ask ${q || '-'} ${from}`); await wait(500); if (asked++ === 1) throw new Error('offline'); return GAMES.filter((g) => `${g.white} ${g.black} ${g.opening}`.toLowerCase().includes(q.toLowerCase())).slice(from, from + 20) }
const NOW = Date.now(), H = 36e5
type Say = Parameters<typeof toCommentTree>[0][number]
const TALK: Say[] = [
  { id: 'a', author: 'Boris', time: NOW - 9 * H, body: 'Knight to f5 was brave. I looked at it for an hour at home, tried the bishop, tried the rook, and each time Black had the same quiet answer on the long diagonal. So it was not only brave, it was right, and I would like to see somebody find it with two minutes on the clock.', likes: 3 },
  { id: 'b', parentId: 'a', author: 'Farah', time: NOW - 8 * H, body: 'I found it with one.' }, { id: 'c', parentId: 'b', author: 'Boris', time: NOW - 7 * H, body: 'Of course you did.' }, { id: 'd', parentId: 'c', author: 'Farah', time: NOW - 6 * H, body: 'Tuesday, then?', mine: true }, { id: 'e', parentId: 'd', author: 'Boris', time: NOW - 5 * H, body: 'Tuesday.' },
]
const OLD: Say[] = Array.from({ length: 6 }, (_, i) => ({ id: 'o' + i, author: NAMES[i], time: NOW - (30 + i) * H, body: `Move ${20 - i} is where it turned.` }))
const SONG = `[00:00.50]White goes first\n[00:01.50]Black thinks twice\n[00:02.50]\n[00:03.50]The clock says nothing nice\n[00:04.50]Shake hands`
/** Six seconds of a quiet tone, made here. */
const tone = () => { const n = 6 * 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), s = (o: number, t: string) => [...t].forEach((c, i) => (b[o + i] = c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) b[44 + i] = 128 + 6 * Math.sin(i / 6); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
const TABS = [['games', 'Games', 'G'], ['club', 'Club', 'C'], ['dues', 'Dues', 'D'], ['song', 'Song', 'S']].map(([value, label, i]) => ({ value, label, icon: <span className="grid place-items-center text-xl font-bold">{i}</span> }))
let pays = 0
const Games = ({ q, onOpen, at }: { q: string; at: number | null; onOpen: (g: Game) => void }) => {
  const [games, setGames] = useState<Game[]>([])
  const [more, setMore] = useState(true)
  const load = async () => { const page = await fetchGames(q, games.length); setGames((all) => [...all, ...page.filter((g) => !all.some((x) => x.id === g.id))]); if (page.length < 20) setMore(false) }
  return <GlassVirtualList key={q} variant="bare" aria-label="Games" items={games} itemKey={(g) => g.id} onReachEnd={more ? load : undefined} empty={more ? 'Fetching games' : 'No such game'} className="h-[26rem] rounded-[22px]" contentClassName="p-0">{(g) => <GlassItem title={`${g.white} – ${g.black}`} description={g.talk > 2 ? `${g.opening}. A long one, with a queen lost and won again, and a draw offered three times.` : g.opening} meta={`#${g.id}`} selected={g.id === at} onClick={() => onOpen(g)} />}</GlassVirtualList>
}
export const App = () => {
  const [tab, setTab] = useState('games')
  const [q, setQ] = useState('')
  const [seek, setSeek] = useState('')
  const [game, setGame] = useState<Game | null>(null)
  const [up, setUp] = useState(false)
  const [talk, setTalk] = useState<Say[]>(TALK)
  const [older, setOlder] = useState(true)
  const [friends, setFriends] = useState([{ timeZone: 'America/Bogota' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'Asia/Kathmandu', name: 'The mountain club at Namche' }])
  const [sum, setSum] = useState<number | null>(0)
  const [due, setDue] = useState(24)
  const [ask] = useState(() => createConfirm())
  const [src, setSrc] = useState<string>()
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => { const u = tone(); setSrc(u); return () => URL.revokeObjectURL(u) }, [])
  useEffect(() => { const t = setTimeout(() => setSeek(q), 300); return () => clearTimeout(t) }, [q])
  const words = useMemo(() => { const m = new Map<string, number>(); for (const s of talk) for (const w of String(s.body ?? '').toLowerCase().match(/[a-z]{4,}/g) ?? []) m.set(w, (m.get(w) ?? 0) + 1); return [...m].map(([label, value]) => ({ label, value })) }, [talk])
  const change = (id: string, part: object) => setTalk((all) => all.map((o) => (o.id === id ? { ...o, ...part } : o)))
  return <div className="min-h-dvh bg-[#e6ece4] text-neutral-900 dark:bg-[#141a14] dark:text-white">
    <main id="main" className="mx-auto max-w-2xl space-y-5 px-4 pt-6 pb-32">
      <h1 className="text-2xl font-semibold">{TABS.find((t) => t.value === tab)!.label}</h1>
      {tab === 'games' && <><GlassInput type="search" aria-label="Find a game" value={q} onChange={(e: any) => setQ(e.target.value)} className="w-full" /><GlassCard className="p-1.5"><Games key={seek} q={seek} at={game?.id ?? null} onOpen={(g) => { log('game ' + g.id); setGame(g); setUp(true) }} /></GlassCard></>}
      {tab === 'club' && <GlassBentoGrid columns={3}>
        <GlassBentoTile across={2} title={<h2>What we talk about</h2>}><GlassWordCloud aria-label="Words" data={words} height={200} /></GlassBentoTile>
        <GlassBentoTile title={<h2>Last game</h2>} description={game ? `${game.white} – ${game.black}` : 'None yet'} media={<div className="h-full min-h-20 bg-[conic-gradient(#333_25%,#ddd_0_50%,#333_0_75%,#ddd_0)] bg-[length:40px_40px]" />} />
        <GlassBentoTile across={3} title={<h2>Friends abroad</h2>}><GlassWorldClock variant="bare" aria-label="Friends" cities={friends} onRemove={async (c) => { if (!(await ask())) return; const was = friends; setFriends((all) => all.filter((x) => x.timeZone !== c.timeZone)); toast('Off the list', { action: { label: 'Undo', onAction: () => setFriends(was) } }) }} /></GlassBentoTile>
      </GlassBentoGrid>}
      {tab === 'dues' && <div className="grid grid-cols-1 gap-6 sm:grid-cols-2"><div className="space-y-3"><p>You owe <b>€{due}</b></p><GlassCalculator value={sum} onValueChange={(v) => { log('sum ' + v); setSum(v) }} onResult={(v, s) => log(`= ${s}: ${v}`)} className="w-full" /><GlassSoftButton onClick={() => setDue(Math.max(1, Math.round(sum ?? due)))}>Pay this much</GlassSoftButton><GlassSoftButton onClick={() => setSum(due)}>Start from €{due}</GlassSoftButton></div>
        <GlassForm onSubmit={async (v: any) => { log('pay ' + JSON.stringify(v)); await wait(500); if (pays++ === 0) throw new Error('bank'); setDue(0) }}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required name="card" brands={['visa', 'mastercard']} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField><div className="flex items-center gap-3"><GlassFormMessage sent="Thank you" /><GlassFormSubmit className="ms-auto">Pay €{due}</GlassFormSubmit></div></GlassForm></div>}
      {tab === 'song' && <><GlassAudioPlayer ref={audio} variant="card" src={src} title="Shake hands" muted /><GlassLyrics media={audio} lines={parseLyrics(SONG)} size="lg" className="h-72" /></>}
    </main>
    <GlassSheet open={up} onOpenChange={setUp}><GlassSheetContent><GlassSheetTitle>{game ? `${game.white} – ${game.black}` : ''}</GlassSheetTitle><GlassSheetBody>{game && <GlassCommentThread aria-label="Said" maxDepth={1} lines={2} comments={toCommentTree(talk)} onLoadMore={older ? async () => { await wait(500); setTalk((all) => [...all, ...OLD]); setOlder(false) } : undefined}
      onSend={async (body, to) => { await wait(400); setTalk((all) => { const mine = { id: 'm' + all.length, parentId: to?.id, author: 'Farah', time: Date.now(), body, mine: true }; return to ? [...all, mine] : [mine, ...all] }) }} onLike={(c, liked) => change(c.id, { liked, likes: (c.likes ?? 0) + (liked ? 1 : -1) })} onEdit={async (c, body) => { await wait(400); change(c.id, { body, edited: true }) }} onRemove={async (c) => { if (await ask()) { if (talk.some((o) => o.parentId === c.id)) change(c.id, { removed: true }); else setTalk((all) => all.filter((o) => o.id !== c.id)) } }} />}</GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Take it away?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Take away</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassTabBar items={TABS} value={tab} onValueChange={setTab} aria-label="Club" className="fixed inset-x-4 bottom-4 mx-auto max-w-md" />
    <GlassToaster />
  </div>
}
