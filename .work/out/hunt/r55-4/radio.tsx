// A radio amateur's log: signing in, the contacts of a month and the countries heard, a card under the lens, a new contact, a round on the air.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Contact = { id: string; call: string; country: string; zone: string; at: string; band: string }
const C = ['Japan', 'Brazil', 'Norway', 'Georgia', 'New Zealand', 'Italy', 'Canada', 'South Africa', 'Iceland', 'India', 'Chile', 'Kenya']
const Z = ['Asia/Tokyo', 'America/Sao_Paulo', 'Europe/Oslo', 'Asia/Tbilisi', 'Pacific/Auckland', 'Europe/Rome', 'America/Toronto', 'Africa/Johannesburg', 'Atlantic/Reykjavik', 'Asia/Kolkata', 'America/Santiago', 'Africa/Nairobi']
const START: Contact[] = ['2026-10', '2026-11', '2026-12'].flatMap((m, k) => Array.from({ length: 20 - k * 8 }, (_, i) => { const n = (i * i + k) % 12; return { id: `${m}-${i}`, call: `${'JPLZ'[i % 4]}A${i}X${k}`, country: C[n], zone: Z[n], at: `${m}-${String(28 - i).padStart(2, '0')}T19:${10 + i}:00Z`, band: ['20 m', '40 m', '80 m'][i % 3] } }))
const card = (c: Contact) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 600 400"><path fill="#f4ecd8" d="M0 0h600v400H0z"/><path fill="#1f5f7a" d="M0 260q150-70 300 0t300 0v140H0z"/><circle cx="470" cy="110" r="52" fill="#e4573d"/><text x="40" y="120" font-size="72" font-weight="700" fill="#222">${c.call}</text><text x="42" y="160" font-size="18" fill="#444">${c.country}</text><text x="42" y="330" font-size="8" fill="#fff">To radio 4L1AB. Confirming our contact on ${c.band}, RST 599, 100 W into a dipole at 12 m.</text></svg>`)}`
const ask = createConfirm()
export function App() {
  const [user, setUser] = useState<string | null>(null), [last, setLast] = useState<string | null>(null)
  const [view, setView] = useState<'log' | 'air'>('log')
  const [log, setLog] = useState<Contact[] | null>(null)
  const [month, setMonth] = useState<string | null>('2026-10')
  const [word, setWord] = useState<number | null>(null)
  const [only, setOnly] = useState<string | null>(null)
  const [seen, setSeen] = useState<Contact | null>(null)
  const [adding, setAdding] = useState(false), [zone, setZone] = useState<string | null>(null)
  const [home, setHome] = useState<string | null>('Asia/Tbilisi')
  const [round, setRound] = useState<number | null>(null), [muted, setMuted] = useState(true), [loud, setLoud] = useState(0)
  const [news, setNews] = useToastNotifications({ from: () => ({ group: 'Log' }) })
  const tries = useRef(0), pass = useRef(0)
  useEffect(() => { if (!user) return; const t = setTimeout(() => setLog(START), 900); return () => clearTimeout(t) }, [user])
  useEffect(() => { if (!round || muted) return setLoud(0); const t = setInterval(() => setLoud((l) => (l > 0.5 ? 0.2 : 0.9)), 200); return () => clearInterval(t) }, [round, muted])
  const rows = (log ?? []).filter((c) => !month || c.at.startsWith(month))
  const words = useMemo(() => Object.entries(rows.reduce<Record<string, number>>((n, c) => ({ ...n, [c.country]: (n[c.country] ?? 0) + 1 }), {})).map(([label, value]) => ({ label, value })), [log, month])
  const shown = rows.filter((c) => !only || c.country === only)
  const clock = (z: string, at: string) => new Intl.DateTimeFormat('en', { timeZone: z, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(at))
  const signIn = async (way: string) => { await wait(700); if (way === 'passkey' && ++pass.current === 1) throw new Error('none'); setLast(way); setUser(way) }
  if (!user) return (
    <main className="grid min-h-dvh place-items-center p-4 text-neutral-900 dark:text-white"><GlassPanel className="w-full max-w-sm p-6"><h1 className="mb-4 text-center text-xl font-semibold">Log 73</h1>
      <GlassSignInButtons onSignIn={signIn} last={last} errorLabel="There is no passkey here yet. Try another way."><GlassSignInButton value="passkey">Continue with a passkey</GlassSignInButton><GlassSignInButton value="email">Continue with email</GlassSignInButton><GlassSignInButton value="club" asChild><a href="#club">Continue with the club</a></GlassSignInButton></GlassSignInButtons></GlassPanel></main>)
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white">
      <GlassScrollProgress className="fixed" />
      <GlassNavbar><GlassNavbarBrand href="#main">Log 73</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Log 73">{(['log', 'air'] as const).map((v) => <GlassNavbarLink key={v} href={`#${v}`} current={view === v} onClick={(e) => { e.preventDefault(); setView(v) }}>{v === 'log' ? 'Log' : 'On the air'}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassNotificationBell variant="plain" size="sm" items={news} onItemsChange={setNews} /><GlassSoftButton size="sm" onClick={() => { setUser(null); setLog(null) }}>Sign out</GlassSoftButton></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto max-w-4xl px-4 pt-6">
        {view === 'log' ? (<div className="grid gap-6">
          <div className="flex flex-wrap items-end gap-3"><h1 className="flex-1 text-2xl font-semibold">Contacts</h1><GlassMonthPicker aria-label="Month" today="2026-12-20" min="2026-09" max="2026-12" value={month} onValueChange={(m) => { say('month ' + m); setMonth(m); setOnly(null); setWord(null) }} /><GlassButton onClick={() => setAdding(true)}>New contact</GlassButton></div>
          <GlassPanel className="p-4"><h2 className="mb-2 font-semibold">Countries heard</h2><GlassWordCloud aria-label="Countries heard" height={200} data={words} onActiveChange={(i) => { say('word ' + i); if (i != null) setWord(i) }} empty={log ? 'No one heard' : 'On its way'} />
            <p className="mt-2 flex min-h-8 items-center gap-2 text-sm">{word != null && words[word] && !only && <GlassSoftButton size="sm" onClick={() => setOnly(words[word].label)}>Only {words[word].label}</GlassSoftButton>}{only && <GlassSoftButton size="sm" onClick={() => setOnly(null)}>All countries</GlassSoftButton>}</p></GlassPanel>
          <div className="flex items-center gap-3"><span id="tz" className="text-sm">Times in</span><GlassTimeZonePicker aria-labelledby="tz" size="sm" value={home} onValueChange={(z) => { say('zone ' + z); setHome(z) }} suggested={['Asia/Tbilisi', 'UTC']} /></div>
          {!log ? <p role="status">Loading the log…</p> : shown.length ? <GlassItemGroup aria-label="Contacts">{shown.map((c) => <GlassItem key={c.id} title={c.call} description={`${c.country}, ${c.band}`} meta={clock(home ?? 'UTC', c.at)} onClick={() => setSeen(c)} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => { setLog((l) => l!.filter((x) => x !== c)); toast(`${c.call} deleted`, { action: { label: 'Undo', onAction: () => setLog((l) => [...l!, c].sort((a, b) => b.at.localeCompare(a.at))) } }) } }]} />)}</GlassItemGroup> : <GlassEmptyState title="Nothing in this month" />}
        </div>) : (<div className="grid gap-6"><h1 className="text-2xl font-semibold">Sunday round</h1>
          <div className="relative isolate h-80 overflow-hidden rounded-[28px] bg-[#1f5f7a]"><div aria-hidden className="absolute -start-10 top-6 size-60 rounded-full bg-[#f2c14e]" /><div aria-hidden className="absolute end-10 -bottom-10 size-52 rounded-full bg-[#e4573d]" />
            {round ? <GlassCallControls startedAt={round} className="absolute inset-x-0 bottom-5 px-4"><GlassCallControl kind="microphone" shortcut="mod+d" pressed={muted} onPressedChange={(m) => { say('muted ' + m); setMuted(m) }} level={loud} /><GlassCallControl kind="speaker" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" onAction={async () => { if (!(await ask())) return; setRound(null); toast.success('Round logged', { description: 'Four stations' }) }} /></GlassCallControls>
              : <GlassCallControls key="in" showLabels status="Four stations on 3.650" className="absolute inset-x-0 bottom-5 px-4"><GlassCallAction kind="answer" label="Join" onAction={async () => { await wait(800); if (++tries.current === 1) throw new Error('no line'); setRound(Date.now()) }} onActionError={() => toast.error('No line. Try again.')} /></GlassCallControls>}</div>
        </div>)}
      </main>
      <GlassDialog open={!!seen} onOpenChange={(o) => !o && setSeen(null)}><GlassDialogContent className="w-[34rem]"><GlassDialogTitle>{seen?.call}</GlassDialogTitle>{seen && <GlassMagnifier className="aspect-[3/2] w-full" zoom={3}><img src={card(seen)} alt={`The card of ${seen.call}`} /></GlassMagnifier>}<GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={adding} onOpenChange={setAdding}><GlassSheetContent><GlassSheetTitle>New contact</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (v.call === 'TAKEN') return { zone: 'This station was not there then.' }; const n = Z.indexOf(v.zone); setLog((l) => [{ id: 'n' + Date.now(), call: v.call, country: C[n] ?? 'Elsewhere', zone: v.zone, at: '2026-12-20T18:00:00Z', band: v.band }, ...(l ?? [])]); setMonth('2026-12'); setAdding(false); toast.success(`${v.call} is in the log`) }}>
          <GlassField name="call"><GlassFieldLabel>Call sign</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write the call sign.</GlassFieldError></GlassField>
          <GlassField name="zone"><GlassFieldLabel>Where they are</GlassFieldLabel><GlassTimeZonePicker required value={zone} onValueChange={setZone} className="w-full" /><GlassFieldHint>{zone ? `There it is ${clock(zone, '2026-12-20T18:00:00Z')}` : 'A city or a country'}</GlassFieldHint><GlassFieldError match="valueMissing">Choose where they are.</GlassFieldError></GlassField>
          <GlassField name="band"><GlassFieldLabel>Band</GlassFieldLabel><GlassSelect label="Band" defaultValue="20 m" options={['20 m', '40 m', '80 m'].map((b) => ({ value: b, label: b }))} /></GlassField>
          <GlassFormMessage /><GlassFormSubmit>Log it</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Leave the round?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster />
    </div>
  )
}
