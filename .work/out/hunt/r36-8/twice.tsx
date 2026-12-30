import { useState } from 'react'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToaster, createToaster } from '@/components/liquid-glass/glass-toast'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const log = ((globalThis as any).log = [] as string[]), say = (k: string) => (v: unknown) => void log.push(`${k}:${v}`)
const A = [{ value: 'a', label: 'Standard' }, { value: 'b', label: 'Express' }], B = [{ value: 'c', label: 'Pickup' }, { value: 'b', label: 'Next day' }]
const T = createToaster()
const One = ({ n, held }: { n: string; held: boolean }) => {
  const [v, set] = useState<any>('a'), [o, opts] = useState(A), [c, check] = useState(false), [t, tab] = useState('a'), [day, setDay] = useState<string | null>('2026-12-16')
  ;(globalThis as any)['opts' + n] = () => opts((w) => (w === A ? B : A)); (globalThis as any)['none' + n] = (x: boolean) => opts(x ? [] : A)
  return <div data-n={n} className="flex w-80 flex-col gap-3">
    <GlassSelect label={`Delivery ${n}`} options={o} {...(held ? { value: v } : { defaultValue: 'a' })} onValueChange={(x) => (say(n + 'select')(x), set(x))} />
    <GlassCombobox aria-label={`City ${n}`} options={o} onValueChange={say(n + 'combo')} />
    <Checkbox label={`News ${n}`} {...(held ? { checked: c } : {})} onChange={(x: boolean) => (say(n + 'check')(x), check(x))} />
    <Switch label={`Sound ${n}`} {...(held ? { checked: c } : {})} onChange={(x: boolean) => (say(n + 'switch')(x), check(x))} />
    <RadioGroup label={`Speed ${n}`} options={A} {...(held ? { value: v } : { defaultValue: 'a' })} onChange={(x: any) => (say(n + 'radio')(x), set(x))} />
    <RangeSlider label={`Vol ${n}`} defaultValue={40} onChange={say(n + 'vol')} />
    <GlassTabs aria-label={`Tabs ${n}`} options={A} {...(held ? { value: t } : { defaultValue: 'a' })} onValueChange={(x: any) => (say(n + 'tabs')(x), tab(x))} />
    <GlassAccordion variant="tiles" onValueChange={(x: any) => say(n + 'acc')(JSON.stringify(x))}><GlassAccordionItem value="q"><GlassAccordionTrigger>{`Open ${n}?`}</GlassAccordionTrigger><GlassAccordionContent>Nine to six.</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    <GlassInput aria-label={`Name ${n}`} onValueChange={say(n + 'input')} />
  </div>
}
export const Two = () => { const [on, set] = useState(true); (globalThis as any).put = set; return <main className="flex gap-8 p-4 text-neutral-900 dark:text-white">{on && <><One n="1" held /><One n="2" held={false} /></>}</main> }
export const Over = () => { const [gone, set] = useState(false); const [rows, setRows] = useState(['Ana', 'Mateo', 'Yuki']); (globalThis as any).rows = setRows; return <main className="flex flex-wrap items-start gap-3 p-4 text-neutral-900 dark:text-white">
  <GlassDialog onOpenChange={say('dialog')}><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
  <GlassSheet onOpenChange={say('sheet')}><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Share</GlassSheetTitle><GlassSheetClose>Done</GlassSheetClose></GlassSheetContent></GlassSheet>
  <GlassPopover onOpenChange={say('popover')}><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
  <GlassDropdownMenu onOpenChange={say('menu')}><GlassDropdownMenuTrigger>Menu</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => say('item')('done')}>Done</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
  <GlassButton onClick={() => T('Saved', { description: 'All of it' })}>Toast</GlassButton><GlassToaster toaster={T} />
  <GlassButton onClick={() => set(!gone)}>Banner</GlassButton><div className="w-full"><GlassBanner open={!gone} onOpenChange={(x) => (say('banner')(x), set(!x))} dismissible>News today</GlassBanner></div>
  <GlassStepper aria-label="S" steps={['A', 'B', 'C'].map((v) => ({ value: v, label: 'Step ' + v }))} defaultValue="A" onValueChange={say('step')} className="max-w-sm"><GlassStepperPrevious /><GlassStepperNext /></GlassStepper>
  <GlassChipGroup aria-label="People">{rows.map((r) => <GlassChip key={r} onRemove={() => (say('chip')(r), setRows((w) => w.filter((x) => x !== r)))}>{r}</GlassChip>)}</GlassChipGroup>
  <GlassItemGroup className="w-72" aria-label="Items">{rows.map((r) => <GlassItem key={r} title={'Row ' + r} onClick={() => say('row')(r)} />)}</GlassItemGroup>
  <GlassTimeline className="w-60" aria-label="T" items={rows.map((r) => ({ id: r, title: 'Event ' + r }))} />
</main> }
