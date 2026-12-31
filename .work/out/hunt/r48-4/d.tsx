import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const FILM = 'data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAQBEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHYTbuMU6uEElTDZ1OsggEeTbuMU6uEHFO7a1OsggPr7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsirXsYMPQkBNgI1MYXZmNjAuMTYuMTAxV0GNTGF2ZjYwLjE2LjEwMUSJiECfQAAAAAAAFlSua8GuAQAAAAAAADjXgQFzxYgouxPDGpUxdJyBACK1nIN1bmSIgQCGhVZfVlA4g4EBI+ODhAX14QDgibCBWrqBoJqBAhJUw2f8c3OgY8CAZ8iaRaOHRU5DT0RFUkSHjUxhdmY2MC4xNi4xMDFzc9ZjwItjxYgouxPDGpUxdGfIoUWjh0VOQ09ERVJEh5RMYXZjNjAuMzEuMTAyIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDIuMDAwMDAwMDAwAB9DtnVCRueBAKPVgQAAgPAFAJ0BKloAoAAARwiFhYiFhIgCAgJ1qgP4AgaaFqTnr0ZeI569GXiOevRl4jnr0ZeI569GXiOUAP77aJf/PTNeYP8nP/25H+3I/25H/7bCAKOYgQBkABECAAEQEAAYABhYL/QACIVrYAAAo5iBAMgAEQIAARAQABgAGFgv9AAIhWtgAACjmIEBLAARAgABEBAAGAAYWC/0AAiFa2AAAKOYgQGQABECAAEQEAAYABhYL/QACIVrYAAAo5iBAfQAEQIAARAQABgAGFgv9AAIhWtgAACjmIECWAARAgABEBAAGAAYWC/0AAiFa2AAAKOXgQK8APEBAAEQEBRgAGFgv9AAIhWtgACjmIEDIAARAgABEBAAGAAYWC/0AAiFa2AAAKOYgQOEABECAAEQEAAYABhYL/QACIVrYAAAo5iBA+gAEQIAARAQABgAGFgv9AAIhWtgAACjmIEETAARAgABEBAAGAAYWC/0AAiFa2AAAKOYgQSwABECAAEQEAAYABhYL/QACIVrYAAAo5iBBRQAEQIAARAQABgAGFgv9AAIhWtgAACjmIEFeAARAgABEBAAGAAYWC/0AAiFa2AAAKOYgQXcABECAAEQEAAYABhYL/QACIVrYAAAo5iBBkAAEQIAARAQABgAGFgv9AAIhWtgAACjmIEGpAARAgABEBAAGAAYWC/0AAiFa2AAAKOXgQcIAPEBAAEQEBRgAGFgv9AAIhWtgACjmIEHbAARAgABEBAAGAAYWC/0AAiFa2AAABxTu2uRu4+zgQC3iveBAfGCAZ/wgQM='
const L = ((window as any).L ??= []) as any[]
const log = (...a: any[]) => void L.push(a.join(' '))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="${c}"/></svg>`)}`
/** Settings: the light, twice on the page and again in a sheet, with a slow turn of the page's own; the language, with what is written in it. */
export function Settings() {
  const [tab, setTab] = useState('look'); const [day, setDay] = useState<any>('2026-10-14'); const [n, setN] = useState<number | null>(1234.5)
  const turn = (change: () => void) => { const d = document as any; d.startViewTransition ? d.startViewTransition(() => flushSync(change)) : change() }
  return <div className="flex max-w-lg flex-col gap-4"><div className="flex gap-3"><GlassThemeSwitcher compact turn={turn} onValueChange={(t) => log('compact', t)} /><GlassLanguageSwitcher languages={['en', 'de', 'fr', 'ar']} onValueChange={(l) => { log('lang', l); document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr' }} /></div>
    <GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'look', label: 'Look' }, { value: 'time', label: 'Time' }]} />
    {tab === 'look' ? <GlassItemGroup aria-label="Settings"><GlassItem title="Appearance" actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel turn={turn} onValueChange={(t) => log('three', t)} />} /></GlassItemGroup> : <><GlassDatePicker aria-label="Day" value={day} onValueChange={setDay} /><GlassNumberInput aria-label="Sum" value={n} onValueChange={setN} format={{ minimumFractionDigits: 2 }} /></>}
    <GlassSheet><GlassSheetTrigger>More</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>More</GlassSheetTitle><GlassSheetBody><GlassThemeSwitcher /><GlassLanguageSwitcher languages={['en', 'de', 'fr', 'ar']} variant="plain" /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
const START = [{ id: 'nino', name: 'Nino', stories: [{ id: 'bay', alt: 'Bay', src: pic('#a33') }, { id: 'film', alt: 'Film', src: pic('#383'), video: FILM }, { id: 'poll', alt: 'Poll', src: pic('#833') }] }, { id: 'mateo', name: 'Mateo', stories: [{ id: 'pass', alt: 'Pass', src: pic('#339') }] }, { id: 'ines', name: 'Ines', stories: [{ id: 'cups', alt: 'Cups', src: pic('#a83') }] }]
/** Stories: a film among them, a question under one, one's own taken off, opened from outside too. */
export function Stories() {
  const [people, setPeople] = useState(START); const [open, setOpen] = useState(false); const [person, setPerson] = useState('nino'); const [vote, setVote] = useState<string | null>(null)
  return <div className="flex flex-col gap-3"><GlassStoryViewer people={people} duration={2.5} open={open} onOpenChange={(o: boolean) => { log('open', o); setOpen(o) }} person={person} onPersonChange={(p) => { log('person', p); setPerson(p) }} onSeen={(s, p) => { log('seen', s.id); setPeople((a) => a.map((x) => (x.id === p.id ? { ...x, stories: x.stories.map((y) => (y.id === s.id ? { ...y, seen: true } : y)) } : x))) }}
    actions={(p, s) => (s.id === 'poll' ? <GlassPoll className="w-full" question="Lunch?" options={[{ value: 'a', label: 'Noodles', votes: 3 }, { value: 'b', label: 'Soup', votes: 1 }]} value={vote} onValueChange={(v) => { log('vote', v); setVote(v) }} /> : <GlassButton onClick={() => setPeople((a) => a.map((x) => (x.id === p.id ? { ...x, stories: x.stories.filter((y) => y.id !== s.id) } : x)))}>Take it off</GlassButton>)} />
    <GlassButton onClick={() => { setPerson('mateo'); setOpen(true) }}>Mateo told something</GlassButton><GlassButton onClick={() => setPeople(START)}>All again</GlassButton></div>
}
const R = (n: number) => <GlassReceipt title="Lumen" details={[{ label: 'Order', value: `A-${n}`, copy: true }]} items={[{ id: 'a', title: 'Flat white', price: 4.2, quantity: n }]} currency="EUR" code={`https://x.y/${n}`} className="w-full" />
/** Orders one has: each unfolds into its receipt, and all of them in a row to leaf through; codes in a row. */
export function Orders() {
  const [on, setOn] = useState<string[]>([])
  return <div className="flex max-w-lg flex-col gap-4"><GlassAccordion variant="tiles">{[1, 2].map((n) => <GlassAccordionItem key={n} value={`${n}`}><GlassAccordionTrigger>Order {n}</GlassAccordionTrigger><GlassAccordionContent>{R(n)}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
    <GlassCarousel aria-label="Receipts" slideSize="min(80cqw, 20rem)"><GlassCarouselSlides>{[3, 4, 5].map((n) => <GlassCarouselItem key={n}>{R(n)}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
    <GlassCarousel aria-label="Codes" slideSize="min(80cqw, 22rem)"><GlassCarouselSlides>{['HELLO', 'SHIP', 'LEAVES'].map((c) => <GlassCarouselItem key={c}><GlassCoupon offer="10% off" title={`For ${c}`} code={c} applied={on.includes(c)} onApply={async () => { await new Promise((r) => setTimeout(r, 200)); log('ask', c) }} onAppliedChange={() => { log('taken', c); setOn((o) => [...o, c]) }} /></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div>
}
