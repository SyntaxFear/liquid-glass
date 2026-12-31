import { useEffect, useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ICONS = ['home', 'car', 'plane', 'gift', 'bike', 'boat', 'tent', 'book', 'cup', 'key'].map((name, i) => ({ name, icon: G(`M4 4h${8 + i}v${16 - i}h-${8 + i}z`), group: i < 5 ? 'Things' : 'Trips' }))
const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
type Pot = { id: string; name: string; icon: string | null; saved: number }
type Paid = { id: string; to: string; amount: number; pot: string }

function Lock({ onOpen, onOut }: { onOpen: () => void; onOut: () => void }) {
  const [pin, setPin] = useState(''), [wrong, setWrong] = useState(false), [busy, setBusy] = useState(false)
  const unlock = async (p: string) => {
    setBusy(true); await wait(500); setBusy(false)
    if (p === '2580') return onOpen()
    setWrong(true); setPin('')
  }
  return (
    <div className="mx-auto grid w-full max-w-72 justify-items-center gap-5 pt-10">
      <h1 className="text-xl font-semibold">Enter your PIN</h1>
      <GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} invalid={wrong} disabled={busy} onValueChange={(v) => { setPin(v); setWrong(false) }} onComplete={unlock} />
      <p role="status" className="h-5 text-sm">{wrong ? 'Not that one.' : ''}</p>
      <GlassNumberKeypad value={pin} disabled={busy} onValueChange={(v) => { setPin(v); setWrong(false) }} maxLength={4} onComplete={unlock} corner={<GlassSoftButton variant="bare" onClick={onOut}>Out</GlassSoftButton>} />
    </div>
  )
}

function Pots({ pots, setPots }: { pots: Pot[]; setPots: (f: (p: Pot[]) => Pot[]) => void }) {
  return (
    <div className="grid gap-3">
      {pots.map((p) => (
        <GlassPanel key={p.id} className="flex items-center gap-3 p-3" data-pot={p.id}>
          <GlassIconPicker size="md" aria-label={`Icon of ${p.name}`} icons={ICONS} value={p.icon} onValueChange={(icon) => setPots((all) => all.map((x) => (x.id === p.id ? { ...x, icon } : x)))} />
          <span className="flex-1 font-semibold">{p.name}</span><span data-saved>{money(p.saved)}</span>
          <GlassSoftButton size="sm" aria-label={`Delete ${p.name}`} onClick={() => { setPots((a) => a.filter((x) => x.id !== p.id)); toast(`${p.name} deleted`, { action: { label: 'Undo', onAction: () => setPots((a) => [...a, p]) } }) }}>Delete</GlassSoftButton>
        </GlassPanel>
      ))}
      <GlassSheet>
        <GlassSheetTrigger>New pot</GlassSheetTrigger>
        <GlassSheetContent><NewPot onNew={(p) => setPots((a) => [...a, p])} /></GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
function NewPot({ onNew }: { onNew: (p: Pot) => void }) {
  return (
    <>
      <GlassSheetTitle>New pot</GlassSheetTitle>
      <GlassForm method="post" onSubmit={async (v: any) => { (window as any).sent = v; await wait(400); if (v.name === 'Car') return { name: 'You have one of that name.' }; onNew({ id: v.name, name: v.name, icon: v.icon, saved: 0 }) }}>
        <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Choose an icon.</GlassFieldError></GlassField>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
        <GlassFormMessage sent="Made." />
        <GlassFormSubmit>Make it</GlassFormSubmit>
      </GlassForm>
    </>
  )
}

function Pay({ pots, onPay, busy }: { pots: Pot[]; onPay: (to: string, amount: number, pot: string) => void; busy: boolean }) {
  const [amount, setAmount] = useState(''), [pot, setPot] = useState<string | null>(null), [to, setTo] = useState('Ana')
  const from = pots.find((p) => p.id === pot)
  const n = Number(amount || 0)
  return (
    <div className="mx-auto grid w-full max-w-72 gap-4">
      <GlassInput aria-label="To" value={to} onValueChange={setTo} className="w-full" />
      <div className="flex items-center gap-2"><GlassSelect label="From" placeholder="From a pot" value={pot} onValueChange={setPot} options={pots.map((p) => ({ value: p.id, label: p.name }))} />
        <GlassPopover>
          <GlassPopoverTrigger>Split</GlassPopoverTrigger>
          <GlassPopoverContent aria-label="Split it"><GlassCalculator size="sm" className="w-full" defaultValue={n} onResult={(r) => setAmount(String(Math.max(0, Math.round(r * 100) / 100)))} /></GlassPopoverContent>
        </GlassPopover></div>
      <output className="text-center text-4xl font-semibold tabular-nums">{money(n)}</output>
      <GlassNumberKeypad type="decimal" value={amount} onValueChange={setAmount} maxLength={5} aria-label="Amount" />
      <GlassButton material="tinted" className="bg-sky-500 text-white" disabled={!n || !from || n > from.saved || busy} onClick={() => { onPay(to, n, pot!); setAmount('') }}>Send {money(n)}</GlassButton>
    </div>
  )
}

export function Bank() {
  const [screen, setScreen] = useState<'in' | 'pin' | 'app'>('in'), [last, setLast] = useState<string | null>(null)
  const [tab, setTab] = useState<'pots' | 'pay' | 'past' | 'me'>('pots')
  const [pots, setPots] = useState<Pot[]>([{ id: 'home', name: 'Home', icon: 'home', saved: 900 }, { id: 'trip', name: 'Trip', icon: 'plane', saved: 120.5 }])
  const [paid, setPaid] = useState<Paid[]>([{ id: 'a1', to: 'Tom', amount: 12.4, pot: 'Home' }])
  const [going, setGoing] = useState<(Paid & { left: number }) | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null), [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    if (!going) return
    const t = setTimeout(() => {
      if (going.left > 1) return setGoing({ ...going, left: going.left - 1 })
      setGoing(null); setExpanded(null)
      if (going.to === 'Nobody') return void toast.error('It came back', { description: 'No such person' })
      setPots((a) => a.map((p) => (p.id === going.pot ? { ...p, saved: p.saved - going.amount } : p)))
      setPaid((a) => [{ id: going.id, to: going.to, amount: going.amount, pot: going.pot }, ...a]); toast.success('Sent', { action: { label: 'Receipt', onAction: () => setOpen(going.id) } })
    }, 1000)
    return () => clearTimeout(t)
  }, [going])
  const activities: GlassActivity[] = going ? [{ id: 'pay', label: `Sending to ${going.to}`, leading: G('M4 12h16'), trailing: `${going.left} s`, content: <div className="flex items-center gap-3"><p className="flex-1">{money(going.amount)} to {going.to} in {going.left} s</p><GlassSoftButton onClick={() => { setGoing(null); setExpanded(null); toast('Called off') }}>Call off</GlassSoftButton></div> }] : []
  const shown = paid.find((p) => p.id === open)
  return (
    <div className="min-h-dvh pb-28 text-neutral-900 dark:text-white">
      <GlassToaster />
      <GlassDynamicIsland className="fixed inset-x-0 top-3 z-40" activities={activities} expanded={expanded} onExpandedChange={setExpanded} />
      {screen === 'in' && (
        <div className="mx-auto grid max-w-sm gap-4 p-4 pt-24"><GlassPanel className="p-6"><h1 className="mb-4 text-xl font-semibold">Pocket</h1>
          <GlassSignInButtons last={last} onSignIn={async (way) => { await wait(700); if (way === 'passkey') throw new Error('no'); setLast(way); setScreen('pin') }}>
            <GlassSignInButton value="email" icon={G('M4 6h16v12H4z')}>Continue with email</GlassSignInButton>
            <GlassSignInButton value="passkey" icon={G('M4 6h16v12H4z')}>Continue with a passkey</GlassSignInButton>
            <GlassSignInButton value="work" icon={G('M4 6h16v12H4z')} asChild><a href="#work">Continue with work</a></GlassSignInButton>
          </GlassSignInButtons></GlassPanel></div>
      )}
      {screen === 'pin' && <Lock onOpen={() => setScreen('app')} onOut={() => setScreen('in')} />}
      {screen === 'app' && (
        <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'pots', label: 'Pots', icon: G('M4 6h16v12H4z') }, { value: 'pay', label: 'Pay', icon: G('M4 12h16') }, { value: 'past', label: 'Past', icon: G('M4 6h16') }, { value: 'me', label: 'Me', icon: G('M12 4v16') }]}>
          <div className="mx-auto max-w-xl p-4 pt-20">
            <GlassTabBarPanel value="pots"><Pots pots={pots} setPots={setPots} /></GlassTabBarPanel>
            <GlassTabBarPanel value="pay"><Pay pots={pots} busy={!!going} onPay={(to, amount, pot) => setGoing({ id: 'p' + paid.length, to, amount, pot, left: 5 })} /></GlassTabBarPanel>
            <GlassTabBarPanel value="past"><ul className="grid gap-2">{paid.map((p) => <li key={p.id}><GlassPanel className="flex items-center gap-3 p-3"><span className="flex-1">{p.to}</span>{money(p.amount)}<GlassSoftButton size="sm" onClick={() => setOpen(p.id)} aria-label={`Receipt ${p.to}`}>Receipt</GlassSoftButton></GlassPanel></li>)}</ul></GlassTabBarPanel>
            <GlassTabBarPanel value="me">
              <GlassPanel className="grid gap-4 p-4"><div className="flex items-center justify-between"><span>Theme</span><GlassThemeSwitcher variant="plain" /></div>
                <GlassDialog><GlassDialogTrigger>Lock</GlassDialogTrigger><GlassDialogContent role="alertdialog"><GlassDialogTitle>Lock the app?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setScreen('pin')}>Lock</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></GlassPanel>
            </GlassTabBarPanel>
          </div>
        </GlassTabBar>
      )}
      <GlassDialog open={!!shown} onOpenChange={(o) => o || setOpen(null)}>
        <GlassDialogContent aria-label="Receipt">
          {shown && <GlassReceipt variant="bare" className="w-full" title="Pocket" details={[{ label: 'Number', value: shown.id.toUpperCase(), copy: true }]} items={[{ id: 'x', title: `To ${shown.to}`, price: shown.amount }]} adjustments={[{ label: 'Fee', amount: 'Free' }]} payments={[{ label: 'From the pot', amount: shown.amount }]} />}
          <GlassDialogClose>Done</GlassDialogClose>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
