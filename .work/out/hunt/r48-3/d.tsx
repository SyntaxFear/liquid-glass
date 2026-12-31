import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const T = createToaster(), wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

const BOOK = [{ value: 'ana', label: 'Ana', iban: 'GE29NB0000000101904917' }, { value: 'bo', label: 'Bo', iban: 'DE89370400440532013000' }]
/** Money sent: whom, by a field that fills the account; the account's shape by a choice; several dates in a list that is put in order and undone; a bank that refuses once. */
export function Send() {
  const [who, setWho] = useState<string | null>(null); const [kind, setKind] = useState('iban'); const [acc, setAcc] = useState(''); const [whole, setWhole] = useState(false); const [dates, setDates] = useState([{ value: 'a', label: 'First', d: '' }, { value: 'b', label: 'Second', d: '' }]); const [bad, setBad] = useState(''); const n = useRef(0)
  return <form className="flex w-full max-w-md flex-col gap-4" onSubmit={async (e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&')); await wait(200); setBad(++n.current === 1 ? 'The bank does not know it' : ''); if (n.current > 1) { T('Sent', { action: { label: 'Again', onAction: () => { setAcc(''); setWho(null) } } }) } }}>
    <GlassCombobox aria-label="To" options={BOOK} value={who} onValueChange={(v) => { setWho(v); const b = BOOK.find((x) => x.value === v); if (b) { setKind('iban'); setAcc(b.iban) } else setAcc('') }} />
    <GlassChoiceCardGroup aria-label="Account" value={kind} onValueChange={(v: any) => { setKind(v); setAcc('') }}><GlassChoiceCard value="iban" title="IBAN" /><GlassChoiceCard value="us" title="Routing" /></GlassChoiceCardGroup>
    <GlassField name="acc" invalid={!!bad}><GlassFieldLabel>Number</GlassFieldLabel><GlassMaskedInput key={kind} uppercase={kind === 'iban'} required mask={kind === 'iban' ? '@@## **** **** **** **** **** **** **' : '#########'} value={acc} onValueChange={(v, d) => { log('acc', v, d.complete); setAcc(v); setBad(''); setWhole(d.complete) }} className="w-full" />{bad && <GlassFieldError match>{bad}</GlassFieldError>}</GlassField>
    <GlassSortableList aria-label="Dates" items={dates as any} onItemsChange={(l: any) => { log('order', l.map((x: any) => x.value).join()); setDates(l) }} renderItem={(it: any) => <div className="flex items-center gap-2 p-2"><GlassMaskedInput mask="##/##/####" aria-label={'Date ' + it.label} name={'date-' + it.value} value={it.d} onValueChange={(d) => setDates((l) => l.map((x) => (x.value === it.value ? { ...x, d } : x)))} /><GlassButton type="button" size="sm" aria-label={'Drop ' + it.label} onClick={() => { const was = dates; setDates((l) => l.filter((x) => x.value !== it.value)); T('Dropped', { action: { label: 'Undo', onAction: () => setDates(was) } }) }}>x</GlassButton></div>} />
    <GlassButton type="submit">Send</GlassButton><output data-whole="">{String(whole)}</output><GlassToaster toaster={T} /></form>
}

const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const SONGS = [{ id: 'one', title: 'One', secs: 14 }, { id: 'two', title: 'Two', secs: 6 }, { id: 'none', title: 'Without words', secs: 5 }].map((s) => ({ ...s, src: quiet(s.secs), peaks: [1, 0.5, 0.7] }))
const WORDS: Record<string, any[]> = { one: Array.from({ length: 24 }, (_, i) => ({ time: 0.5 + i * 0.5, text: `One ${i}`, translation: i % 3 ? undefined : `Eins ${i}` })), two: Array.from({ length: 20 }, (_, i) => ({ time: 0.3 + i * 0.25, text: `Two ${i}` })), none: [] }
/** A player with its words: the queue and the words by tabs or both, larger words by a toggle, with their meaning by another, in a sheet that is shut and opened while it plays. */
export function Player() {
  const audio = useRef<HTMLAudioElement>(null); const [song, setSong] = useState<string>('one'); const [big, setBig] = useState(false); const [mean, setMean] = useState(true)
  const lines = useMemo(() => WORDS[song].map((l) => (mean ? l : { ...l, translation: undefined })), [song, mean])
  return <div className="flex w-full max-w-sm flex-col gap-4"><GlassPlaylist ref={audio} tracks={SONGS as any} value={song} onValueChange={(s) => { log('song', s); setSong(s) }} title="Album" />
    <div className="flex gap-2"><GlassToggle aria-label="Large" pressed={big} onPressedChange={setBig}>A</GlassToggle><GlassToggle aria-label="Meaning" pressed={mean} onPressedChange={setMean}>M</GlassToggle></div>
    <GlassSheet><GlassSheetTrigger>Words</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{song}</GlassSheetTitle>{lines.length ? <GlassLyrics media={audio} lines={lines} size={big ? 'lg' : 'md'} className="h-64" /> : <p>No words</p>}</GlassSheetContent></GlassSheet></div>
}

/** A race that begins at a time: on the page, large in a dialog, folded in an accordion, twelve or twenty-four hours, minutes put on by a field. */
export function Start() {
  const [min, setMin] = useState<number | null>(0); const [half, setHalf] = useState(false); const [tab, setTab] = useState('at'); const at = new Date(Date.UTC(2026, 11, 31, 21, 55 + (min ?? 0))).toISOString(); const clock = tab === 'now' ? {} : { at }
  return <div className="flex w-full max-w-lg flex-col items-start gap-4"><div className="flex gap-2"><GlassTabs aria-label="Show" value={tab} onValueChange={(v: any) => setTab(v)} options={[{ value: 'at', label: 'Start' }, { value: 'now', label: 'Now' }] as any} /><GlassToggle aria-label="Twelve" pressed={half} onPressedChange={setHalf}>12</GlassToggle><GlassNumberInput aria-label="Minutes" value={min} onValueChange={(v: any) => setMin(v)} /></div>
    <GlassFlipClock seconds={tab === 'now'} hour12={half} timeZone="Asia/Tbilisi" {...clock} label="Tbilisi" />
    <GlassDialog><GlassDialogTrigger>Large</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Start</GlassDialogTitle><GlassFlipClock size="lg" className="w-full" hour12={half} timeZone="Asia/Tbilisi" {...clock} /><GlassButton onClick={() => setMin((m) => (m ?? 0) + 5)}>Later</GlassButton><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassAccordion><GlassAccordionList><GlassAccordionItem value="ny"><GlassAccordionTrigger>In New York</GlassAccordionTrigger><GlassAccordionContent><GlassFlipClock size="sm" hour12={half} timeZone="America/New_York" {...clock} /></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></div>
}

/** A first visit to a page with a dock, a way up, a banner and toasts at its foot, a dialog over it, words that change language. */
export function Visit() {
  const { choice, ask, forget } = useCookieConsent({ storageKey: 'r48' }); const [ge, setGe] = useState(false); const [v, setV] = useState(0)
  return <div className="flex min-h-[120rem] flex-col items-start gap-4"><GlassBanner dismissible side="bottom" className="fixed inset-x-0 bottom-0">Night trains</GlassBanner><h1>Shop</h1><GlassInput aria-label="Mail" /><div className="flex flex-wrap gap-2"><GlassButton onClick={() => T('Saved', { description: 'It is kept' })}>Save</GlassButton><GlassButton onClick={() => setGe(!ge)}>Language</GlassButton><GlassButton onClick={() => ask()}>Cookies</GlassButton><GlassButton onClick={() => forget()}>Forget</GlassButton>
      <GlassDialog><GlassDialogTrigger>Letter</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Our letter</GlassDialogTitle><GlassInput aria-label="Your mail" /><GlassButton onClick={() => ask()}>Change cookies</GlassButton><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog><GlassSheet><GlassSheetTrigger>Menu</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Menu</GlassSheetTitle></GlassSheetContent></GlassSheet></div>
    <GlassDock aria-label="Apps" className="fixed bottom-4 left-1/2 -translate-x-1/2"><GlassDockItem label="Home" icon={<b>H</b>} onSelect={() => log('home')} /><GlassDockItem label="Cart" icon={<b>C</b>} onSelect={() => log('cart')} /></GlassDock><GlassBackToTop position="bottom-start" />
    <GlassCookieConsent storageKey="r48" categories={[{ id: 'need', label: ge ? 'აუცილებელი' : 'Necessary', required: true }, { id: 'stat', label: ge ? 'სტატისტიკა' : 'Statistics' }, { id: 'ads', label: 'Ads' }]} labels={ge ? { title: 'ქუქიები', accept: 'დიახ', reject: 'არა', choose: 'არჩევა', save: 'შენახვა' } : undefined} onConsent={(c) => log('consent', JSON.stringify(c))} />
    <GlassToaster toaster={T} side="bottom" align="start" /><output data-v="">{JSON.stringify(choice)}</output></div>
}
