import { useState, type ReactNode } from 'react'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const at = () => new URLSearchParams(location.search).get('at') ?? ''
const O = ['Ankara', 'Porto', 'Tbilisi'].map((x) => ({ value: x.toLowerCase(), label: x }))
const F: Record<string, () => ReactNode> = {
  select: () => <GlassSelect label="City" name="f" required options={O} />,
  combobox: () => <GlassCombobox aria-label="City" name="f" required options={O} />,
  multi: () => <GlassMultiSelect aria-label="City" name="f" required options={O} />,
  listbox: () => <GlassListbox aria-label="City" name="f" required options={O} />,
  phone: () => <GlassPhoneInput aria-label="Phone" name="f" required />,
  tags: () => <GlassTagsInput aria-label="Tags" name="f" required />,
}
export function Forms() {
  const [k, how] = at().split('.')
  const form = <form onSubmit={(e) => { e.preventDefault(); (window as any).sent = 1 }}><div style={{ height: how === 'sheet' ? 300 : 900 }}>top</div><div data-f="">{F[k]()}</div><div style={{ height: how === 'sheet' ? 900 : 1600 }} /><button data-send="" type="submit">Send</button></form>
  return <><i />{how === 'main' ? <main style={{ height: '100vh', overflow: 'auto' }}>{form}</main> : how === 'sheet' ? <GlassSheet defaultOpen side="right"><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{form}</GlassSheetBody></GlassSheetContent></GlassSheet> : form}</>
}
const log = (n: string) => (v: unknown) => { ((window as any).log ??= []).push(`${n}=${v}`) }
export function Mount() {
  const [open, set] = useState(false), [form, touch] = useState(0)
  return <div className="p-6"><button onClick={() => set(true)}>go</button><output data-touch="">{form}</output>{open && <form onChange={() => touch((n) => n + 1)} className="flex flex-col gap-3">
    <GlassDatePicker aria-label="a" value="2026-12-24T14:30:00" withTime onValueChange={log('dp-sec')} />
    <GlassDatePicker aria-label="b" defaultValue="2026-12-24T14:30:00" withTime onValueChange={log('dp-sec-def')} />
    <GlassDatePicker aria-label="c" defaultValue="2026-12-24" withTime onValueChange={log('dp-day-time')} />
    <GlassDatePicker aria-label="d" defaultValue="2026-12-24T14:30" onValueChange={log('dp-time-day')} />
    <GlassDatePicker aria-label="e" defaultValue="2026-12-24" onValueChange={log('dp')} />
    <GlassTimePicker aria-label="f" value="14:30:00" onValueChange={log('tp-sec')} />
    <GlassTimePicker aria-label="g" defaultValue="14:30:00" onValueChange={log('tp-sec-def')} />
    <GlassTimePicker aria-label="h" defaultValue="14:30" withSeconds onValueChange={log('tp-min')} />
    <GlassTimePicker aria-label="i" defaultValue="14:30" onValueChange={log('tp')} />
    <GlassDateReel aria-label="j" mode="time" defaultValue="14:30:00" onValueChange={log('dr-sec')} />
    <GlassDateReel aria-label="k" mode="datetime" value="2026-12-24T14:30:00" onValueChange={log('dr-dt')} />
    <GlassDateReel aria-label="l" mode="date" defaultValue="2026-12-24" onValueChange={log('dr')} />
  </form>}</div>
}
export function Cal() { return <GlassCalendar aria-label="c" defaultValue="2026-12-24" /> }
const D = [['Mon', 3], ['Tue', 5], ['Wed', 4], ['Thu', 7]].map(([day, n]) => ({ day, n }))
export function Linked() {
  const [a, set] = useState<string | undefined>()
  return <div className="w-96 p-4"><button onClick={() => set('Tue')}>tue</button><button onClick={() => set(undefined)}>off</button><GlassChart label="Visits" data={D as any} x="day" series={[{ key: 'n', label: 'N' }] as any} active={a} /></div>
}
export function Acc() {
  const tiles = { variant: 'tiles' } as const
  return <div className="flex flex-col gap-6 p-4"><style>{'[data-w] *{transition:none!important}'}</style>{[280, 360, 520].map((w) => <div key={w} data-w={w} style={{ width: w }}><GlassAccordion {...tiles} defaultValue={['a']}>
    <GlassAccordionItem value="a"><GlassAccordionTrigger><span data-t="">Billing</span><span data-t="" className="text-sm font-normal opacity-60">Your plan, your cards and every invoice of the last three years</span></GlassAccordionTrigger><GlassAccordionContent className="px-4">Answer</GlassAccordionContent></GlassAccordionItem>
    <GlassAccordionItem value="b"><GlassAccordionTrigger><span data-t="" className="flex-1">Order 10482 with a long name and more</span><span data-t="">Delivered</span></GlassAccordionTrigger><GlassAccordionContent>Answer</GlassAccordionContent></GlassAccordionItem>
    <GlassAccordionItem value="c"><GlassAccordionTrigger><span data-t="">Notifications</span><span data-t="" className="text-sm font-normal opacity-60">Email, phone, summary each week</span></GlassAccordionTrigger><GlassAccordionContent>Answer</GlassAccordionContent></GlassAccordionItem>
  </GlassAccordion></div>)}</div>
}
