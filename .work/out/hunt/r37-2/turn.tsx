'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FingerPrintIcon, Mail01Icon, Moon02Icon, Sun03Icon, VolumeHighIcon, Wifi01Icon, FlashlightIcon, Timer02Icon, Camera01Icon } from '@hugeicons/core-free-icons'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { createToggleController } from '@ui-sdk/react/toggle'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const w = window as any; w.told = []
const told = (...a: any[]) => { w.told.push(a) }
const wait = (ms: number, bad?: boolean) => new Promise<void>((y, n) => setTimeout(() => (bad ? n(new Error('Offline')) : y()), ms))
const Wall = ({ children }: any) => <div className="relative isolate flex w-full flex-col items-center gap-6 overflow-clip rounded-[20px] bg-[#2b7a99] p-6"><span className="absolute -top-16 left-16 -z-10 size-60 rounded-full bg-[#f2c14e]" /><span className="absolute -right-10 -bottom-20 -z-10 size-72 rounded-full bg-[#e4573d]" />{children}</div>
/** The landing page of the shop: all that stands over a picture. */
export const Landing = () => {
  const [follow] = useState(() => createToggleController())
  return (
    <Wall>
      <GlassCoupon variant="glass" offer="15 € Rabatt" title="Frühling am Hafen" description="Ab 60 €" code="FRUEHLING" expires="2026-12-31" locale="de" applyLabel="Einlösen" pendingLabel="Prüfe" successLabel="Eingelöst" errorLabel="Ungültig" expiredLabel="Vorbei" copyLabel="Kopieren" onApply={() => wait(600)} onAppliedChange={(v) => told('applied', v)} className="max-w-md" />
      <GlassSignInButtons variant="glass" layout="row" size="md" onSignIn={(v) => { told('in', v); return wait(700, v === 'passkey') }} last="mail" className="max-w-lg" errorLabel={(e: any) => <>Sorry: {e.message}</>}>
        <GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={FingerPrintIcon} />}>Passkey</GlassSignInButton><GlassSignInButton value="mail" icon={<HugeiconsIcon icon={Mail01Icon} />}>Mail</GlassSignInButton></GlassSignInButtons>
      <GlassTicket variant="glass" title="Boat to the lighthouse" description="North Pier" details={[{ label: 'Guest', value: 'Maria Papadopoulou' }, { label: 'Day', value: '3 May' }, { label: 'From', value: '10:00' }]} number="LH-0012" code="https://x.example/12" className="max-w-lg"><GlassSoftButton>Show the way</GlassSoftButton></GlassTicket>
      <div className="flex flex-wrap gap-3"><GlassFollowButton controller={follow} tone="green" label="Join" pressedLabel="Joined" undoLabel="Leave" /><GlassFollowButton iconOnly tone="red" aria-label="Follow the boat" /><GlassFollowButton tone="neutral" size="lg" onPressedChange={(on, d) => { told('try', on); d.cancel() }} label="Ask" pressedLabel="Asked" /><GlassFollowButton disabled defaultPressed /></div>
      <div className="flex gap-6"><GlassAnalogClock color="#e4573d" seconds numerals size="md" label="Pier" /><GlassAnalogClock at="nothing" /><GlassAnalogClock at={Date.UTC(2027, 0, 1, 9)} timeZone="Asia/Tokyo" className="w-24" locale="ar-EG" label="طوكيو" /></div>
      <GlassControlCenter variant="glass" aria-label="House"><GlassControlToggle columns={2} rows={2} label="Lamps" description="4 on" icon={<HugeiconsIcon icon={Sun03Icon} />} pressedIcon={<HugeiconsIcon icon={Moon02Icon} />} tone="green" /><GlassControlSlider label="Heat" min={5} max={30} step={0.5} defaultValue={19} format={(v) => `${v} °C`} tone="red" icon={<HugeiconsIcon icon={FlashlightIcon} />} onValueCommit={(v) => told('heat', v)} /><GlassControlSlider orientation="horizontal" label="Music" icon={<HugeiconsIcon icon={VolumeHighIcon} />} defaultValue={30} name="music" onValueCommit={(v) => told('music', v)} /><GlassControlButton columns={2} label="Camera" icon={<HugeiconsIcon icon={Camera01Icon} />} asChild><a href="#camera" /></GlassControlButton><GlassControlButton label="Timer" disabled icon={<HugeiconsIcon icon={Timer02Icon} />} /></GlassControlCenter>
    </Wall>
  )
}
/** The office: what is edited, in dialogs, in tabs, in a popover, with a filter. */
const ALL: GlassGanttTask[] = [
  { value: 'a', label: 'Boat 1, mugs', start: '2026-12-28', end: '2026-12-30', progress: 100, locked: true }, { value: 'b', label: 'Boat 2, lanterns and glass', start: '2026-12-30', end: '2027-01-03', progress: 40, after: 'a' }, { value: 'c', label: 'Truck to Tbilisi', start: '2027-01-04T09:00', end: '2027-01-04T18:00', after: 'b', tone: 'orange' }, { value: 'd', label: 'Shelf', start: '2027-01-06', milestone: true, after: 'c', tone: 'green' },
]
const WAYS = { shop: [{ from: 'Order', to: 'Paid?' }, { from: 'Paid?', to: 'Pack', label: 'Yes' }, { from: 'Paid?', to: 'Remind', label: 'No' }, { from: 'Remind', to: 'Paid?' }, { from: 'Pack', to: 'Hatch' }], post: [{ from: 'Order', to: 'Pack' }, { from: 'Pack', to: 'Post' }, { from: 'Post', to: 'Home?' }, { from: 'Home?', to: 'Done', label: 'Yes' }, { from: 'Home?', to: 'Neighbour', label: 'No' }] }
export const Office = () => {
  const [tasks, setTasks] = useState(ALL), [which, setWhich] = useState('all'), [way, setWay] = useState<'shop' | 'post'>('shop'), [at, setAt] = useState<string | null>('Pack'), [people, setPeople] = useState(['ana']), [loaded, setLoaded] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 800); return () => clearTimeout(t) }, [])
  const shown = !loaded ? [] : which === 'all' ? tasks : tasks.filter((t) => (t.progress ?? 0) < 100)
  return (
    <div className="flex flex-col gap-8">
      <GlassTabs aria-label="Which" value={which} onValueChange={setWhich} options={[{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }]} />
      <GlassPanel className="p-4"><GlassGanttChart aria-label="Boats" tasks={shown} now="2026-12-30" empty="Loading" onTaskChange={(t, was) => { told('task', t.value, t.start, was.start); setTasks((all) => all.map((x) => (x.value === t.value ? t : x))) }} /></GlassPanel>
      <GlassTabs aria-label="Way" value={way} onValueChange={(v) => setWay(v as any)} options={[{ value: 'shop', label: 'In the shop' }, { value: 'post', label: 'By post' }]} />
      <GlassPanel className="p-4"><GlassFlowDiagram orientation="horizontal" aria-label="The way" data={WAYS[way]} active={at} onActiveChange={(a) => { told('step', a); setAt(a) }} nodes={[{ id: 'Pack', tone: 'blue', description: 'Paper only' }]} /></GlassPanel>
      <p data-at="">{String(at)}</p>
      <GlassDialog><GlassDialogTrigger>Who packs</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Who packs</GlassDialogTitle>
        <GlassForm onSubmit={async (v: any) => { told('sent', JSON.stringify(v)); await wait(400) }}><GlassTransferList name="people" className="h-80" size="lg" options={[{ value: 'ana', label: 'Ana', group: 'Hall' }, { value: 'emre', label: 'Emre', group: 'Hall' }, { value: 'nino', label: 'Nino', group: 'Pier', disabled: true, trailing: 'Away' }, { value: 'lena', label: 'Lena', group: 'Pier' }]} value={people} onValueChange={setPeople} /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
      <GlassForm onSubmit={(v: any) => { told('theme', JSON.stringify(v)) }}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassGradientPicker types={['linear', 'radial']} maxStops={3} alpha={false} defaultValue="linear-gradient(to right, red, blue)" swatches={['#0088ff', '#34c759']} /></GlassField><GlassInput name="note" aria-label="Note" /><button type="reset">Reset</button><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>
      <GlassStorageMeter size="lg" tube={false} label="Pallets" max={20} format={String} data={[{ label: 'Mugs', value: 11 }, { label: 'Rope', value: 12, tone: 'green' }]} valueLabel={(u, m) => `${u} of ${m}`} freeLabel={null} />
      <GlassStorageMeter aria-label="Mail" legend={false} size="sm" max={5e9} data={[{ label: 'Mail', value: 1.2e9 }]} />
    </div>
  )
}
/** The checkout: the cart in German, beside the summary, in an accordion on a phone. */
export const Kasse = () => {
  const [items, set] = useState([{ id: 'a', title: 'Emaillebecher', description: 'Meerblau', price: 24, quantity: 2 }, { id: 'b', title: 'Sturmlaterne', price: 89.5, soldOut: true }, { id: 'c', title: 'Hanfseil', price: 18.25, quantity: 1, min: 1, max: 9, href: '#rope' }, { id: 'd', title: 'Ölzeug', price: 164 }] as any[]), [off, setOff] = useState(false)
  const cart = { items, currency: 'EUR', locale: 'de', labels: { subtotal: 'Zwischensumme', total: 'Summe', checkout: 'Zur Kasse', remove: 'Entfernen', quantity: 'Anzahl', soldOut: 'Ausverkauft' }, countLabel: (n: number) => `${n} Dinge`, adjustments: [{ label: 'Versand', amount: null }, ...(off ? [{ label: 'HALLO', amount: -20 }] : [])] }
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <GlassShoppingCart {...cart} title="Warenkorb" onQuantityChange={(id, quantity) => { told('q', id, quantity); set((a) => a.map((i) => (i.id === id ? { ...i, quantity } : i))) }} onRemove={(id) => { told('r', id); set((a) => a.filter((i) => i.id !== id)) }} actions={<GlassButton asChild><a href="#pay">Weiter</a></GlassButton>}>
        <GlassCoupon offer="20 €" title="Hallo" code="HALLO" applied={off} onAppliedChange={setOff} onApply={() => wait(500)} />
      </GlassShoppingCart>
      <GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>Ihre Bestellung</GlassAccordionTrigger><GlassAccordionContent><GlassShoppingCart {...cart} variant="bare" title={null} aria-label="Bestellung" className="max-h-72" /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    </div>
  )
}
/** The till: quick settings in a popover with a lock; a phone on the page; a text in a box; the theme. */
export const Desk = () => {
  const [locked, setLocked] = useState(false), [phone, setPhone] = useState(true), [sky, setSky] = useState('linear-gradient(200deg, #1d2b64 0%, #ff8d6b 100%)'), [wifi, setWifi] = useState(true), [open, setOpen] = useState(false)
  return (
    <div className="flex flex-wrap items-start gap-8">
      <GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Quick</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Quick</GlassPopoverTitle><GlassControlCenter variant="bare" aria-label="Quick"><GlassControlToggle columns={2} label="Wi-Fi" description={wifi ? 'Harbour' : 'Off'} icon={<HugeiconsIcon icon={Wifi01Icon} />} pressed={wifi} onPressedChange={(on) => { setWifi(on); wait(500, true).catch(() => { setWifi(!on); toast.error('No Wi-Fi') }) }} /><GlassControlButton columns={2} label="Lock now" icon={<HugeiconsIcon icon={Timer02Icon} />} onClick={() => setLocked(true)} /><GlassControlSlider label="Light" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultValue={50} onValueCommit={(v) => told('light', v)} /></GlassControlCenter></GlassPopoverContent></GlassPopover>
      <GlassThemeSwitcher />
      <div className="relative h-[560px] w-[290px] overflow-clip rounded-[44px] bg-neutral-100 p-6 dark:bg-neutral-900" data-phone=""><button type="button" onClick={() => setPhone(true)}>Lock the phone</button><GlassLockScreen inline locked={phone} onLockedChange={setPhone} wallpaper={<div style={{ background: sky }} className="size-full" />} dim={0.2} timeZone="Asia/Tbilisi" hour12 time={new Date('2026-12-30T07:05:00Z')} labels={{ slide: 'Open the shop' }} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch"><HugeiconsIcon icon={FlashlightIcon} /></GlassButton>}><GlassAlert title="Three orders" /></GlassLockScreen></div>
      <GlassGradientPanel aria-label="Sky" value={sky} onValueChange={setSky} onValueCommit={(v) => told('sky', v)} presets={['linear-gradient(90deg, #ff2d55, #6155f5)']} />
      <div className="h-64 w-72 overflow-y-auto rounded-[20px] bg-white dark:bg-[#1c1d20]" data-box="" tabIndex={0}><GlassScrollProgress className="sticky top-0" />{Array.from({ length: 20 }, (_, i) => <p key={i} className="p-3">Line {i + 1} of the terms</p>)}</div>
      <GlassLockScreen locked={locked} onLockedChange={(v) => { told('locked', v); setLocked(v) }} /><GlassToaster />
    </div>
  )
}
