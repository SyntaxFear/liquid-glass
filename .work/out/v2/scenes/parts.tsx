import { useState } from 'react'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { toast } from '@/components/liquid-glass/glass-toast'
const cities = ['Tbilisi','Batumi','Kutaisi','Mestia','Gori','Telavi','Zugdidi','Poti','Rustavi','Borjomi'].map((c) => ({ value: c.toLowerCase(), label: c }))
export function Inside({ where }: { where: string }) {
  const [v, setV] = useState<string | null>(null)
  return (
    <div className="flex flex-col gap-3" data-inside={where}>
      <GlassSelect label="City" placeholder="Choose" options={cities} value={v} onValueChange={setV} />
      <GlassCombobox aria-label="Town" options={cities} placeholder="Town" />
      <GlassDatePicker aria-label="Day" />
      <div className="flex flex-wrap gap-2">
        <GlassTooltip type="label"><GlassTooltipTrigger asChild><GlassSoftButton aria-label="tip">Tip</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>The tooltip</GlassTooltipContent></GlassTooltip>
        <GlassPopconfirm asChild title="Delete this row?" confirmLabel="Delete" cancelLabel="Keep" tone="red" onConfirm={() => {}}><GlassSoftButton>Ask</GlassSoftButton></GlassPopconfirm>
        <GlassSoftButton onClick={() => toast('Saved ' + where, { description: 'All of it' })}>Say</GlassSoftButton>
        <GlassHoverCard><GlassHoverCardTrigger href="#x">Ana</GlassHoverCardTrigger><GlassHoverCardContent><p>Ana Beridze, guide</p></GlassHoverCardContent></GlassHoverCard>
        <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuContent></GlassMenu>
        <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Popped</GlassPopoverTitle><GlassPopoverDescription>Some words</GlassPopoverDescription></GlassPopoverContent></GlassPopover>
        <GlassDialog><GlassDialogTrigger size="sm">Second</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Second dialog</GlassDialogTitle><GlassDialogDescription>Over the first.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      </div>
    </div>
  )
}
export function Page({ children, tall = true }: { children: React.ReactNode; tall?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <header data-fixed="right" className="fixed top-3 right-3 z-10 rounded-full bg-orange-500 px-3 py-1">Fixed right</header>
      <div data-fixed="full" className="fixed inset-x-0 bottom-0 h-3 bg-emerald-500" />
      <div className="grid grid-cols-4 gap-3" data-flow>{['#0a84ff','#ff9f0a','#30d158','#ff375f'].map((c) => <span key={c} className="h-24 rounded-2xl" style={{ background: c }} />)}</div>
      <div className="my-6 flex flex-wrap gap-3">{children}</div>
      {Array.from({ length: tall ? 30 : 2 }, (_, i) => <p key={i} className="my-3">Line {i}: The path goes up by the river and on to the towers, and from there one sees the whole of the valley.</p>)}
    </div>
  )
}
export const long = 'The path goes up by the river and on to the towers of the village, and from there one sees the whole of the valley. '
