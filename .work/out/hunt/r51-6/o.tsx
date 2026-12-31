// Harbour Music: a whole small app.
import { useEffect, useRef, useState } from 'react'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { Glyph } from '@/components/liquid-glass/glass-parts'

function tone(sec: number, f: number) {
  const rate = 8000, n = Math.floor(sec * rate), wav = new DataView(new ArrayBuffer(44 + n))
  ;[0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, n].forEach((w, i) => wav.setUint32(i * 4, w, w < 0x50000000))
  for (let i = 0; i < n; i++) wav.setUint8(44 + i, 128 + 20 * Math.sin((i / rate) * f * 6.283))
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}
const SONGS = [
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', len: 24, about: 'Written on the last tram home.' },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', len: 6, about: 'One take, one umbrella.' },
  { id: 'river', title: 'The Long Way Home Along the River', artist: 'Loma & Co', len: 20, about: 'Forty kilometres on foot.' },
  { id: 'lamps', title: 'Lamps Go On', artist: 'The Harbour Clerks', len: 18, about: 'For the man who lights them.' },
]
const WORDS: Record<string, { time: number; text: string; translation?: string }[]> = {
  tram: ['The last tram leaves at two', 'With nobody but you', '', 'Rain writes on every pane', 'The street, and then again the street', 'And I am on the hill', 'With one lamp burning still', 'Ring once when you go by'].map((text, i) => ({ time: i * 3, text })),
  rain: ['Umbrellas up', 'Umbrellas down', 'Rustaveli drinks'].map((text, i) => ({ time: i * 2, text })),
  river: ['Along the river', 'Along, along'].map((text, i) => ({ time: i * 5, text })),
}
const Cover = ({ c }: { c: string }) => <svg viewBox="0 0 64 64" aria-hidden><path fill={c} d="M0 0h64v64H0z" /><circle cx="42" cy="22" r="11" fill="#ffcf5c" /></svg>
const C = ['#24304f', '#2f6f8f', '#8f5f7d', '#3c2f55']
const HOME: GlassLeaderboardEntry[] = [
  { id: 'yuki', name: 'Yuki Ono', score: 34 }, { id: 'ana', name: 'Ana Beridze', score: 31 }, { id: 'kwame', name: 'Kwame Mensah', score: 30 },
  { id: 'priya', name: 'Priya Raman', score: 29 }, { id: 'jonas', name: 'Jonas Weber', score: 12 }, { id: 'me', name: 'Mina Sato', score: 28, me: true },
]
export function App() {
  const audio = useRef<HTMLAudioElement>(null)
  const [tab, setTab] = useState<'play' | 'rank' | 'gear'>('play')
  const [files, setFiles] = useState<string[]>([])
  const [ids, setIds] = useState(SONGS.map((s) => s.id))
  const [song, setSong] = useState<string | null>(null)
  const [board, setBoard] = useState<GlassLeaderboardEntry[] | null>(null)
  const [who, setWho] = useState<string | null>(null)
  const [ear, setEar] = useState<{ value: number | null; charging: boolean }>({ value: null, charging: false })
  const [news, setNews] = useToastNotifications({ from: ({ type }) => ({ group: type === 'warning' ? 'Devices' : 'Music' }) })
  const [words, setWords] = useState(WORDS)
  useEffect(() => { const all = SONGS.map((s, i) => tone(s.len, 220 + 60 * i)); const t = setTimeout(() => setFiles(all), 500); return () => { clearTimeout(t); all.forEach((u) => URL.revokeObjectURL(u)) } }, [])
  useEffect(() => { const t = setTimeout(() => { setBoard(HOME); setEar({ value: 22, charging: false }) }, 900); return () => clearTimeout(t) }, [])
  const tracks = ids.flatMap((id) => { const i = SONGS.findIndex((s) => s.id === id), s = SONGS[i]; return s ? [{ id, title: s.title, artist: s.artist, src: id === 'lamps' ? './nothing.wav' : files[i] ?? '', cover: <Cover c={C[i]} />, duration: s.len }] : [] })
  const change = (id: string) => { ((window as any).said ??= []).push(id); setSong(id); setBoard((b) => b?.map((e) => (e.me ? { ...e, score: (e.score ?? 0) + 2 } : e)) ?? null); setEar((e) => ({ ...e, value: e.value == null ? null : Math.max(0, e.value - 3) })) }
  useEffect(() => { if (ear.value !== null && ear.value <= 20 && !ear.charging) toast.warning('Earphones are low', { id: 'low', description: `${ear.value}% left` }) }, [ear])
  const now = SONGS.find((s) => s.id === song)
  const remove = (id: string) => { const was = ids; setIds(ids.filter((x) => x !== id)); toast('Taken off the list', { description: SONGS.find((s) => s.id === id)?.title, action: { label: 'Undo', onAction: () => setIds(was) } }) }
  const person = board?.find((b) => b.id === who)
  return (
    <div className="min-h-screen pb-32">
      <GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} /></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl p-4">
        <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 -translate-x-1/2"
          items={[{ value: 'play', label: 'Listen', icon: <Glyph name="play" /> }, { value: 'rank', label: 'Listeners', icon: <Glyph name="user" /> }, { value: 'gear', label: 'Devices', icon: <Glyph name="settings" /> }] as any}>
          <GlassTabBarPanel value="play">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <GlassPlaylist ref={audio} tracks={tracks} value={song} onValueChange={change} title="Harbour Evenings" trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => remove(id) }]} />
              <div className="flex flex-col gap-6">
                <GlassFlipCard key={song ?? 'none'} aria-label="About the song" className="h-44 w-full p-5" front={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-[17px] font-semibold">{now?.title ?? 'Choose a song'}</p><p className="text-sm opacity-70">{now?.artist}</p></div>} back={<div><p className="pe-8">{now?.about ?? 'Nothing yet'}</p>{song && <GlassSoftButton onClick={() => setWords({ ...words, [song]: (words[song] ?? []).map((l) => ({ ...l, translation: `(${l.text.length})` })) })}>Translate the words</GlassSoftButton>}</div>} />
                <GlassLyrics media={audio} lines={words[song ?? ''] ?? []} className="h-72" />
              </div>
            </div>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="rank">
            <GlassLeaderboard aria-label="This week" podium max={4} items={(board ?? []).map((e) => ({ ...e, onSelect: () => setWho(e.id) }))} labels={{ empty: 'Nobody yet' }} className="mx-auto max-w-md" />
            <div className="mt-6 flex justify-center gap-3"><GlassButton onClick={() => setBoard((b) => b?.map((e) => ({ ...e, score: (e.score ?? 0) + (e.me ? 5 : 1) })) ?? null)}>Next week</GlassButton></div>
            <GlassSheet open={!!person} onOpenChange={(o) => !o && setWho(null)}>
              <GlassSheetContent><GlassSheetTitle>{person?.name}</GlassSheetTitle><GlassSheetBody>
                <GlassTiltCard className="mx-auto flex h-44 w-72 flex-col justify-between p-5"><GlassTiltLayer depth={40}><p className="text-xl font-semibold">{person?.score} hours</p></GlassTiltLayer><GlassSoftButton onClick={() => { setBoard((b) => b?.filter((e) => e.id !== who) ?? null); setWho(null); toast('Unfollowed') }}>Unfollow</GlassSoftButton></GlassTiltCard>
              </GlassSheetBody></GlassSheetContent>
            </GlassSheet>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="gear">
            <div className="mx-auto flex max-w-md flex-col items-center gap-6">
              <GlassBattery size="lg" value={ear.value} charging={ear.charging} label="Earphones" />
              <GlassButton onClick={() => setEar((e) => ({ value: e.charging ? e.value : 80, charging: !e.charging }))}>{ear.charging ? 'Take out' : 'Put in the case'}</GlassButton>
              <GlassItemGroup aria-label="Devices" className="w-full"><GlassItem title="Earphones" description="Connected" actions={<GlassBattery {...ear} aria-label="Earphones, battery" className="flex-row-reverse" />} /><GlassItem title="Speaker" description="Not in reach" actions={<GlassBattery value={null} aria-label="Speaker, battery" className="flex-row-reverse" />} /></GlassItemGroup>
              <GlassForm className="w-full" onSubmit={async ({ name, kind }: any) => { await new Promise((d) => setTimeout(d, 500)); if (name === 'bad') return { name: 'That one does not answer.' }; toast.success('Connected', { description: `${name}, ${kind}` }) }}>
                <GlassField name="name"><GlassFieldLabel>New device</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
                <GlassSelect name="kind" label="Kind" required placeholder="Choose" options={[{ value: 'speaker', label: 'Speaker' }, { value: 'ear', label: 'Earphones' }]} />
                <GlassFormMessage sent="Connected." /><GlassFormSubmit>Connect</GlassFormSubmit>
              </GlassForm>
            </div>
          </GlassTabBarPanel>
        </GlassTabBar>
      </main>
      <GlassToaster />
    </div>
  )
}
