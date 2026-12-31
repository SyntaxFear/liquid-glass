'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, CallEnd01Icon, MusicNote03Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`
const hosts = [{ value: 'lena', name: 'Lena Brandt', email: 'lena@night.example', status: 'online' as const }, { value: 'sam', name: 'Sam Oduya', email: 'sam@night.example' }]
const songs = [
  { id: 'tram', name: 'Night Tram', long: 34, words: parseLyrics('[00:00.50]The last tram leaves at two\n[00:04]With nobody but you\n[00:08]\n[00:12]Rain writes on every pane\n[00:16]The street, and then again the street\n[00:20]And I am on the hill\n[00:24]With one lamp burning still\n[00:28]Ring once when you go by') },
  { id: 'boat', name: 'Lullaby for a Boat', long: 25, words: parseLyrics('[00:01]Schlaf, kleines Boot\n[00:05]Der Hafen hält die Lampe hoch\n[00:10]Die Netze träumen schon\n[00:15]Schlaf, kleines Boot').map((l, i) => ({ ...l, translation: ['Sleep, little boat', 'The harbour holds the lamp up high', 'The nets are dreaming now', 'Sleep, little boat'][i] })) },
  { id: 'hum', name: 'Fridge Hum', long: 20, words: [] },
]
const asks0 = [
  { id: 'a1', who: 'Nino', song: 'boat', note: 'For my father, who is out at sea tonight.' },
  { id: 'a2', who: 'Tom', song: 'hum', note: 'It is what my kitchen sounds like.' },
  { id: 'a3', who: 'Aylin', song: 'tram', note: 'I am on it right now.' },
]
const SOUND: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Voice: [-5, -2, 1, 4, 3, 0], Night: [-6, -2, 0, 1, -1, -6] }
let saves = 0
export const App = () => {
  const [host, setHost] = useState<string | null>('lena')
  const [tab, setTab] = useState('now')
  const [song, setSong] = useState(0)
  const [at, setAt] = useState(0)
  const [plays, setPlays] = useState(false)
  const [asks, setAsks] = useState<typeof asks0 | null>(null)
  const [queue, setQueue] = useState<string[]>([])
  const [call, setCall] = useState<'none' | 'rings' | 'runs'>('none')
  const [secs, setSecs] = useState(0)
  const [open, setOpen] = useState<string | null>(null)
  const [fund, setFund] = useState(60)
  const [giving, setGiving] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [sound, setSound] = useState<Record<string, number[]>>({ lena: SOUND.Flat, sam: SOUND.Voice })
  const user = hosts.find((h) => h.value === host) ?? null
  const now = songs[song]
  useEffect(() => { const t = setTimeout(() => setAsks(asks0), 1500); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!plays) return; const t = setInterval(() => setAt((a) => a + 0.25), 250); return () => clearInterval(t) }, [plays])
  useEffect(() => {
    if (at < now.long) return
    const next = queue[0]; setAt(0)
    if (next) { setSong(songs.findIndex((s) => s.id === next)); setQueue(queue.slice(1)) } else setPlays(false)
  }, [at, now.long, queue])
  useEffect(() => { if (call !== 'runs') return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t) }, [call])
  const answer = async (a: (typeof asks0)[number], yes: boolean) => {
    if (yes) { await wait(500); if (a.song === 'hum') { toast.error('Fridge Hum is not in the archive'); throw new Error('no') } setQueue((q) => [...q, a.song]) }
    log(`${a.id} ${yes}`)
    setAsks((all) => all!.filter((x) => x.id !== a.id))
    toast(yes ? `${a.who}'s song is next` : `Not tonight, ${a.who}`, { action: { label: 'Undo', onAction: () => { setAsks((all) => asks0.filter((x) => x.id === a.id || all!.some((y) => y.id === x.id))); if (yes) setQueue((q) => q.slice(0, -1)) } } })
  }
  const save = async (v: number[]) => { log('commit ' + v); if (++saves === 2) { await wait(400); toast.error('The sound was not saved', { action: { label: 'Retry', onAction: () => { toast.success('Saved') } } }) } }
  const activities: GlassActivity[] = []
  if (call !== 'none') activities.push({ id: 'call', label: call === 'rings' ? 'Omar is calling' : 'On air with Omar', leading: <HugeiconsIcon icon={Call02Icon} />, trailing: call === 'rings' ? 'Omar' : clock(secs), content: <div className="flex items-center gap-3"><div className="min-w-0 flex-1"><p className="truncate font-semibold">Omar Haddad</p><p className="text-sm tabular-nums opacity-70">{call === 'rings' ? 'Wants to say hello' : clock(secs)}</p></div>
    <GlassSoftButton iconOnly size="lg" variant="destructive" aria-label={call === 'rings' ? 'Decline' : 'Hang up'} onClick={() => { setCall('none'); setOpen(null) }}><HugeiconsIcon icon={CallEnd01Icon} /></GlassSoftButton>
    {call === 'rings' && <GlassSoftButton iconOnly size="lg" variant="solid" aria-label="Answer" onClick={() => { setSecs(0); setCall('runs'); setOpen(null); setPlays(false) }}><HugeiconsIcon icon={Call02Icon} /></GlassSoftButton>}</div> })
  if (plays) activities.push({ id: 'song', label: 'On air', leading: <HugeiconsIcon icon={MusicNote03Icon} />, trailing: clock(at), content: <><GlassPopoverTitle>{now.name}</GlassPopoverTitle><GlassPopoverDescription>{queue.length ? `Then ${songs.find((s) => s.id === queue[0])!.name}` : 'Nothing after it'}</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => setPlays(false)}>Stop the song</GlassSoftButton></> })
  const gains = sound[host ?? 'lena']
  const preset = Object.keys(SOUND).find((n) => SOUND[n].join() === gains.join()) ?? 'own'
  return <>
    <GlassNavbar><GlassNavbarBrand href="#top">Night Radio</GlassNavbarBrand><GlassNavbarActions>
      <GlassUserMenu variant="plain" user={user}>
        {user ? <><GlassUserMenuAccounts accounts={hosts} value={host!} onValueChange={(v) => { log('host ' + v); setHost(v); toast(`Good evening, ${hosts.find((h) => h.value === v)!.name}`) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setTab('sound')}>Sound</GlassMenuItem><GlassMenuItem onSelect={() => setLeaving(true)}>Sign out</GlassMenuItem></> : <GlassMenuItem onSelect={() => setHost('lena')}>Sign in</GlassMenuItem>}
      </GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <GlassDynamicIsland className="fixed inset-x-0 top-20 z-40" activities={activities} expanded={open} onExpandedChange={(o) => { log('island ' + o); setOpen(o) }} />
    <main id="main" className="mx-auto mt-16 flex max-w-2xl flex-col items-center gap-6 px-4 pb-32">
      <h1 className="text-2xl font-semibold">{user ? `${user.name}'s night` : 'Signed out'}</h1>
      <GlassTabs aria-label="Desk" value={tab} onValueChange={setTab} options={[{ value: 'now', label: 'On air' }, { value: 'asks', label: `Requests${asks?.length ? ` ${asks.length}` : ''}` }, { value: 'sound', label: 'Sound' }, { value: 'fund', label: 'Fund' }]} />
      {tab === 'now' && <div className="flex w-full flex-col gap-5"><GlassFlipClock seconds aria-label="Studio time" className="mx-auto w-full max-w-sm" />
        <div className="flex items-center gap-3"><h2 className="min-w-0 flex-1 truncate font-semibold">{now.name}</h2><GlassButton onClick={() => setPlays(!plays)}>{plays ? 'Pause' : 'Play'}</GlassButton></div>
        {now.words.length ? <GlassLyrics key={now.id} lines={now.words} value={at} onValueChange={(t) => { log('line ' + t); setAt(t); setPlays(true) }} className="h-64 w-full" /> : <p>No words</p>}
        <GlassItemGroup>{songs.map((s, i) => <GlassItem key={s.id} title={s.name} meta={clock(s.long)} onClick={() => { setSong(i); setAt(0) }} />)}</GlassItemGroup>
        <GlassButton onClick={() => { setTimeout(() => { setCall('rings'); setOpen('call') }, 700) }}>Open the lines</GlassButton></div>}
      {tab === 'asks' && (asks ? <GlassCardStack aria-label="Requests" className="min-h-60 max-w-80" empty="Nobody is waiting">{asks.map((a) => <article key={a.id} className="flex h-full flex-col gap-1"><h3 className="text-[17px] font-semibold">{a.who}</h3><p className="text-[13px] opacity-70">{songs.find((s) => s.id === a.song)!.name}</p><p className="mt-2 text-sm">{a.note}</p>
        <div className="mt-auto flex gap-2 pt-4"><GlassSoftButton size="lg" variant="solid" className="flex-1" onClick={() => answer(a, true)}>Play it</GlassSoftButton><GlassSoftButton size="lg" className="flex-1" onClick={() => void answer(a, false)}>Not tonight</GlassSoftButton></div></article>)}</GlassCardStack> : <p>Loading</p>)}
      {tab === 'sound' && <GlassCard className="flex w-full max-w-sm flex-col gap-4 p-5"><GlassSelect label="Preset" value={preset} onValueChange={(v) => v && SOUND[v] && setSound({ ...sound, [host!]: SOUND[v] })} options={[...Object.keys(SOUND).map((v) => ({ value: v, label: v })), ...(preset === 'own' ? [{ value: 'own', label: 'Yours' }] : [])]} />
        <GlassEqualizer aria-label="Sound of the desk" className="w-full" value={gains} onValueChange={(v) => setSound((s) => ({ ...s, [host!]: v }))} onValueCommit={save} /></GlassCard>}
      {tab === 'fund' && <div className="flex flex-col items-center gap-5"><GlassConfetti active={fund >= 100} onEnd={() => log('paper gone')}><GlassProgressCircle size="lg" celebrate value={Math.min(100, fund)} label={<span role="status">{fund >= 100 ? 'We can go on' : 'For a new mast'}</span>} /></GlassConfetti><GlassButton onClick={() => setGiving(true)}>Give</GlassButton></div>}
    </main>
    <GlassDialog open={giving} onOpenChange={setGiving}><GlassDialogContent><GlassDialogTitle>Give to Night Radio</GlassDialogTitle><Give done={(n) => { setFund((f) => f + n); setGiving(false); toast.success(`Thank you for ${n}`, { action: { label: 'Take back', onAction: () => setFund((f) => f - n) } }) }} /></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={leaving} onOpenChange={setLeaving}><GlassDialogContent><GlassDialogTitle>Sign out while on air?</GlassDialogTitle><GlassDialogDescription>The song goes on.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setHost(null); setTab('now') }}>Sign out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </>
}
const Give = ({ done }: { done: (n: number) => void }) => {
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [sum, setSum] = useState<number | null>(20)
  const n = useRef(0)
  return <GlassForm onSubmit={async (v: any) => { log('give ' + JSON.stringify(v) + ' ' + (card?.number ?? '-').slice(-4)); await wait(700); if (n.current++ === 0) return { card: 'Your bank said no. Try another card.' }; done(sum ?? 0) }}>
    <GlassField name="sum"><GlassFieldLabel>Euro</GlassFieldLabel><GlassNumberInput min={5} max={500} step={5} value={sum} onValueChange={setSum} /></GlassField>
    <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required suggested={['GE', 'DE']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
    <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={(c) => setCard(c)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassDialogClose>Not now</GlassDialogClose><GlassFormSubmit>Give</GlassFormSubmit></div></GlassForm>
}
