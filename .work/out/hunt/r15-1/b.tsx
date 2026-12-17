import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
const q = new URLSearchParams(location.search), at = q.get('at') ?? ''
const icon = <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg>
const AR = ['الإشعارات والتنبيهات', 'التكاملات والخدمات', 'الاشتراكات والفواتير'], EN = ['Notifications', 'Integrations and more', 'Subscriptions']
export function Bars() {
  const rtl = at === 'rtl', W = rtl ? AR : EN, [v, s] = useState<any>(W[0]), [pg, sp] = useState(3), B: any = GlassTabBar, G: any = GlassPagination
  return <div dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'en'} className="flex flex-col items-start gap-6 bg-stage p-6"><div className="w-[270px]"><GlassTabs aria-label="a" options={W.map((x) => ({ value: x, label: x }))} value={v} onValueChange={s} /></div>
    <div className="w-[270px]"><B aria-label="t" items={W.map((x) => ({ value: x, label: x, icon }))} options={W.map((x) => ({ value: x, label: x, icon }))} value={v} onValueChange={s} /></div><G pages={9} page={pg} onPageChange={sp} /></div>
}
const LONG = 'Your changes to the quarterly report were saved and everybody in the team was told about them'
const cases: Record<string, () => void> = {
  plain: () => toast('Event created'), type: () => toast.success('Changes saved', { description: 'Friday at 10:00' }),
  action: () => toast('Message archived', { action: { label: 'Undo', onAction() {} } }),
  both: () => toast('Message archived', { action: { label: 'Undo', onAction() {} }, cancel: { label: 'Dismiss', onCancel() {} } } as any),
  cancel: () => toast.warning('Message archived', { cancel: { label: 'Dismiss', onCancel() {} } } as any),
  bothlong: () => toast.error(LONG, { description: LONG, action: { label: 'Open the report', onAction() {} }, cancel: { label: 'Remind me later today', onCancel() {} } } as any),
  href: () => toast.info('New version', { action: { label: 'Read', href: '#x' } } as any),
  tall: () => toast('Terms', { description: Array(60).fill(LONG).join(' '), action: { label: 'Agree', onAction() {} }, cancel: { label: 'No', onCancel() {} } } as any),
  promise: () => void toast.promise(new Promise((r) => setTimeout(r, 900)), { loading: 'Saving…', success: () => ({ title: 'Saved', description: LONG, action: { label: 'Open', onAction() {} }, cancel: { label: 'Later', onCancel() {} } }) as any, error: 'No' }),
  promerr: () => void toast.promise(new Promise((_, r) => setTimeout(() => r(new Error('x')), 900)), { loading: 'Saving…', success: 'ok', error: 'Could not save the quarterly report' }).catch?.(() => {}),
  pile: () => { cases.both(); cases.bothlong(); cases.type() },
}
export function Toasts() { return <div dir={q.get('lang') === 'ar' ? 'rtl' : 'ltr'}><button id="t" onClick={() => cases[at]()}>go</button><GlassToaster gather={false} /></div> }
const F: any = {
  mix: (C: any) => <><C>Cancel</C><GlassButton size="sm">Small and very long words that need two lines here</GlassButton></>,
  lg: (C: any) => <><C>Cancel</C><GlassButton size="lg">Continue</GlassButton></>,
  own: (C: any) => <><C className="h-14 px-8">Cancel</C><C variant="solid" className="h-9">Save</C></>,
  size: (C: any) => <><C className="size-12">x</C><C variant="solid" className="w-40">Save</C></>,
  link: (C: any) => <><C>Cancel</C><a href="#x" className="text-center">Learn more</a></>,
  asc: (C: any) => <><C>Cancel</C><GlassButton asChild><a href="#x">Open the long page of the project now</a></GlassButton></>,
  text: (C: any) => <><p className="text-sm">By going on you agree to the terms.</p><C>OK</C></>,
  div: (C: any) => <><div className="flex gap-2"><GlassButton>One</GlassButton><GlassButton>Two</GlassButton></div><C>OK</C></>,
  group: (C: any) => <><C>Cancel</C><GlassButtonGroup><GlassButtonGroupItem>A</GlassButtonGroupItem><GlassButtonGroupItem>B</GlassButtonGroupItem></GlassButtonGroup></>,
  tip: (C: any) => <><C>Cancel</C><GlassTooltip><GlassTooltipTrigger>Save it all</GlassTooltipTrigger><GlassTooltipContent>Hint</GlassTooltipContent></GlassTooltip></>,
  check: (C: any) => <><Checkbox label="Never ask again" /><C>OK</C></>,
  three: (C: any) => <><C>Cancel</C><C>Discard the changes I have made in this very long document today</C><C variant="solid">Save</C></>,
  justify: (C: any) => <><C>Cancel</C><C variant="solid">Save</C></>,
}
export function Foot() { const [k, w] = at.split('.'), one = k; const cls = one === 'justify' ? 'justify-end *:grow-0 *:basis-auto' : ''
  return w === 's' ? <div><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Hello</GlassSheetTitle><GlassSheetFooter data-foot="" className={cls}>{F[one](GlassSheetClose)}</GlassSheetFooter></GlassSheetContent></GlassSheet></div>
    : <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Hello</GlassDialogTitle><GlassDialogFooter data-foot="" className={cls}>{F[one](GlassDialogClose)}</GlassDialogFooter></GlassDialogContent></GlassDialog> }
