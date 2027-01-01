// A translator's desk: a dozen texts open at once, each a file of words that comes late; saved addresses one picks between; a call in two zones; where a letter goes.
import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const NAMES = ['menu', 'checkout', 'mail-welcome', 'mail-lost-password', 'errors', 'legal', 'onboarding', 'push', 'store-page', 'help', 'about', 'press']
const SAVED: Record<string, Partial<GlassAddress>> = { studio: { country: 'PT', line1: 'Rua da Rosa 12', postalCode: '1200-382', city: 'Lisboa' }, agency: { country: 'US', line1: '77 Harbour Lane', city: 'Seattle', region: 'WA', postalCode: '98101' }, none: {} }
const REGIONS = { US: [['WA', 'Washington'], ['CA', 'California'], ['ME', 'Maine']].map(([value, label]) => ({ value, label })) }
export function Desk() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(NAMES.map((n, i) => ({ value: n, label: `${n}.json`, pinned: i === 0 }))), [at, setAt] = useState<string | null>('push'), [text, setText] = useState<Record<string, string>>({}), [live, setLive] = useState(0), asked = useRef(new Set<string>()), [open, setOpen] = useState<string[]>([''])
  useEffect(() => { if (!at || asked.current.has(at)) return; asked.current.add(at); const a = at; setTimeout(() => setText((t) => ({ ...t, [a]: JSON.stringify({ file: a, title: 'Save', body: 'Your file is saved.', plural: { one: '{n} file', other: '{n} files' } }, null, 2) })), 700) }, [at])
  useEffect(() => { const i = setInterval(() => setLive((n) => n + 1), 400); return () => clearInterval(i) }, [])
  let data: unknown = null; try { data = JSON.parse(text[at ?? ''] ?? '') } catch { data = { error: 'not JSON' } }
  return <main className="mx-auto flex max-w-3xl flex-col gap-4"><GlassBrowserTabs aria-label="Texts" items={tabs} onItemsChange={(i) => { say('items', i.length, i.map((x) => x.value).slice(0, 4)); setTabs(i) }} value={at} onValueChange={(v) => { say('tab', v); setAt(v) }}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="pt-4"><GlassCodeEditor title={t.label as string} lang="json" wrap value={text[t.value] ?? ''} placeholder="Coming" disabled={!(t.value in text)} onValueChange={(v) => setText((a) => ({ ...a, [t.value]: v }))} onBlur={() => { try { const f = JSON.stringify(JSON.parse(text[t.value]), null, 2); setText((a) => ({ ...a, [t.value]: f })) } catch {} }} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <GlassJsonViewer title="As the app reads it" data={{ words: data, seen: live }} expanded={open} onExpandedChange={(e) => { say('open', e); setOpen(e) }} className="h-80" />
    <GlassButton onClick={() => setTabs((a) => a.filter((t) => t.value !== at))}>Hand it in</GlassButton></main>
}
export function Letter() {
  const [who, setWho] = useState('studio'), [adr, setAdr] = useState<Partial<GlassAddress>>(SAVED.studio), [same, setSame] = useState(true), [bill, setBill] = useState<Partial<GlassAddress>>({}), [a, setA] = useState<string | null>('local'), [b, setB] = useState<string | null>('Asia/Tokyo'), [day, setDay] = useState('2027-01-10')
  const at = (z: string | null) => { try { return new Intl.DateTimeFormat('en', { timeZone: z ?? undefined, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(day + 'T12:00:00Z')) } catch { return '?' } }
  return <main className="mx-auto flex max-w-xl flex-col gap-5"><GlassPanel className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2"><GlassField><GlassFieldLabel>I am in</GlassFieldLabel><GlassTimeZonePicker className="w-full" value={a} onValueChange={(v) => { say('a', v); setA(v) }} date={day} /></GlassField><GlassField><GlassFieldLabel>They are in</GlassFieldLabel><GlassTimeZonePicker className="w-full" value={b} onValueChange={(v) => { say('b', v); setB(v) }} date={day} zones={['Asia/Tokyo', 'Asia/Calcutta', 'America/New_York', 'Europe/London']} suggested={[]} /></GlassField><p data-call="">{at(a === 'local' ? null : a)} here, {at(b)} there</p><div className="flex gap-2"><GlassButton size="sm" onClick={() => { setA(b); setB(a) }}>Swap</GlassButton><GlassButton size="sm" onClick={() => setDay(day === '2027-01-10' ? '2027-07-10' : '2027-01-10')}>{day}</GlassButton></div></GlassPanel>
    <GlassTabs aria-label="Saved" value={who} onValueChange={(v) => { setWho(v); setAdr(SAVED[v]) }} options={[{ value: 'studio', label: 'Studio' }, { value: 'agency', label: 'Agency' }, { value: 'none', label: 'Another' }]} />
    <GlassForm summary="Look again" onReset={() => { setAdr(SAVED[who]); setBill({}) }} onSubmit={async (v) => { say('sent', v); await new Promise((r) => setTimeout(r, 400)); if (adr.city === 'Seattle') return { 'to.region': 'No post to that state.' } }} className="flex flex-col gap-5"><GlassAddressInput name="to" legend="The letter goes to" required regions={REGIONS} value={adr} onValueChange={(v) => { say('adr', v); setAdr(v) }} />
      <Switch label="The bill too" checked={same} onChange={setSame} />{!same && <GlassAddressInput name="bill" legend="The bill goes to" required regions={REGIONS} value={bill} onValueChange={setBill} />}
      <GlassFormMessage sent="Posted." /><div className="flex gap-3"><GlassFormReset /><GlassFormSubmit>Post it</GlassFormSubmit></div></GlassForm>
    <GlassPopover><GlassPopoverTrigger>What is kept</GlassPopoverTrigger><GlassPopoverContent aria-label="Kept" className="w-80 rounded-[26px] p-2"><GlassJsonViewer variant="bare" aria-label="Kept" data={{ ...adr, bill: same ? 'the same' : bill }} /></GlassPopoverContent></GlassPopover></main>
}
