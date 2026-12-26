// @ts-nocheck
import { useState } from 'react'
import { wait, log, page, pic } from './shared'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
const nightsOf = ([a, b]) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)
export function Book() {
  const [stay, setStay] = useState(null), [adults, setAdults] = useState(2), [kids, setKids] = useState(0), [room, setRoom] = useState('garden'), [time, setTime] = useState('15:00'), [done, setDone] = useState(null)
  const price = { garden: 90, sea: 140, attic: 70 }[room], n = stay ? nightsOf(stay) : 0
  return <div className={page + ' pb-40'}>
    <div className="relative h-80"><img src={pic(190)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <GlassCard className="absolute inset-x-0 bottom-6 mx-auto flex w-fit items-end gap-4 p-5">
        <GlassField name="stay"><GlassFieldLabel>Your stay</GlassFieldLabel><GlassDateRangePicker value={stay} onValueChange={(v) => { log('stay', v); setStay(v) }} nights minDays={2} min="2026-12-25" unavailable={['2027-01-01']} /></GlassField>
        <GlassPopover><GlassPopoverTrigger>{adults + kids} guests</GlassPopoverTrigger><GlassPopoverContent over="edge" className="w-72"><GlassPopoverTitle>Guests</GlassPopoverTitle>
          <div className="flex flex-col gap-3 p-2">{[['Adults', adults, setAdults, 1], ['Children', kids, setKids, 0]].map(([t, v, set, min]) => <div key={t} className="flex items-center justify-between"><span>{t}</span><GlassNumberInput size="sm" aria-label={t} min={min} max={6} value={v} onValueChange={set} /></div>)}</div></GlassPopoverContent></GlassPopover>
        <GlassButton onClick={() => log('search')}>Search</GlassButton>
      </GlassCard></div>
    <main className="mx-auto grid max-w-5xl grid-cols-[1fr_20rem] gap-10 px-6 py-10">
      <GlassForm id="book" onSubmit={async (v) => { log('book', v); await wait(500); setDone(v) }}>
        <GlassField name="room"><GlassFieldLabel>Room</GlassFieldLabel><GlassChoiceCardGroup value={room} onValueChange={setRoom}>
          {[['garden', 'Garden room', 90, 120], ['sea', 'Room with a view of the sea', 140, 200], ['attic', 'Attic', 70, 30]].map(([v, t, p, h]) => <GlassChoiceCard key={v} value={v} title={t} trailing={`$${p}`} description="A double bed, breakfast with it" media={<img src={pic(h)} alt="" className="h-28 w-full object-cover" />} />)}</GlassChoiceCardGroup></GlassField>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it for?</GlassFieldError></GlassField>
        <GlassField name="arrive"><GlassFieldLabel>You arrive at</GlassFieldLabel><GlassTimePicker value={time} onValueChange={setTime} min="14:00" max="22:00" step={30} /><GlassFieldHint>The desk is open until ten.</GlassFieldHint></GlassField>
        <GlassField name="note"><GlassFieldLabel optional="Optional">Anything we should know</GlassFieldLabel><GlassTextarea rows={2} className="w-full" /></GlassField>
        <div className="flex items-center"><GlassFormMessage /><GlassFormSubmit disabled={!stay} className="ms-auto">Reserve</GlassFormSubmit></div>
      </GlassForm>
      <aside className="flex flex-col gap-5"><GlassDescriptionList><GlassDescriptionItem label="Nights">{n || null}</GlassDescriptionItem><GlassDescriptionItem label="Guests">{adults + kids}</GlassDescriptionItem><GlassDescriptionItem label="Total">${n * price}</GlassDescriptionItem></GlassDescriptionList>
        <GlassTooltip content="Free until two days before"><GlassButton size="sm" className="self-start">Can I cancel?</GlassButton></GlassTooltip></aside>
    </main>
    <GlassDialog open={!!done} onOpenChange={(o) => !o && setDone(null)}><GlassDialogContent><GlassDialogTitle>Pay ${n * price}?</GlassDialogTitle><GlassDialogDescription>{n} nights for {adults + kids} guests.</GlassDialogDescription><GlassSlideToConfirm onConfirm={async () => { await wait(400); log('paid') }}>Slide to pay</GlassSlideToConfirm><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
