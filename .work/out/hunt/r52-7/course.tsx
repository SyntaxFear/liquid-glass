'use client'
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, Clock01Icon, Home01Icon, Settings01Icon } from '@hugeicons/core-free-icons'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const zone: Record<string, string> = { GE: 'Asia/Tbilisi', DE: 'Europe/Berlin', JP: 'Asia/Tokyo' }
const family = [{ value: 'ana', name: 'Ana Beridze', email: 'ana@home.example' }, { value: 'luka', name: 'Luka Beridze', email: 'luka@home.example' }]
const deck = [{ id: 'boat', it: 'barca', en: 'boat' }, { id: 'rain', it: 'pioggia', en: 'rain' }, { id: 'bread', it: 'pane', en: 'bread' }, { id: 'hill', it: 'collina', en: 'hill' }]
type Mine = { left: string[]; typed: Record<string, string>; plan: number[]; country: string | null; been: string[] }
const fresh = (): Mine => ({ left: deck.map((d) => d.id), typed: {}, plan: [10, 15, 5, 0], country: null, been: [] })
let saved = 0
export const App = () => {
  const [who, setWho] = useState('ana')
  const [all, setAll] = useState<Record<string, Mine>>({ ana: fresh(), luka: { ...fresh(), left: ['bread'], country: 'DE', plan: [0, 30, 0, 0] } })
  const me = all[who], set = (p: Partial<Mine>) => setAll((a) => ({ ...a, [who]: { ...a[who], ...p } }))
  const [page, setPage] = useState('words')
  const [secs, setSecs] = useState(0)
  const [learns, setLearns] = useState(false)
  const [talk, setTalk] = useState<'none' | 'rings' | 'runs'>('none')
  const [open, setOpen] = useState<string | null>(null)
  const [paying, setPaying] = useState(false)
  useEffect(() => { if (!learns) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t) }, [learns])
  const cards = deck.filter((d) => me.left.includes(d.id))
  const check = (id: string) => { const d = deck.find((x) => x.id === id)!, good = (me.typed[id] ?? '').trim().toLowerCase() === d.en; log(`${id} ${good}`); setLearns(true); if (!good) return void toast.error(`${d.it} is ${d.en}`); set({ left: me.left.filter((x) => x !== id) }) }
  const acts: GlassActivity[] = []
  if (talk !== 'none') acts.push({ id: 'talk', label: 'Yuki', leading: <HugeiconsIcon icon={Call02Icon} />, trailing: talk === 'rings' ? 'Yuki is here' : 'Talking', content: <><GlassPopoverTitle>Yuki is here</GlassPopoverTitle><GlassPopoverDescription>Your talk begins now.</GlassPopoverDescription><div className="grid grid-cols-2 gap-2"><GlassSoftButton size="lg" onClick={() => { setTalk('none'); setOpen(null) }}>Leave</GlassSoftButton><GlassSoftButton size="lg" variant="solid" onClick={() => { setTalk('runs'); setOpen(null) }}>Join</GlassSoftButton></div></> })
  if (learns) acts.push({ id: 'time', label: 'Lesson', leading: <HugeiconsIcon icon={Clock01Icon} />, trailing: `${secs} s`, content: <><GlassPopoverTitle>Lesson</GlassPopoverTitle><GlassPopoverDescription>{`${4 - me.left.length} words known`}</GlassPopoverDescription><GlassSoftButton size="lg" onClick={() => { setLearns(false); setSecs(0) }}>Stop</GlassSoftButton></> })
  const user = family.find((f) => f.value === who)!
  const row = (id: string, name: string, icon: any, badge?: number) => <GlassSidebarMenuItem><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}><HugeiconsIcon icon={icon} />{name}</GlassSidebarMenuButton>{badge ? <GlassSidebarMenuBadge>{badge}</GlassSidebarMenuBadge> : null}</GlassSidebarMenuItem>
  return <GlassSidebarProvider>
    <GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>{row('words', 'Words', Home01Icon, cards.length)}{row('plan', 'My week', Settings01Icon)}{row('talk', 'Talks', Call02Icon)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
      <GlassSidebarFooter><GlassSidebarMenu><GlassSidebarMenuItem><GlassUserMenu user={user} side="top" align="start" trigger={<GlassSidebarMenuButton size="lg" tooltip={user.name}><GlassAvatar name={user.name} size="sm" /><span className="truncate">{user.name}</span></GlassSidebarMenuButton>}>
        <GlassUserMenuAccounts label="Family" accounts={family} value={who} onValueChange={(v) => { log('who ' + v); setWho(v) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setPage('plan')}>My week</GlassMenuItem></GlassUserMenu></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarFooter></GlassSidebar>
    <GlassSidebarInset>
      <GlassDynamicIsland className="fixed inset-x-0 top-4 z-40" size="lg" activities={acts} expanded={open} onExpandedChange={(o) => { log('isle ' + o); setOpen(o) }} />
      <div className="p-4"><GlassSidebarTrigger /></div>
      <main className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 pt-10 pb-24">
        {page === 'words' && <><GlassConfetti className="mx-auto" key={who} active={!cards.length}><h1 role="status" className="text-2xl font-semibold">{cards.length ? `${cards.length} words left` : 'All known'}</h1></GlassConfetti>
          <GlassCardStack loop key={'s' + who} aria-label="Words" className="mx-auto min-h-56 max-w-80" empty={<GlassButton onClick={() => set({ left: deck.map((d) => d.id), typed: {} })}>Once more</GlassButton>}>{cards.map((d) => <form key={d.id} className="flex h-full flex-col gap-3" onSubmit={(e) => { e.preventDefault(); check(d.id) }}><h2 className="text-xl font-semibold" lang="it">{d.it}</h2><GlassInput aria-label={`${d.it} in English`} value={me.typed[d.id] ?? ''} onChange={(e: any) => set({ typed: { ...me.typed, [d.id]: e.target.value } })} className="w-full" /><GlassSoftButton type="submit" size="lg" variant="solid" className="mt-auto">Check</GlassSoftButton></form>)}</GlassCardStack></>}
        {page === 'plan' && <Plan key={who} me={me} set={set} />}
        {page === 'talk' && <><h1 className="text-2xl font-semibold">Talks</h1><GlassWorldClock aria-label="Teachers" at="2026-10-16T09:00Z" home={me.country ? zone[me.country] : undefined} cities={[{ timeZone: 'Asia/Tokyo', name: 'Yuki' }, { timeZone: 'Europe/Rome', name: 'Carlo' }]} /><GlassButton onClick={() => setPaying(true)}>Pay for a talk</GlassButton></>}
      </main></GlassSidebarInset>
    <GlassDialog open={paying} onOpenChange={setPaying}><GlassDialogContent><GlassDialogTitle>A talk with Yuki</GlassDialogTitle><Pay done={() => { setPaying(false); setTimeout(() => { setTalk('rings'); setOpen('talk') }, 1500) }} /></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
const Plan = ({ me, set }: { me: Mine; set: (p: Partial<Mine>) => void }) => {
  const [plan, setPlan] = useState(me.plan)
  const countries = useCountryOptions({ chosen: me.been, suggested: ['IT', 'CH', 'SM', 'VA'], suggestedLabel: 'Where it is spoken' })
  const total = useMemo(() => plan.reduce((a, b) => a + b, 0), [plan])
  return <><h1 className="text-2xl font-semibold">My week</h1><GlassForm onReset={() => { setPlan(me.plan) }} onSubmit={async (v: any) => { log('save ' + JSON.stringify(v)); await wait(700); if (++saved === 1) throw new Error('offline'); if (total > 60) return { plan: 'An hour a day is enough.' }; set({ plan, country: v.country }); toast.success('Your week is set') }}>
    <GlassField name="plan"><GlassFieldLabel>Minutes a day</GlassFieldLabel><GlassEqualizer bands={['Read', 'Listen', 'Speak', 'Write']} min={0} max={60} step={5} format={(n) => `${n}`} unit="minutes" curve={false} value={plan} onValueChange={setPlan} className="w-full" /><GlassFieldHint>{total} minutes</GlassFieldHint><GlassFieldError match="customError" /></GlassField>
    <GlassField name="country"><GlassFieldLabel>You live in</GlassFieldLabel><GlassCountryPicker required countries={Object.keys(zone)} defaultValue={me.country} className="w-full" /><GlassFieldError match="valueMissing">Say where.</GlassFieldError></GlassField>
    <GlassField><GlassFieldLabel>Where you have been</GlassFieldLabel><GlassMultiSelect {...countries} value={me.been} onValueChange={(been: string[]) => set({ been })} empty="No country found" className="w-full" /></GlassField>
    <div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassSoftButton type="reset" size="lg">Undo changes</GlassSoftButton><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm></>
}
const Pay = ({ done }: { done: () => void }) => {
  const [card, setCard] = useState<{ v: GlassCardValue; ok: boolean } | null>(null)
  return <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); log('pay ' + card?.ok); done() }}><GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required size="lg" className="w-full" onValueChange={(v, { complete, brand }) => { log(`${brand} ${complete}`); setCard({ v, ok: complete }) }} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <div className="flex justify-end gap-3"><GlassDialogClose>Not now</GlassDialogClose><GlassSoftButton size="xl" type="submit" variant="solid" disabled={!card?.ok}>Pay</GlassSoftButton></div></form>
}
