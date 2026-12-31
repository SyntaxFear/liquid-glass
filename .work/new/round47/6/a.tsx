import { useState } from 'react'
import { createToggleController } from '@ui-sdk/core/toggle'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
const w = window as any; w.log = []
const log = (...x: unknown[]) => void w.log.push(x)
// A quiz on a phone: three questions, one a slide; a vote goes on to the next.
const Q = [['Tea or coffee?', ['Tea', 'Coffee', 'Neither']], ['Which day?', ['Friday', 'Saturday']], ['How far?', ['Near', 'Far', 'Very far away']]] as const
export function Quiz() {
  const [page, setPage] = useState(1), [mine, set] = useState<Record<number, string>>({})
  return <GlassCarousel aria-label="Quiz" page={page} onPageChange={(n) => { log('page', n); setPage(n) }} slideSize="min(80cqw, 320px)" height="22rem"><GlassCarouselSlides>{Q.map(([q, a], i) => <GlassCarouselItem key={q}><GlassPoll question={q} name={'q' + i} className="w-full" options={a.map((l, k) => ({ value: l, label: l, votes: 4 + k * 7 }))} value={mine[i] ?? null} onValueChange={(v) => { log('vote', i, v); set({ ...mine, [i]: v }) }} /></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
}
// Making a poll: the answers are tags, the question is text one edits, beside them what the others will see.
export function Maker() {
  const [tags, st] = useState(['Red', 'Blue']), [q, sq] = useState('Which colour?'), [many, sm] = useState(false)
  return <form className="flex max-w-sm flex-col gap-4" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries([...new Set(new FormData(e.currentTarget).keys())].map((k) => [k, new FormData(e.currentTarget as any).getAll(k)]))) }}>
    <GlassEditableText value={q} onValueChange={sq} aria-label="Question" /><GlassField name="answers"><GlassFieldLabel>Answers</GlassFieldLabel><GlassTagsInput value={tags} onValueChange={(t: string[]) => { log('tags', t); st(t) }} className="w-full" /></GlassField>
    <GlassButton onClick={() => sm(!many)}>Several</GlassButton><GlassPoll<any> key={String(many)} multiple={many} name="vote" question={q} options={tags.map((t) => ({ value: t, label: t, votes: 0 }))} onValueChange={(v: any) => log('vote', v)} /><GlassButton type="submit">Send</GlassButton></form>
}
// A call: a day, an hour and the zone they are in, in a popover; the distances are those of that day.
export function Call() {
  const [day, sd] = useState<string | null>('2026-01-15'), [zone, sz] = useState<string | null>('Europe/Berlin'), [time, stm] = useState<string | null>('09:00')
  return <div className="p-6"><GlassPopover onOpenChange={(o: boolean) => log('popover', o)}><GlassPopoverTrigger>New call</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>New call</GlassPopoverTitle>
    <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassField name="day"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker value={day} onValueChange={(d: any) => { log('day', d); sd(d) }} className="w-full" /></GlassField>
      <GlassField name="time"><GlassFieldLabel>Time</GlassFieldLabel><GlassTimePicker value={time} onValueChange={(t: any) => stm(t)} className="w-full" /></GlassField>
      <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker date={day ?? undefined} value={zone} onValueChange={(z) => { log('zone', z); sz(z) }} required className="w-full" /><GlassFieldHint>Theirs</GlassFieldHint><GlassFieldError /></GlassField><GlassButton type="submit">Invite</GlassButton></form></GlassPopoverContent></GlassPopover><p id="is">{day} {zone}</p></div>
}
export function CallSheet() {
  const [day, sd] = useState<string | null>('2026-01-15'), [zone, sz] = useState<string | null>(null)
  return <GlassSheet onOpenChange={(o: boolean) => log('sheet', o)}><GlassSheetTrigger>New call</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New call</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-4"><GlassField name="day"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker value={day} onValueChange={(d: any) => { log('day', d); sd(d) }} className="w-full" /></GlassField><GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker date={day ?? undefined} value={zone} onValueChange={(z) => { log('zone', z); sz(z) }} className="w-full" /></GlassField></div></GlassSheetBody></GlassSheetContent></GlassSheet>
}
// Photos: held or pressed with the right button there is a menu; the heart has a tip, and the menu likes as well. A double press on the photo likes it.
const ONE = [1, 2, 3].map((id) => ({ id, likes: 11 + id, heart: createToggleController() }))
export function Photos() {
  const [liked, sl] = useState<number[]>([2]), put = (id: number, on: boolean) => { log('like', id, on); sl((a) => (on ? [...a, id] : a.filter((x) => x !== id))) }
  return <div className="flex max-w-md flex-col gap-5 p-4">{ONE.map(({ id, likes, heart }) => <GlassContextMenu key={id}><GlassContextMenuTrigger asChild><article className="relative h-56 rounded-[28px] bg-sky-300 dark:bg-sky-900" onDoubleClick={() => heart.setPressed?.(true)}><p className="p-4">Photo {id}</p>
    <GlassTooltip><GlassTooltipTrigger asChild><GlassLikeButton controller={heart} label={`Like photo ${id}`} count={likes + (liked.includes(id) ? 1 : 0)} pressed={liked.includes(id)} onPressedChange={(on) => put(id, on)} className="absolute! end-3 bottom-3" /></GlassTooltipTrigger><GlassTooltipContent>{liked.includes(id) ? 'You like it' : 'Like'}</GlassTooltipContent></GlassTooltip></article></GlassContextMenuTrigger>
    <GlassContextMenuContent><GlassMenuCheckboxItem value="like" checked={liked.includes(id)} onCheckedChange={(on) => put(id, on)}>Like</GlassMenuCheckboxItem><GlassMenuItem onSelect={() => log('share', id)}>Share</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}</div>
}
export const CallOver = () => <><Call /><p className="max-w-md p-4 text-2xl font-bold">{'Loud words of the page stand here. '.repeat(12)}</p></>
