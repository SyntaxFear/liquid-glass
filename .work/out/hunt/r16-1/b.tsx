import { useState } from 'react'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, GlassToast, GlassToastAction, GlassToastTitle, toast } from '@/components/liquid-glass/glass-toast'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const at = new URLSearchParams(location.search).get('at') ?? ''
const EC: any = GlassEventCalendar, D: any = GlassDateReel
export function Cal() {
  const [ev, s] = useState<any[]>([{ value: 'a', label: 'Kick-off', start: '2026-10-14T10:00', end: '2026-10-14T11:30' }, { value: 'b', label: 'Locked', start: '2026-10-15T10:00', end: '2026-10-15T11:30', locked: true }, { value: 'c', label: 'All day', start: '2026-10-14', end: '2026-10-15' }])
  ;(window as any).ev = ev
  return <EC events={ev} onEventsChange={s} onCreate={(x: any) => ({ value: 'n' + ev.length, label: 'New event', ...x })} now="2026-10-14T10:24" weekStartsOn={1} hourCycle={24} defaultView={at || 'week'} />
}
export function Reel() {
  const [m, sm] = useState<any>('datetime'), [v, sv] = useState<any>('2027-03-04T09:30'), [loc, sl] = useState<any>('en-US')
  return <form id="f" className="p-4 flex flex-col gap-3">{['date', 'datetime', 'time'].map((x) => <button type="button" key={x} id={x} onClick={() => sm(x)}>{x}</button>)}<button type="button" id="both" onClick={() => { sm('date'); sl('de-DE') }}>both</button><button type="reset">reset</button>
    <D name="def" intro={false} defaultValue="2027-03-04T09:30" mode={m} locale={loc} /><D name="con" intro={false} value={v} onValueChange={sv} mode={m} locale={loc} /><D name="nul" intro={false} defaultValue={null} mode={m} locale={loc} />
    <GlassField name="fld"><GlassFieldLabel>When</GlassFieldLabel><D intro={false} mode={m} min="2027-01-01" max="2027-12-31" locale={loc} /></GlassField></form>
}
const O = (w: string[]) => w.map((x) => ({ value: x, label: x })), P3 = ['Day', 'Week', 'Month'], P4 = ['Overview', 'Activity', 'Settings', 'Members']
const T = ({ o = P3, ...r }: any) => { const [v, s] = useState<any>(o[0]); return <GlassTabs aria-label="t" options={O(o)} value={v} onValueChange={s} {...r} /> }
export function Tabs() {
  const long = 'A longer description of what is in this section, which wraps when there is not enough room for it in one line.'
  return <div dir={at === 'rtl' ? 'rtl' : 'ltr'} className="flex flex-col gap-5 bg-stage p-4 text-neutral-900 dark:text-white">
    <div className="flex items-center justify-between gap-4"><div><b>Traffic</b><p className="text-sm">{long}</p></div><T /></div>
    <div className="flex items-center justify-between gap-4"><div className="flex-1"><b>Traffic</b><p className="text-sm">{long}</p></div><T size="sm" /></div>
    <div className="grid grid-cols-[1fr_auto] items-center gap-4"><p className="text-sm">{long}</p><T /></div>
    <div className="grid grid-cols-[auto_1fr] items-center gap-4"><T o={['A', 'B']} /><p className="text-sm">{long}</p></div>
    <GlassCard className="flex flex-col gap-3 p-4"><div className="flex items-center gap-2"><h3 className="text-lg font-semibold">Revenue</h3><T className="ms-auto" size="sm" /></div>text</GlassCard>
    <GlassPanel className="p-3"><div className="overflow-x-auto"><T o={P4} size="lg" /></div></GlassPanel>
    <div className="overflow-x-auto"><T o={P4} size="lg" className="max-w-none" /></div>
    <div className="flex justify-center"><T o={P4} className="tracking-wide uppercase" /></div>
    <div className="flex flex-col items-center"><T o={P4} className="w-full max-w-sm" /></div>
    <div className="flex gap-2"><T className="flex-1" /><GlassButton size="md">New</GlassButton></div>
    <span>inline <T size="sm" /> words</span>
    <div className="w-fit rounded-xl border p-3"><T o={P4} /><p className="text-sm">{'x'}</p></div>
    <div className="relative h-12"><div className="absolute left-1/2 -translate-x-1/2"><T o={P4} /></div></div>
    <T orientation="vertical" className="w-40" />
  </div>
}
const C = GlassDialogClose
const foots: any = { two: <><C>Cancel</C><C variant="solid">Save</C></>, three: <><C>Cancel</C><C>Discard</C><C variant="solid">Save</C></>, four: <><C>Back</C><C>Skip</C><C>Later</C><C variant="solid">Next</C></>, uneven: <><C>No</C><C variant="solid">Yes, delete all of it for good</C></>, one: <C>OK</C>, pop: <><C>Cancel</C><GlassButton variant={undefined as any}>Go</GlassButton><a href="#x">Learn more</a></> }
export function Foot() { const [k, w] = at.split('.'); return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Hello</GlassDialogTitle><GlassDialogFooter data-foot="" stack={w ? undefined : false}>{foots[k]}</GlassDialogFooter></GlassDialogContent></GlassDialog> }
export function Own() { return <div dir={at === 'rtl' ? 'rtl' : 'ltr'}><button id="t" onClick={() => { toast('Archived now', { action: { label: 'Undo', onAction() {} } }) }}>go</button><GlassToaster gather={false}>{() => <GlassToast><GlassToastTitle className="flex-1" /><GlassToastAction /></GlassToast>}</GlassToaster></div> }
export function Kids() { return <div className="p-4"><GlassAccordion variant="tiles" defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>One</GlassAccordionTrigger><GlassAccordionContent className={at || undefined}><p data-w>Words</p><button className="w-full border" data-f>full</button></GlassAccordionContent></GlassAccordionItem></GlassAccordion></div> }
