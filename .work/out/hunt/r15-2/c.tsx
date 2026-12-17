import { useState } from 'react'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
export function Caro() {
  const [w, set] = useState(900), [page, setPage] = useState(3)
  ;(window as any).page = page
  return <div className="p-4"><button onClick={() => set((n) => (n === 900 ? 620 : 900))}>fold</button><div style={{ width: w, transition: 'width 300ms' }}><GlassCarousel aria-label="c" page={page} onPageChange={(p: number) => { ((window as any).log ??= []).push(p); setPage(p) }}><GlassCarouselSlides>{[0, 1, 2, 3, 4, 5].map((i) => <GlassCarouselItem key={i}><div className="h-60 bg-blue-300" data-s={i}>{i}</div></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel></div></div>
}
export function Rows() {
  const A = (p: any) => <GlassActionButton onAction={async () => { (window as any).ran = ((window as any).ran ?? 0) + 1 }} {...p}>Save</GlassActionButton>
  return <div className="flex w-[420px] flex-col gap-6 p-4">
    <div data-r="space-x" className="flex space-x-3"><GlassButton>Back</GlassButton><A /></div>
    <div data-r="space-y" className="space-y-3"><p>words</p><A /><p>after</p></div>
    <div data-r="between" className="flex items-center justify-between"><span>Total</span><A /></div>
    <div data-r="grid2" className="grid grid-cols-2 gap-3"><GlassButton>Back</GlassButton><A /></div>
    <div data-r="gridfull" className="grid grid-cols-2 gap-3 *:w-full"><GlassButton>Back</GlassButton><A /></div>
    <div data-r="divide" className="flex divide-x-2 divide-black *:px-3"><span>a</span><A /></div>
    <GlassPopover><GlassPopoverTrigger>Open pop</GlassPopoverTrigger><GlassPopoverContent><p>Text</p><A /></GlassPopoverContent></GlassPopover>
    <GlassDialog><GlassDialogTrigger asChild><GlassActionButton onAction={async () => { (window as any).ran = 9 }}>Ask</GlassActionButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle></GlassDialogContent></GlassDialog>
    <div data-r="labels" className="flex items-center gap-3"><Checkbox label="Send me the weekly summary" description="On Mondays" checked onChange={() => {}} /><GlassInput aria-label="n" /></div>
    <div data-r="switch" className="flex items-center justify-between gap-3"><span className="text-sm">A long line of words that explains what this thing is good for and when to use it</span><Switch label="Notifications" checked onChange={() => {}} /></div>
    <div data-r="soft" className="flex gap-3"><GlassSoftButton className="bg-red-500 hover:bg-green-500">Soft</GlassSoftButton><GlassSoftButton data-on="" className="data-on:bg-blue-500">On</GlassSoftButton><GlassSoftButton className="bg-red-500!">Own</GlassSoftButton></div>
    <GlassField orientation="horizontal"><GlassFieldLabel>Department of works</GlassFieldLabel><GlassInput /><GlassFieldHint>Which one pays for it</GlassFieldHint></GlassField>
  </div>
}
