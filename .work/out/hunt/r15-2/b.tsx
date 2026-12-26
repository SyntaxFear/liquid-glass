import { useState, type ReactNode } from 'react'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const at = () => new URLSearchParams(location.search).get('at') ?? ''
const D = ['01', '02', '03', '04', '05'].map((m, i) => ({ month: `2026-${m}-01`, n: 3 + i * i }))
export function Linked() {
  const [a, set] = useState<number | undefined>()
  const s = [{ key: 'n', label: 'N' }]
  return <div className="flex w-[900px] gap-6 p-4"><button onClick={() => set(2)}>two</button><button onClick={() => set(undefined)}>off</button>
    <GlassLineChart aria-label="A" data={D} x="month" series={s} active={a} onActiveChange={(v) => set(v ?? undefined)} className="w-80" /><div data-two=""><GlassLineChart aria-label="B" data={D} x="month" series={s} active={a} className="w-80" /></div></div>
}
const T = { sep: <GlassSeparator />, input: <GlassInput aria-label="i" />, button: <GlassButton>Go</GlassButton>, bfull: <GlassButton className="w-full">Go</GlassButton>, skel: <GlassSkeleton className="h-4 w-24" />, tabs: <GlassTabs aria-label="t" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="a" onValueChange={() => {}} />, alert: <GlassAlert title="Heads up">One word</GlassAlert>, code: <GlassCodeBlock code="pnpm add x" />, rating: <GlassRating aria-label="r" defaultValue={3} />, audio: <GlassAudioPlayer label="Note" src="x.mp3" />, qr: <GlassQrCode value="https://example.com" aria-label="q" />, dl: <GlassDescriptionList><GlassDescriptionItem label="Plan">Pro</GlassDescriptionItem></GlassDescriptionList>, slider: <RangeSlider ariaLabel="s" value={30} onChange={() => {}} />, sw: <Switch label="On" /> } as Record<string, ReactNode>
export function Inside() {
  return <div className="grid grid-cols-4 gap-4 p-4">{Object.entries(T).map(([k, e]) => <div key={k} data-k={k} className="min-w-0">
    <GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>{k}</GlassAccordionTrigger><GlassAccordionContent><p>Short line</p>{e}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    <GlassMessage from="me"><p>Short</p>{e}</GlassMessage></div>)}</div>
}
export function Labels() {
  const w = +at() || 360
  const items: [string, ReactNode][] = [
    ['plain', 'What is it?'], ['long', 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen'], ['spanlong', <span key="a">Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen</span>], ['two', <><span>Billing</span><span className="text-sm font-normal opacity-60">Your plan, your cards and every invoice of the last three years</span></>],
    ['col', <span key="c" className="flex flex-col"><span>Billing</span><span className="text-sm font-normal opacity-60">Your plan, your cards and every invoice of the last three years</span></span>], ['icon', <><svg className="size-5 shrink-0" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg>Shipping and returns to other countries</>], ['n', 'N'], ['iconlong', 'IL'], ['mix', 'MIX'], ['one', <span key="o">Shipping and returns</span>], ['max', <><span className="max-w-20">Notifications there</span><b>x</b></>],
  ]
  return <div className="flex flex-col gap-8 p-4" style={{ width: w }}>{(['tiles', 'pills'] as const).map((v) => <GlassAccordion key={v} data-v={v} {...(v === 'tiles' ? { variant: 'tiles' as const, defaultValue: ['two'] } : {})}>{items.map(([k, e]) => <GlassAccordionItem key={k} value={k}>{k === 'mix' ? <GlassAccordionTrigger data-l={v + ' mix'}>Billing <span className="text-sm font-normal opacity-60">Your plan, your cards and every invoice of the last three years</span></GlassAccordionTrigger> : k === 'n' ? <GlassAccordionTrigger data-l={v + ' n'}>Order {10482} is on its way</GlassAccordionTrigger> : k === 'iconlong' ? <GlassAccordionTrigger data-l={v + ' iconlong'}><svg className="size-5 shrink-0" viewBox="0 0 24 24" /> Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen</GlassAccordionTrigger> : <GlassAccordionTrigger data-l={v + ' ' + k}>{e}</GlassAccordionTrigger>}<GlassAccordionContent className={k === 'two' ? 'px-4' : ''}><span data-answer={k}>Answer</span></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>)}</div>
}
export function Editor() { return <div className="p-10"><GlassRichTextEditor aria-label="Text" defaultValue="<p>Hello there</p>" /><button>after</button></div> }
