import { useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
const Pic = () => <div className="h-[420px] w-full rounded-3xl bg-[#a9d6e5]" />
export const Card = () => {
  const [size, setSize] = useState('m'), [log, setLog] = useState<string[]>([]), say = (s: string) => setLog((l) => [...l, s])
  return <><button id="before">before</button><GlassHotspots aria-label="Room" className="max-w-2xl"><Pic />
    <GlassHotspot x={50} y={15} label="Lamp" onOpenChange={(o) => say(`lamp ${o}`)} cardClassName="w-80">
      <GlassPopoverTitle>Lamp</GlassPopoverTitle>
      <GlassSelect aria-label="Size" options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }]} value={size} onValueChange={(v: any) => { setSize(v); say(`size ${v}`) }} />
      <GlassDialog><GlassDialogTrigger>Book</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Book the lamp</GlassDialogTitle><GlassInput aria-label="Your name" /><GlassDialogClose>Not now</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>More about</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>All about it</GlassSheetTitle><GlassSheetClose>Back</GlassSheetClose></GlassSheetContent></GlassSheet>
      <GlassMenu><GlassMenuTrigger>Share</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('copied')}>Copy link</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassDatePicker aria-label="Day" onValueChange={() => say('day')} />
    </GlassHotspot>
    <GlassHotspot x={15} y={40} label="Chair" onOpenChange={(o) => say(`chair ${o}`)}>
      <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 200)); say('sent') }}><GlassField name="q"><GlassFieldLabel>Ask</GlassFieldLabel><GlassInput required /><GlassFieldError match="valueMissing">Write something.</GlassFieldError></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>
    </GlassHotspot>
  </GlassHotspots><output>{log.join(' ; ')}</output><input id="after" /></>
}
