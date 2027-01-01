// A climbing hall's terminal and its desk: one comes in with a number, a belay slot is set by length, money is put on a card, how full it is; the desk changes hall, light, sound and its own keys.
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CreditCardIcon, FlashlightIcon, Mail01Icon, Moon02Icon, Settings01Icon, Sun03Icon, Timer02Icon, UserGroupIcon, VolumeHighIcon, Wifi01Icon } from '@hugeicons/core-free-icons'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms)), MIN = 60000
const I = (i: any) => <HugeiconsIcon icon={i} />
const HALLS = [{ value: 'north', name: 'Northwall', detail: '18 m, ropes' }, { value: 'cave', name: 'The Cave', detail: 'Boulders' }, { value: 'old', name: 'Old Brewery', detail: 'Shut until March', disabled: true }]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FULL: Record<string, { columns: string[]; rows: string[]; data: (number | null)[][] }> = {
  north: { rows: DAYS, columns: Array.from({ length: 12 }, (_, i) => `${i + 10}:00`), data: DAYS.map((_, d) => Array.from({ length: 12 }, (_, h) => (d === 0 && h < 4 ? null : Math.round(40 + 35 * Math.sin(h / 2 + d))))) },
  cave: { rows: DAYS.slice(4), columns: ['Morning', 'Noon', 'Evening'], data: [[4, 0, 31], [22, 40, 28], [18, 35, null]] },
}
type Member = { name: string; credit: number }
type Keys = Record<string, string>
export function App() {
  const [hall, setHall] = useState('north'), [page, setPage] = useState('door'), [pin, setPin] = useState(''), [wrong, setWrong] = useState(false), [inside, setInside] = useState<Member | null>(null), [busy, setBusy] = useState(false)
  const [length, setLength] = useState<number | null>(null), [slots, setSlots] = useState<{ who: string; ms: number }[]>([]), [top, setTop] = useState(false), [amount, setAmount] = useState(''), [set, setSet] = useState(false), [keys, setKeys] = useState<Keys>({ Door: 'mod+shift+d', Lights: 'alt+l', 'Top up': '' })
  const [light, setLight] = useState<Record<string, number>>({ north: 70, cave: 20 }), [music, setMusic] = useState(35), [mute, setMute] = useState(false), [cell, setCell] = useState<{ row: number; column: number } | null>(null), [last, setLast] = useState<string>('')
  const [full, setFull] = useState<(typeof FULL)[string] | null>(null), falls = useRef(0), money = useRef(0), goes = useRef(0), [news, setNews] = useState(3)
  useEffect(() => { let on = true; setFull(null); wait(900).then(() => on && setFull(FULL[hall])); return () => { on = false } }, [hall])
  useShortcut(keys.Door, () => { say('key door'); setPage('door') }); useShortcut(keys.Lights, () => { say('key lights'); setLight((l) => ({ ...l, [hall]: l[hall] ? 0 : 70 })) }); useShortcut(keys['Top up'], () => { say('key top'); setTop(true) })
  const enter = async (v: string) => { say('pin', v); setBusy(true); await wait(700); setBusy(false); if (v !== '2580') { setWrong(true); await wait(700); setPin(''); setWrong(false); return } setInside({ name: 'Mara Lind', credit: 12 }); setPin('') }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Crag</GlassNavbarBrand><GlassNavbarActions><GlassWorkspaceSwitcher variant="plain" align="end" heading="Halls" label="Hall" workspaces={HALLS} value={hall} onValueChange={async (v) => { say('hall', v); await wait(900); if (goes.current++ < 1) { toast.error('The Cave does not answer'); throw new Error('cave') } setHall(v) }} addLabel="New hall" onAdd={() => toast('Ask the office')} /><GlassNavbarAction onClick={() => setSet(true)}>Settings</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pt-5 pb-28">
      {page === 'door' && (inside ? <GlassPanel className="flex flex-col gap-4 p-5"><h2 className="text-[17px] leading-6 font-semibold">Hello {inside.name}</h2><output data-credit className="text-3xl font-semibold">${inside.credit}</output>
        <GlassForm onSubmit={async (v: any) => { say('slot', v, length); await wait(600); setSlots((s) => [...s, { who: inside.name, ms: length! }]); setLength(null); toast.success('Booked') }} className="flex flex-col gap-4"><GlassField name="slot"><GlassFieldLabel>Belay me for</GlassFieldLabel><GlassDurationPicker required min={15 * MIN} max={hall === 'cave' ? 60 * MIN : 180 * MIN} step={15} value={length} onValueChange={(v) => { say('length', v / MIN); setLength(v) }} className="w-full" /><GlassFieldHint>{hall === 'cave' ? 'An hour at most here.' : 'Three hours at most.'}</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField><div className="flex gap-2"><GlassFormSubmit>Book</GlassFormSubmit><GlassButton variant="soft" onClick={() => setTop(true)}>Top up</GlassButton><GlassButton variant="soft" onClick={() => setInside(null)}>Leave</GlassButton></div></GlassForm>
        <ul>{slots.map((s, i) => <li key={i}>{s.who}: {s.ms / MIN} min</li>)}</ul></GlassPanel>
        : <div className="mx-auto grid w-full max-w-72 justify-items-center gap-4"><GlassOtpInput aria-label="Your number" length={4} mask value={pin} onValueChange={setPin} onComplete={enter} invalid={wrong} disabled={busy} /><p role="status">{busy ? 'Looking you up' : wrong ? 'Nobody has that number' : 'Type your number'}</p><GlassNumberKeypad className="w-full" value={pin} onValueChange={setPin} maxLength={4} onComplete={enter} disabled={busy} corner={<GlassButton variant="soft" size="sm" onClick={() => toast('Go to the desk')}>Help</GlassButton>} /></div>)}
      {page === 'full' && <GlassPanel className="flex flex-col gap-4 p-5"><h2 className="text-[17px] leading-6 font-semibold">How full: {HALLS.find((h) => h.value === hall)!.name}</h2>{full ? <GlassHeatmap aria-label="How full" {...full} format={(v) => `${v} people`} active={cell} onActiveChange={(c: any) => { say('cell', c); setCell(c); if (c) setLast(`${full.rows[c.row]} ${full.columns[c.column]}`) }} /> : <p>Loading</p>}<div className="flex items-center gap-3"><GlassButton disabled={!last} onClick={() => toast(`Reserved for ${last}`)}>Reserve it</GlassButton><span>{last}</span></div></GlassPanel>}
      {page === 'room' && <GlassControlCenter aria-label="The room" className="mx-auto"><GlassControlGroup label="Doors"><GlassControlToggle label="Wi-Fi" icon={I(Wifi01Icon)} defaultPressed /><GlassControlToggle label="Floodlight" tone="orange" icon={I(FlashlightIcon)} pressed={light[hall] > 50} onPressedChange={(on) => setLight((l) => ({ ...l, [hall]: on ? 90 : 30 }))} /><GlassControlToggle label="Mute" tone="red" icon={I(Moon02Icon)} pressed={mute} onPressedChange={setMute} /><GlassControlButton label="Timer" icon={I(Timer02Icon)} onClick={() => setPage('door')} /></GlassControlGroup>
        <GlassControlSlider label="Light" tone="orange" icon={I(Sun03Icon)} value={light[hall]} onValueChange={(v) => setLight((l) => ({ ...l, [hall]: v }))} onValueCommit={(v) => say('light', v)} /><GlassControlSlider label="Music" icon={I(VolumeHighIcon)} value={mute ? 0 : music} max={80} onValueChange={(v) => { setMute(false); setMusic(v) }} onValueCommit={(v) => say('music', v)} /><GlassControlToggle columns={2} label="Lights" description={light[hall] ? `${light[hall]}%` : 'Off'} tone="orange" icon={I(Sun03Icon)} pressed={light[hall] > 0} onPressedChange={(on) => setLight((l) => ({ ...l, [hall]: on ? 70 : 0 }))} /><GlassControlButton columns={2} label="Top up" description="A card" icon={I(CreditCardIcon)} onClick={() => setTop(true)} /></GlassControlCenter>}
    </main>
    <GlassDock aria-label="Places" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]"><GlassDockItem label="Door" icon={I(UserGroupIcon)} running={page === 'door'} onSelect={() => setPage('door')} /><GlassDockItem label="How full" icon={I(Calendar03Icon)} running={page === 'full'} onSelect={() => setPage('full')} /><GlassDockItem label="Room" icon={I(Sun03Icon)} running={page === 'room'} onSelect={async () => { if (falls.current++ < 1) { await wait(1200); toast.error('The lights are asleep'); throw new Error('room') } await wait(600); setPage('room') }} /><GlassDockSeparator /><GlassDockItem label="Messages" icon={I(Mail01Icon)} badge={news} onSelect={() => setNews(0)} /><GlassDockItem label="Settings" icon={I(Settings01Icon)} onSelect={() => setSet(true)} /></GlassDock>
    <GlassDialog open={top} onOpenChange={(o) => { setTop(o); if (!o) setAmount('') }}><GlassDialogContent><GlassDialogTitle>Put money on the card</GlassDialogTitle><GlassDialogDescription>{inside ? inside.name : 'Nobody is at the door'}</GlassDialogDescription><output className="text-center text-4xl font-semibold tabular-nums">${amount || '0'}</output><GlassNumberKeypad className="w-full" type="decimal" maxLength={3} value={amount} onValueChange={setAmount} labels={{ pad: 'Amount' }} /><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassButton material="tinted" className="bg-[#0088ff] text-white" disabled={!Number(amount) || !inside} onClick={async () => { await wait(800); if (money.current++ < 1) { toast.error('The reader is busy'); return } setInside((m) => m && { ...m, credit: m.credit + Number(amount) }); setTop(false); setAmount('') }}>Pay</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={set} onOpenChange={setSet}><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-5"><GlassThemeSwitcher showLabel storageKey="hall" variant="plain" />{Object.keys(keys).map((k) => <GlassField key={k}><GlassFieldLabel>{k}</GlassFieldLabel><GlassShortcutRecorder className="w-full" placeholder="None" value={keys[k]} onRecordingChange={(r) => say('rec', k, r)} onValueChange={(v) => { say('bound', k, v); setKeys((x) => ({ ...x, [k]: v })) }} refuse={(v) => { const o = Object.keys(keys).find((x) => x !== k && keys[x] === v); return o ? `Used by ${o}` : null }} /></GlassField>)}</div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
