import { useEffect, useRef, useState } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const w = window as any
const at = () => new URLSearchParams(location.search).get('at')
const S = ({ n, children, c = '', width = 280 }: any) => <section data-s={n} style={{ width }} className={c}>{children}</section>
const WORDS = ['Benachrichtigungen', 'Datenschutzeinstellungen', 'Geschwindigkeitsbegrenzung', 'შეტყობინებებისთვის', 'mina.vandenberg@kindergarten.example']
export function Long() { return <div className="flex flex-col gap-5 p-5">{WORDS.flatMap((l) => [['switch', <Switch label={l} />], ['check', <Checkbox label={l} />], ['checkDesc', <Checkbox label="Post" description={l} />], ['radio', <RadioGroup label={l} options={[{ value: 'a', label: l }]} />], ['field', <GlassField><GlassFieldLabel>{l}</GlassFieldLabel><GlassFieldHint>{l}</GlassFieldHint><Switch label="" /></GlassField>], ['fieldH', <GlassField orientation="horizontal"><GlassFieldLabel>{l}</GlassFieldLabel><Switch label="" /></GlassField>]].flatMap(([k, el]: any) => [
  <S key={l + k + 1} n={`${k} block140 ${l.slice(0, 8)}`} width={140}>{el}</S>,
  <S key={l + k + 2} n={`${k} grid2 ${l.slice(0, 8)}`} width={280} c="grid grid-cols-2 gap-3">{el}<b>x</b></S>,
  <S key={l + k + 3} n={`${k} flexcol ${l.slice(0, 8)}`} width={140} c="flex flex-col">{el}</S>,
  <S key={l + k + 4} n={`${k} between ${l.slice(0, 8)}`} width={240} c="flex justify-between gap-3">{el}<GlassButton size="sm">Mehr</GlassButton></S>]))}</div> }
const act = () => new Promise((ok) => setTimeout(ok, 600))
export function Scroll() { return <div className="p-5"><div data-box="" className="h-60 w-80 overflow-y-auto"><div className="h-[2400px]" /><GlassActionButton onAction={act}>Pay now</GlassActionButton></div></div> }
export function Rows() { const B = () => <GlassActionButton onAction={act}>Pay</GlassActionButton>
  return <div className="flex flex-col items-start gap-4 p-5"><S n="space-x end" c="flex justify-end space-x-3"><GlassButton>No</GlassButton><B /></S><S n="space-y" c="space-y-4 border"><GlassInput aria-label="n" /><B /></S><S n="gap" c="flex justify-end gap-3"><GlassButton>No</GlassButton><B /></S><S n="between" c="flex justify-between"><GlassButton>No</GlassButton><B /></S><S n="grid" c="grid grid-cols-2 gap-3"><B /><GlassButton>No</GlassButton></S><S n="divide" c="flex divide-x"><B /></S><S n="card" c=""><GlassCard className="flex flex-col gap-3 p-4"><p>Words</p><B /></GlassCard></S></div> }
export function Around() { const r = useRef<any>(null); useEffect(() => { w.ref = r.current?.tagName }); return <div className="flex gap-4 p-20"><GlassTooltip><GlassTooltipTrigger asChild><GlassActionButton ref={r} onAction={act} successLabel="Paid">Pay</GlassActionButton></GlassTooltipTrigger><GlassTooltipContent>Tip here</GlassTooltipContent></GlassTooltip><GlassPopover><GlassPopoverTrigger asChild><GlassActionButton onAction={act}>More</GlassActionButton></GlassPopoverTrigger><GlassPopoverContent aria-label="m">Inside it</GlassPopoverContent></GlassPopover></div> }
export function Foot() { return <div className="p-5"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle>{[false, true].map((s) => <GlassDialogFooter key={+s} stack={s}><GlassDialogClose>Later</GlassDialogClose><GlassActionButton onAction={act}>Pay</GlassActionButton></GlassDialogFooter>)}</GlassDialogContent></GlassDialog></div> }
const V = ['quiet', 'bare', 'solid', 'destructive'] as const, Z = ['sm', 'xl'] as const
export function Soft() { const all = (k: string) => V.flatMap((v) => Z.flatMap((z) => [['', {}], ['off', { disabled: true }], ['aria', { 'aria-disabled': true }], ['mine', { className: 'bg-red-200' }], ['mineH', { className: 'hover:bg-red-500' }]].map(([n, p]: any) => <GlassSoftButton key={v + z + n} data-k={`${k} ${v} ${z} ${n}`} variant={v} size={z} {...p}>Ab</GlassSoftButton>))); return <div className="flex flex-col gap-3 p-3">{['page', 'light', 'dark'].map((k) => <div key={k} data-glass-tone={k === 'page' ? undefined : k} className="flex flex-wrap gap-2">{all(k)}</div>)}</div> }
const log = (k: string) => (v: any, d: any) => (w.log ??= []).push(`${k}:${JSON.stringify(v)}:${d?.reason ?? ''}`)
/** a parent that is late by 400 ms */
export function Times() { const m = at(); const [t, st] = useState<any>(m === 'odd' ? '13:30:20' : '13:30'); const [d, sd] = useState<any>(m === 'odd' ? '2026-10-16T13:30:20' : '2026-10-16T13:30'); const [e, se] = useState<any>(m === 'odd' ? '2026-10-16T13:30:20' : '2026-10-16T13:30'); w.st = () => [t, d, e]
  const late = (k: string, set: any) => (v: any, x: any) => { log(k)(v, x); m === 'late' ? setTimeout(() => set(v), 400) : m === 'refuse' ? 0 : set(v) }
  const ro = m === 'ro' ? { readOnly: true } : {}
  return <form className="flex w-96 flex-col gap-4 p-5"><GlassTimePicker name="time" aria-label="T" value={t} onValueChange={late('t', st)} {...ro} /><GlassDatePicker name="date" aria-label="D" withTime value={d} onValueChange={late('d', sd)} {...ro} /><GlassDateReel intro={false} name="reel" aria-label="R" value={e} onValueChange={late('r', se)} />
  <GlassTimePicker name="time2" aria-label="T2" defaultValue="13:30" onValueChange={log('t2')} min="09:00" max="12:00" {...ro} /><GlassDatePicker name="day" aria-label="D2" defaultValue="2026-10-16" onValueChange={log('d2')} /><GlassDateReel intro={false} name="reel2" aria-label="R2" mode="time" defaultValue="13:30" onValueChange={log('r2')} /><GlassDateReel intro={false} name="reel3" aria-label="R3" mode="date" minuteStep={5} onValueChange={log('r3')} /><button type="reset">Reset</button></form> }
export function Wide() { const bar = <Progress label="" aria-label="Sent" value={40} />, para = 'A long sentence that tells what is to come and takes more than one line of this row, as such sentences do, in every language there is.'
  const table = <table className="w-full text-left"><tbody><tr>{['Monday morning', 'Tuesday morning', 'Wednesday morning', 'Thursday morning'].map((x) => <td key={x} className="whitespace-nowrap pe-4">{x}</td>)}</tr></tbody></table>
  return <div className="flex w-full max-w-[900px] flex-col gap-4 p-3">
  <GlassMessage data-m="bar" name="Mei">{bar}</GlassMessage><GlassMessage data-m="para+bar" name="Mei"><p>{para}</p>{bar}</GlassMessage><GlassMessage data-m="para+table" name="Mei"><p>{para}</p>{table}</GlassMessage><GlassMessage data-m="table" name="Mei">{table}</GlassMessage><GlassMessage data-m="w-40" bubbleClassName="w-40" name="Mei">{bar}</GlassMessage><GlassMessage data-m="max" bubbleClassName="max-w-40" name="Mei">{bar}</GlassMessage><GlassMessage data-m="para" name="Mei"><p>{para}</p></GlassMessage>
  <GlassAlert data-m="alert" tone="blue" title="Sending">{bar}</GlassAlert><GlassAlert data-m="alertA" tone="blue" title="Sending" action={<GlassButton size="sm">Stop</GlassButton>}>{para}</GlassAlert>
  <GlassAccordion defaultValue={['a']}><GlassAccordionList>{[['a', bar], ['b', <p>Short</p>], ['c', <><p>Short</p><GlassSeparator /></>], ['d', table]].map(([v, x]: any) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>Item {v}</GlassAccordionTrigger><GlassAccordionContent>{x}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion></div> }
// for Tailwind: has-[>div>.peer>.w-full]:min-w-[min(20rem,100%)] fixed! max-w-full
export function Tip() { return <div className="flex gap-4 p-20">{[0, 1].map((n) => { const b = <GlassActionButton onAction={() => { w.ran = [...(w.ran ?? []), n]; return act() }}>{'Pay' + n}</GlassActionButton>; return n ? <GlassTooltip key={n}><GlassTooltipTrigger asChild>{b}</GlassTooltipTrigger><GlassTooltipContent>Tip</GlassTooltipContent></GlassTooltip> : <span key={n}>{b}</span> })}</div> }
// has-[>div>.peer>.w-full]:before:block has-[>div>.peer>.w-full]:before:h-0 has-[>div>.peer>.w-full]:before:w-80 has-[>div>.peer>.w-full]:before:max-w-full
