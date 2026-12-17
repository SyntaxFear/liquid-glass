import { useState } from 'react'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuItem, GlassSidebarMenuButton, GlassSidebarProvider } from '@/components/liquid-glass/glass-sidebar'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'

const D: any = GlassDateReel
export function Reel() {
  const [all, set] = useState(false), [v, sv] = useState<any>('2027-03-04T09:30'), [log, sl] = useState<any[]>([])
  return <div className="flex flex-col gap-4 p-4">
    <button id="t" onClick={() => set(!all)}>all day {String(all)}</button>
    <form id="f"><D name="un" intro={false} mode={all ? 'date' : 'datetime'} onValueChange={(x: any) => sl((l) => [...l, x])} />
    <D name="def" intro={false} defaultValue="2027-03-04T09:30" mode={all ? 'date' : 'datetime'} />
    <D name="con" intro={false} value={v} onValueChange={sv} mode={all ? 'date' : 'datetime'} />
    <D name="tim" intro={false} defaultValue={all ? '09:30' : '2027-03-04T09:30'} mode={all ? 'time' : 'datetime'} /></form>
    <pre id="log">{JSON.stringify(log)}</pre>
  </div>
}
export function Reels2() {
  const [v, sv] = useState<any>(null)
  return <form id="f" className="p-4 flex flex-col gap-2">
    <D name="null" intro={false} value={v} onValueChange={sv} min="2030-05-10" max="2030-06-20" />
    <D name="dn" intro={false} mode="date" defaultValue={null} min="2030-05-10" max="2030-06-20" />
    <D name="tmin" intro={false} mode="time" min="09:00" max="17:00" minuteStep={15} />
    <D name="tnight" intro={false} mode="time" min="22:00" max="06:00" />
    <D name="future" intro={false} min="2030-05-10T08:30" minuteStep={15} />
    <D name="past" intro={false} mode="date" max="2008-12-26" />
    <D name="zone" intro={false} min="2030-05-10T08:30:00Z" />
    <button type="reset">reset</button>
  </form>
}
const P: any = GlassDatePicker, T: any = GlassTimePicker
export function Pick() {
  const [on, set] = useState(false), [v, sv] = useState<any>('2027-03-04')
  return <form id="f" className="p-4 flex w-96 flex-col gap-4"><button type="button" id="t" onClick={() => set(!on)}>toggle</button>
    <GlassField name="a" ><GlassFieldLabel>Day A</GlassFieldLabel><P withTime={on} defaultValue="2027-03-04" required /><GlassFieldHint>Help</GlassFieldHint><GlassFieldError /></GlassField>
    <GlassField name="b"><GlassFieldLabel>Day B</GlassFieldLabel><P withTime={on} value={v} onValueChange={sv} /></GlassField>
    <GlassField name="e"><GlassFieldLabel>Empty</GlassFieldLabel><P withTime={on} required /><GlassFieldError /></GlassField>
    <GlassField name="c"><GlassFieldLabel>Time C</GlassFieldLabel><T withSeconds={on} defaultValue="09:30" /></GlassField>
    <button type="reset">reset</button><button>send</button></form>
}
const icon = <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>
export function Lens() {
  const o: any = ['Notifications', 'Integrations', 'Subscriptions'].map((x, i) => ({ value: x, label: <>{x} {i + 3}</> }))
  const q: any = ['Notifications', 'Integrations', 'Subscriptions'].map((x, i) => ({ value: x, icon, label: <>{x} <span className="rounded-full bg-red-500 px-1.5 text-white">{i + 3}</span></> }))
  const [v, s] = useState<any>('Notifications')
  const rtl = new URLSearchParams(location.search).get('at') === 'rtl'
  return <div dir={rtl ? 'rtl' : 'ltr'} className="flex flex-col items-start gap-6 bg-stage p-6"><div className="w-[270px]"><GlassTabs aria-label="a" options={o} value={v} onValueChange={s} /></div><div className="w-[270px]"><GlassTabs aria-label="b" options={q} value={v} onValueChange={s} /></div><div className="w-[270px]"><GlassTabs aria-label="c" surface="liquid" options={o} value={v} onValueChange={s} /></div></div>
}
export function Words() {
  const [n, s] = useState(3), names = ['Ana', 'Ben'], G: any = GlassStat
  return <div className="flex flex-col items-start gap-3 p-4"><button id="t" onClick={() => s(n + 1)}>more</button>
    <GlassNavbar><GlassNavbarBrand>{icon} Acme {n}</GlassNavbarBrand></GlassNavbar>
    {[<>{n} guests</>, [n, ' guests'].map((x) => x), names.map((x) => <b key={x}>{x}</b>)].map((c, i) => <GlassPopover key={i}><GlassPopoverTrigger data-w={i}>{c as any}</GlassPopoverTrigger><GlassPopoverContent>Hi</GlassPopoverContent></GlassPopover>)}
    <GlassPopover><GlassPopoverTrigger data-w="x">{icon}{n} {n === 1 ? 'guest' : 'guests'}{names.length > 1 && <em>new</em>}</GlassPopoverTrigger><GlassPopoverContent>Hi</GlassPopoverContent></GlassPopover>
    <GlassSidebarProvider><GlassSidebar><GlassSidebarContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton>{icon}{n} new items</GlassSidebarMenuButton></GlassSidebarMenuItem><GlassSidebarMenuItem><GlassSidebarMenuButton>{icon}{names.map((x) => <b key={x}>{x}</b>)}</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarContent></GlassSidebar></GlassSidebarProvider>
    <div id="nums">{[{}, { style: 'percent' }, { style: 'currency', currency: 'EUR', currencySign: 'accounting' }, { signDisplay: 'always' }, { signDisplay: 'exceptZero' }, { signDisplay: undefined }, { notation: 'compact' }, { style: 'unit', unit: 'liter' }].map((f: any, i) => <p key={i}>{JSON.stringify(f)} | {[-0.0001, -5, 5, 0].map((x) => <i key={x} className="mx-2"><GlassCounter value={x} format={f} /> <GlassNumberTicker value={x} format={f} /></i>)}</p>)}
    <dl><G label="a" value={-0.0001} format={{ maximumFractionDigits: 1 }} change={-0.00001} /></dl></div>
  </div>
}
