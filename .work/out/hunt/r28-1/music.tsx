import { useEffect, useRef, useState } from 'react'
import { GlassPlaylist, type GlassPlaylistTrack } from '@/components/liquid-glass/glass-playlist'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = () => window as any
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const Cover = ({ c }: { c: string }) => <svg viewBox="0 0 64 64" aria-hidden><path fill={c} d="M0 0h64v64H0z" /><circle cx="42" cy="22" r="11" fill="#f7c873" /></svg>
const song = (id: string, title: string, s: number, i: number, c: string): GlassPlaylistTrack => ({ id, title, artist: 'Loma & Co', src: quiet(s, i), duration: s, peaks: [0.2, 0.8, 0.5, 1, 0.3], cover: <Cover c={c} /> })
const TRACKS = [song('tram', 'Night Tram', 3, 1, '#24304f'), song('rain', 'Rain on Rustaveli', 20, 2, '#2f6f8f'), song('river', 'The Long Way Home Along the River', 20, 3, '#8f5f7d'), song('lamps', 'Lamps Go On', 20, 4, '#3c2f55'), song('salt', 'Salt', 20, 5, '#2e5c6e')]
const S = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={d} /></svg>
const ICONS: GlassIcon[] = [['sun', 'M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v3M12 20v3M1 12h3M20 12h3', 'Weather'], ['moon', 'M20 14A9 9 0 0110 4a9 9 0 1010 10z', 'Weather'], ['cloud-rain', 'M6 16a5 5 0 010-9 6 6 0 0111 1 4 4 0 010 8zM8 19v2M12 19v2M16 19v2', 'Weather'], ['drop', 'M12 3s7 8 7 12a7 7 0 01-14 0c0-4 7-12 7-12z', 'Weather'], ['house', 'M3 11l9-8 9 8v10H3z', 'Places'], ['flag', 'M5 21V4h12l-3 4 3 4H5', 'Places'], ['train', 'M6 3h12v14H6zM6 11h12M8 21l2-4M16 21l-2-4', 'Places'], ['boat', 'M3 16h18l-3 5H6zM12 2v12l7-2z', 'Places'], ['cup', 'M4 8h13v7a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 10h3v5h-3', 'Food'], ['cake', 'M4 12h16v9H4zM12 4v8', 'Food'], ['star', 'M12 3l3 6 6 1-4.500 4 1 7-5.500-3-5.500 3 1-7L3 10l6-1z', 'Marks'], ['heart', 'M12 21S3 15 3 9a5 5 0 019-3 5 5 0 019 3c0 6-9 12-9 12z', 'Marks']].map(([name, d, group]) => ({ name, icon: S(d), group, keywords: name === 'train' ? ['tram'] : [] }))
type Mix = { id: string; name: string; icon: string | null; songs: string[] }
const PRESETS: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Bass: [7, 5, 2, 0, 0, 0], Voice: [-5, -2, 3, 4, 1, -2] }
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function Music() {
  const [mixes, setMixes] = useState<Mix[]>([{ id: 'a', name: 'Harbour evenings', icon: 'moon', songs: ['tram', 'rain', 'river', 'lamps', 'salt'] }, { id: 'b', name: 'On the train', icon: 'train', songs: ['salt', 'rain'] }])
  const [at, setAt] = useState('a')
  const [on, setOn] = useState<string | null>(null)
  const [gains, setGains] = useState(PRESETS.Bass)
  const [saved, setSaved] = useState<number[]>()
  const [sleep, setSleep] = useState<number | null>(null)
  const [plays, setPlays] = useState(false)
  const [tune, setTune] = useState(false)
  const [make, setMake] = useState(false)
  const [phone, setPhone] = useState(false)
  const [big, setBig] = useState<string | null>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const mix = mixes.find((m) => m.id === at)!
  const now = TRACKS.find((t) => t.id === on)
  w().st = { on, gains, saved, sleep, plays, at, mixes, big }; w().ring = () => { setPhone(true); setBig('call') }
  useEffect(() => { const el = audio.current; if (!el) return; const a = () => setPlays(true), b = () => setPlays(false); el.addEventListener('play', a); el.addEventListener('pause', b); return () => { el.removeEventListener('play', a); el.removeEventListener('pause', b) } }, [])
  useEffect(() => { if (sleep === null) return; if (sleep === 0) { audio.current?.pause(); setSleep(null); toast('Good night'); return } const t = setTimeout(() => setSleep(sleep - 1), 1000); return () => clearTimeout(t) }, [sleep])
  const acts: GlassActivity[] = []
  if (phone) acts.push({ id: 'call', label: 'Mina is calling', trailing: 'Mina', leading: <Glyph name="bell" />, content: <><GlassPopoverTitle>Mina</GlassPopoverTitle><GlassSoftButton size="lg" onClick={() => setPhone(false)}>Decline</GlassSoftButton></> })
  if (plays && now) acts.push({ id: 'song', label: 'Now playing', leading: <span className="block size-5 overflow-hidden rounded-md [&_svg]:size-5!">{now.cover}</span>, trailing: now.title, content: <><GlassPopoverTitle>{now.title}</GlassPopoverTitle><GlassEqualizer aria-label="Sound, quick" className="w-full" value={gains} onValueChange={setGains} onValueCommit={setSaved} /><GlassSoftButton size="lg" onClick={() => audio.current?.pause()}>Pause</GlassSoftButton></> })
  if (sleep !== null) acts.push({ id: 'sleep', label: 'Sleep timer', leading: ICONS[1].icon, trailing: clock(sleep), content: <><GlassPopoverTitle>Sleep</GlassPopoverTitle><GlassPopoverDescription>{`Quiet in ${clock(sleep)}`}</GlassPopoverDescription><div className="grid grid-cols-2 gap-2"><GlassSoftButton size="lg" onClick={() => setSleep(sleep + 60)}>A minute more</GlassSoftButton><GlassSoftButton size="lg" onClick={() => setSleep(null)}>Stop</GlassSoftButton></div></> })
  const preset = Object.keys(PRESETS).find((k) => PRESETS[k].join() === gains.join())
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 p-4 pt-20">
      <GlassToaster side="bottom" />
      <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" activities={acts} expanded={big} onExpandedChange={setBig} />
      <header className="flex flex-wrap items-center gap-3">
        <GlassIconPicker key={mix.id} size="lg" aria-label="Icon of the mix" icons={ICONS} value={mix.icon} onValueChange={(icon) => setMixes((all) => all.map((m) => (m.id === at ? { ...m, icon } : m)))} suggested={['moon', 'star']} />
        <h1 className="min-w-0 flex-1 text-2xl font-semibold">{mix.name}</h1>
        <GlassButton onClick={() => setTune(true)}>Sound</GlassButton><GlassButton onClick={() => setSleep(90)}>Sleep</GlassButton>
      </header>
      <div className="grid gap-6 md:grid-cols-[1fr_22rem]">
        <section className="flex min-w-0 flex-col gap-4">
          <GlassItemGroup aria-label="Mixes">{mixes.map((m) => <GlassItem key={m.id} media={<span className="[&_svg]:size-6">{ICONS.find((i) => i.name === m.icon)?.icon ?? <Glyph name="plus" />}</span>} title={m.name} description={`${m.songs.length} songs`} selected={m.id === at} onClick={() => setAt(m.id)} />)}</GlassItemGroup>
          <GlassButton className="self-start" onClick={() => setMake(true)}>New mix</GlassButton>
        </section>
        <GlassPlaylist ref={audio} className="w-full" title={mix.name} tracks={mix.songs.map((id) => TRACKS.find((t) => t.id === id)!)} value={on} onValueChange={setOn} defaultRepeat="all"
          trackActions={({ id }) => [{ label: 'Remove', tone: 'red', icon: <Glyph name="trash" />, onSelect: () => setMixes((all) => all.map((m) => (m.id === at ? { ...m, songs: m.songs.filter((x) => x !== id) } : m))) }]} />
      </div>
      <GlassSheet open={tune} onOpenChange={setTune}><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-4">
        <GlassNativeSelect aria-label="Preset" className="w-full" value={preset ?? 'Yours'} onChange={(e) => PRESETS[e.target.value] && setGains(PRESETS[e.target.value])}>{[...Object.keys(PRESETS), ...(preset ? [] : ['Yours'])].map((n) => <option key={n}>{n}</option>)}</GlassNativeSelect>
        <GlassEqualizer aria-label="Sound" className="w-full" value={gains} onValueChange={setGains} onValueCommit={setSaved} />
      </GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={make} onOpenChange={setMake}><GlassDialogContent><GlassDialogTitle>New mix</GlassDialogTitle>
        <GlassForm onSubmit={async (sent: { name: string; icon: string }) => { w().sent = sent; await new Promise((r) => setTimeout(r, 300)); const id = String(Date.now()); setMixes((all) => [...all, { id, name: sent.name, icon: sent.icon || null, songs: [] }]); setAt(id); setMake(false) }}>
          <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} defaultValue={null} required /></GlassField>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /></GlassField>
          <GlassFormSubmit>Make it</GlassFormSubmit>
        </GlassForm></GlassDialogContent></GlassDialog>
    </main>
  )
}
