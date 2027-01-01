'use client'
import { useEffect, useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassThemeScript, GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const S = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ICONS = [{ name: 'hill', icon: <S d="M2 20 9 6l5 9 3-5 5 10z" /> }, { name: 'sun', icon: <S d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10" /> }, { name: 'bed', icon: <S d="M3 18V8m0 7h18v3M21 15v-3H3" /> }]
const FONTS = ['Georgia', 'Courier New', 'Arial', 'Verdana'], BEDS = ['Bunk 1', 'Bunk 2', 'Bunk 3', 'The loft', 'The stable']
const FIRST: GlassNotification[] = [{ id: 'n1', title: 'The spring runs again', description: 'Water is safe', time: new Date(), group: 'Hut' }]
let n = 1, sent = 0
export const App = () => {
  const [view, setView] = useState('today')
  const [news, setNews] = useState<readonly GlassNotification[]>(FIRST)
  const [live, setLive] = useState(false)
  const [bed, setBed] = useState<string | number | null>('Bunk 2')
  const [set, setSet] = useState(false)
  const [note, setNote] = useState<Record<string, string>>({})
  const [sign, setSign] = useState<{ text: string; font: string; icon: string } | null>(null)
  useEffect(() => { if (!live) return; const t = setInterval(() => setNews((a) => n > 9 ? a : [{ id: 'n' + ++n, title: `Party ${n} is on its way`, description: `${n} people`, time: Date.now(), group: n % 2 ? 'Arrivals' : 'Hut', type: 'info', actions: <GlassItemAction onClick={() => log('beds')} >Beds</GlassItemAction> }, ...a]), 700); return () => clearInterval(t) }, [live])
  return <div className="min-h-dvh pb-24" id="top"><GlassThemeScript storageKey="hut" />
    <GlassNavbar><GlassNavbarBrand href="#top">Ridge Hut</GlassNavbarBrand><GlassNavbarActions><GlassThemeSwitcher compact variant="plain" size="sm" storageKey="hut" onValueChange={(t) => log('bar ' + t)} /><GlassSoftButton onClick={() => setSet(true)}>Settings</GlassSoftButton></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-3xl space-y-5 p-4"><GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'today', label: 'Today' }, { value: 'sign', label: 'Sign' }, { value: 'desk', label: 'Desk' }]} />
      {view === 'today' && <div className="grid grid-cols-1 gap-5 md:grid-cols-2"><div className="space-y-3"><GlassNotificationCenter className="w-full" items={news} onItemsChange={(a) => { log('news ' + a.length); setNews(a) }} maxVisible={2} /><GlassButton size="sm" onClick={() => setLive(!live)}>{live ? 'Stop' : 'Listen'}</GlassButton></div>
        <div className="space-y-5"><GlassPopover><GlassPopoverTrigger>{`Bed: ${bed}`}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Where to sleep</GlassPopoverTitle><GlassWheelPicker aria-label="Bed" options={BEDS.map((b, i) => ({ value: b, label: b, disabled: i === 3 }))} value={bed} onValueChange={(b: any) => { log('bed ' + b); setBed(b) }} className="w-full" /><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
          <GlassFlipCard aria-label="Tonight" pressable={false} toggleLabel="Edit" className="h-64 w-full p-5" front={<div><p className="pe-8 text-[17px] font-semibold">Tonight</p><p className="mt-2 text-sm">{note.menu || 'Soup and bread'}</p></div>} back={<GlassForm className="space-y-3" onSubmit={async (v: any) => { log('menu ' + JSON.stringify(v)); setNote((a) => ({ ...a, menu: v.menu })) }}><GlassField name="menu"><GlassFieldLabel>Dinner</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">What is there?</GlassFieldError></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>} />
          <GlassCoupon offer="A free tea" title="For members" code="TEA" expires="2027-12-31" /></div></div>}
      {view === 'sign' && <div className="space-y-5"><GlassForm className="max-w-md space-y-4" summary="Not yet" onSubmit={async (v: any) => { log('sign ' + JSON.stringify(v)); await wait(400); if (!sent++) return { font: 'The printer does not have this one.' }; setSign(v); toast.success('Sent to the printer') }}>
        <GlassField name="icon"><GlassFieldLabel>Mark</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Choose a mark.</GlassFieldError></GlassField>
        <GlassField name="font"><GlassFieldLabel>Letters</GlassFieldLabel><GlassFontPicker fonts={FONTS} required className="w-full" /><GlassFieldError match="valueMissing">Choose letters.</GlassFieldError><GlassFieldError /></GlassField>
        <GlassField name="text"><GlassFieldLabel>Words</GlassFieldLabel><GlassTextarea rows={2} defaultValue="Shoes off, please" className="w-full" /></GlassField><GlassFormMessage sent="It is being printed." /><div className="flex gap-3"><GlassFormSubmit>Print</GlassFormSubmit><GlassFormReset>Reset</GlassFormReset></div></GlassForm>{sign && <p id="sign" className="text-3xl" style={{ fontFamily: sign.font }}>{sign.text}</p>}</div>}
      {view === 'desk' && <div className="space-y-5"><GlassCardStack aria-label="Guests" className="mx-auto h-72 max-w-80">{['Aino', 'Rafael', 'Wen'].map((g) => <article key={g} className="flex h-full flex-col gap-3"><h3 className="text-[17px] font-semibold">{g}</h3><GlassInput aria-label={`Note on ${g}`} inputMode="none" value={note[g] ?? ''} onChange={(e: any) => { const v = e.target.value; setNote((a) => ({ ...a, [g]: v })) }} className="w-full" /><GlassNumberInput aria-label={`Nights of ${g}`} defaultValue={1} min={1} max={9} /></article>)}</GlassCardStack><GlassVirtualKeyboard className="mx-auto w-full" />
        <GlassBarcodeScanner onProblem={(e) => log('problem ' + e)} onScan={({ value, typed }) => { log(`card ${value} ${typed}`); toast(`Card ${value}`) }} /></div>}
    </main>
    <GlassDialog open={set} onOpenChange={setSet}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><div className="py-3"><GlassItem title="Look" actions={<GlassThemeSwitcher variant="plain" size="sm" storageKey="hut" onValueChange={(t) => log('set ' + t)} />} /></div><GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster /></div>
}
