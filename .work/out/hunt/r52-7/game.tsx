'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Mail01Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { throwConfetti, GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const land = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 180 90"><path fill="#8cc4dc" d="M0 0h180v90H0z"/><path fill="#5f8f5a" d="M20 60 40 20l50 10 60-14 14 40-60 24-50-6z"/><path fill="#d9a441" d="m90 30 60-14 14 40-40 14z"/></svg>')}`
const fields = [{ id: 'wood', name: 'The Wood', x: 25, y: 50 }, { id: 'gold', name: 'Gold Hill', x: 75, y: 45 }]
type User = { name: string; email: string; status: 'online' | 'away' | 'busy'; statusLabel?: string }
type Invite = { id: string; from: string; text: string }
let fails = 0
export const App = () => {
  const [user, setUser] = useState<User | null>(null)
  const [invites, setInvites] = useState<Invite[]>([{ id: 'i1', from: 'Kwame', text: 'A quick one before supper?' }, { id: 'i2', from: 'Mina', text: 'Revenge.' }])
  const [replies, setReplies] = useState<Record<string, string>>({})
  const [search, setSearch] = useState<{ field: string; secs: number } | null>(null)
  const [isle, setIsle] = useState<string | null>(null)
  const [mail, setMail] = useState(false)
  const [won, setWon] = useState(false)
  const [coins, setCoins] = useState(3)
  const [shop, setShop] = useState(false)
  const [sound, setSound] = useState(false)
  const [me, setMe] = useState(false)
  const coin = useRef<HTMLSpanElement>(null)
  useEffect(() => { const t = setTimeout(() => setUser({ name: 'Yuki Tanaka', email: 'yuki@play.example', status: 'online' }), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { const t = setTimeout(() => { setInvites((a) => [{ id: 'i0', from: 'Omar', text: 'New here, be kind.' }, ...a]); setMail(true) }, 5000); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!search) return; const t = setInterval(() => setSearch((s) => s && { ...s, secs: s.secs + 1 }), 1000); return () => clearInterval(t) }, [!search])
  useEffect(() => { if (search?.secs === 4) { setSearch(null); setIsle(null); setWon(true); setCoins((c) => c + 5) } }, [search?.secs])
  const play = (f: string) => { if (!coins) return setShop(true); setCoins((c) => c - 1); setSearch({ field: f, secs: 0 }) }
  const answer = (i: Invite, yes: boolean) => { log(`${i.id} ${yes} ${replies[i.id] ?? ''}`); setInvites((a) => a.filter((x) => x.id !== i.id)); if (yes) play('wood') }
  const acts: GlassActivity[] = []
  if (search) acts.push({ id: 'search', label: 'Looking for a game', leading: <HugeiconsIcon icon={Search01Icon} />, trailing: `${search.secs} s`, content: <><GlassPopoverTitle>{fields.find((f) => f.id === search.field)!.name}</GlassPopoverTitle><GlassPopoverDescription>{search.secs} seconds so far</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => { setSearch(null); setCoins((c) => c + 1); toast('Stopped, your coin is back') }}>Stop looking</GlassSoftButton></> })
  if (mail) acts.push({ id: 'mail', label: 'Omar wants to play', leading: <HugeiconsIcon icon={Mail01Icon} />, trailing: 'Omar', content: <><GlassPopoverTitle>Omar wants to play</GlassPopoverTitle><GlassInput aria-label="Answer Omar" className="w-full" /><GlassSoftButton size="lg" onClick={() => { setMail(false); toast.success('Sent') }}>Send</GlassSoftButton></> })
  return <>
    <GlassNavbar><GlassNavbarBrand href="#top">Hexland</GlassNavbarBrand><GlassNavbarActions><span ref={coin} data-coins="" className="tabular-nums">{coins} coins</span>
      <GlassUserMenu variant="plain" user={user}>{user && <><GlassMenuItem onSelect={() => setMe(true)}>Your name</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Status</GlassMenuSubTrigger><GlassMenuSubContent>{(['online', 'away', 'busy'] as const).map((s) => <GlassMenuItem key={s} onSelect={() => setUser({ ...user, status: s })}>{s}</GlassMenuItem>)}</GlassMenuSubContent></GlassMenuSub><GlassMenuItem onSelect={() => setSound(true)}>Sound</GlassMenuItem><GlassMenuItem onSelect={() => setShop(true)}>Coins</GlassMenuItem><GlassMenuSeparator /></>}<GlassMenuItem onSelect={() => setUser(null)}>Sign out</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <GlassDynamicIsland className="sticky top-20 z-30 mt-3" activities={acts} expanded={isle} onExpandedChange={(o) => { log('isle ' + o); setIsle(o) }} />
    <main id="main" className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-8">
      <GlassHotspots aria-label="Places to play"><img src={land} width={1200} height={600} alt="A wood and a hill" className="h-auto w-full rounded-3xl" />{fields.map((f) => <GlassHotspot key={f.id} x={f.x} y={f.y} label={f.name} disabled={!!search}><GlassPopoverTitle>{f.name}</GlassPopoverTitle><GlassPopoverDescription>One coin a game.</GlassPopoverDescription><GlassSoftButton onClick={() => play(f.id)}>Play here</GlassSoftButton></GlassHotspot>)}</GlassHotspots>
      <GlassCardStack aria-label="Invitations" className="min-h-60 max-w-80" empty="No invitations">{invites.map((i) => <article key={i.id} className="flex h-full flex-col gap-2"><h3 className="font-semibold">{i.from}</h3><p className="text-sm">{i.text}</p><GlassInput aria-label={`Answer ${i.from}`} value={replies[i.id] ?? ''} onChange={(e: any) => setReplies({ ...replies, [i.id]: e.target.value })} className="w-full" /><div className="mt-auto flex gap-2"><GlassSoftButton size="lg" className="flex-1" onClick={() => answer(i, false)}>No</GlassSoftButton><GlassSoftButton size="lg" variant="solid" className="flex-1" onClick={() => answer(i, true)}>Yes</GlassSoftButton></div></article>)}</GlassCardStack>
      <GlassButton onClick={(e) => void throwConfetti(e.currentTarget)}>Cheer</GlassButton>
    </main>
    <GlassDialog open={won} onOpenChange={setWon}><GlassDialogContent><GlassConfetti className="mx-auto" active={won} onEnd={() => log('paper gone')}><GlassDialogTitle>You won</GlassDialogTitle></GlassConfetti><GlassDialogDescription>Five coins for you.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Good</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setTimeout(() => play('gold'), 0)}>Again</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={me} onOpenChange={setMe}><GlassDialogContent><GlassDialogTitle>Who you are</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { await wait(400); setUser((u) => u && { ...u, name: v.name }); setMe(false) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={user?.name} className="w-full" /></GlassField><GlassField name="flag"><GlassFieldLabel>Flag</GlassFieldLabel><GlassCountryPicker suggested={['JP']} className="w-full" /></GlassField><GlassFormSubmit className="self-end">Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
    <GlassSheet open={shop} onOpenChange={setShop} side="right"><GlassSheetContent><GlassSheetTitle>Ten coins</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={async (v: any) => { log('pay ' + JSON.stringify(v)); await wait(600); if (++fails === 1) return { card: 'This card is asleep.' }; setCoins((c) => c + 10); setShop(false); setTimeout(() => void throwConfetti(coin.current!, { count: 40 }), 400) }}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput name="card" required defaultValue={{ number: '4242424242424242', expiry: '12/34' }} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField><div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassFormSubmit>Pay $2</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassSheet open={sound} onOpenChange={setSound} side="bottom"><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle><GlassSheetBody><GlassEqualizer aria-label="Sound" bands={['Music', 'Steps', 'Voices']} min={0} max={1} step={0.05} format={{ style: 'percent' }} curve={false} defaultValue={[0.8, 0.45, 0.2]} onValueCommit={(v) => log('vol ' + v)} className="mx-auto h-56 w-64" /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </>
}
