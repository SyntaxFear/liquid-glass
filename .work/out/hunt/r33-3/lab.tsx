// Each component in a lab: window.lab({ on, away, tick, more, two, place }) drives it from the test. `calls` has every callback.
import { Activity, useEffect, useState, type ReactNode } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const w = window as any
w.calls = []
const say = (name: string) => (...a: any[]) => { let s = ''; try { s = JSON.stringify(a[0]) } catch {} w.calls.push([name, s, Math.round(performance.now())]) }
type State = { on: boolean; away: boolean; tick: number; two: boolean; more: any; place: string; open: boolean; tab: string }
const lab = (make: (more: any, tick: number) => ReactNode) => () => {
  const [s, set] = useState<State>({ on: true, away: false, tick: 0, two: false, more: {}, place: '', open: true, tab: 'a' })
  useEffect(() => {
    w.lab = (o: any) => set((was) => ({ ...was, ...o, more: o.more ? { ...was.more, ...o.more } : was.more }))
    w.churn = (ms: number) => { const id = w.raw.setInterval(() => set((was) => ({ ...was, tick: was.tick + 1 })), 100); w.raw.setTimeout(() => w.raw.clearInterval(id), ms) }
  }, [])
  const one = s.on && make(s.more, s.tick)
  const all = s.two ? <div className="flex flex-wrap items-start gap-6"><div id="one" className="min-w-80 flex-1">{one}</div><div id="two" className="min-w-80 flex-1">{make(s.more, s.tick)}</div></div> : one
  return (
    <>
      <button id="first">first</button>
      {s.away && <div style={{ height: 3000 }} />}
      <div id="spot">
        {s.place === 'tabs' ? (
          <><GlassTabs aria-label="Tabs" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={s.tab} onValueChange={(t: any) => set((was) => ({ ...was, tab: t }))} />{s.tab === 'a' ? all : 'other'}</>
        ) : s.place === 'sheet' ? (
          <GlassSheet open={s.open} onOpenChange={(open: boolean) => set((was) => ({ ...was, open }))}><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle>{all}</GlassSheetContent></GlassSheet>
        ) : s.place === 'dialog' ? (
          <GlassDialog open={s.open} onOpenChange={(open: boolean) => set((was) => ({ ...was, open }))}><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle>{all}</GlassDialogContent></GlassDialog>
        ) : s.place === 'activity' ? <Activity mode={s.open ? 'visible' : 'hidden'}>{all}</Activity> : s.place === 'hidden' ? <div className={s.open ? '' : 'hidden'}>{all}</div> : s.place === 'card' ? <GlassCard className="p-5">{all}</GlassCard> : all}
      </div>
      <button id="last">last</button>
      {s.more.tall && <div style={{ height: 2000 }} />}
    </>
  )
}
const clean = ({ tall, ...rest }: any) => rest

export const Testimonial = lab((m) => <GlassTestimonial name="Ana Beridze" description="Runs a bakery" rating={4} lines={2} trailing="May 2026" href="#said" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" className="w-80" {...clean(m)}>We were open again by noon, and nobody in the queue had to wait for longer than it takes to drink a coffee, which is more than I can say of the year before that one.</GlassTestimonial>)
export const Joystick = lab((m) => <GlassJoystick label="Camera" onValueChange={(v) => say('value')(v)} onHold={(v, s) => say('hold')([v, s])} {...clean(m)} />)
export const Poll = lab((m) => <GlassPoll question="Where shall we meet?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 12 }, { value: 'roof', label: 'On the roof', votes: 1 }]} note="2 days left" onValueChange={(v: any) => say('value')(v)} {...clean(m)} />)
export const Masked = lab((m) => <GlassMaskedInput aria-label="Plate" mask={['@@-###', '@@-###-@@']} tokens={{ h: /[0-9a-f]/i }} uppercase name="plate" onValueChange={(v) => say('value')(v)} {...clean(m)} />)
export const Flow = lab((m) => <GlassFlowDiagram aria-label="An order" nodes={[{ id: 'Pack', description: 'In the big hall', tone: 'green' }]} data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]} onActiveChange={(v) => say('active')(v)} {...clean(m)} />)
export const User = lab((m) => <GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'online' }} onOpenChange={(o: boolean) => say('open')(o)} {...clean(m)}><GlassMenuItem onSelect={() => say('settings')()}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts accounts={[{ value: 'a', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'b', name: 'Bakery', email: 'b@example.com' }]} value="a" onValueChange={(v) => say('account')(v)} /></GlassUserMenu>)
export const Language = lab((m) => <GlassLanguageSwitcher languages={['en', 'de', 'ka', 'fr', { value: 'pt-BR' }, 'ja']} onValueChange={(v) => say('value')(v)} onOpenChange={(o) => say('open')(o)} {...clean(m)} />)
export const Flip = lab((m) => <GlassFlipClock seconds label="Tokyo" timeZone="Asia/Tokyo" {...clean(m)} />)
export const Json = lab((m) => <GlassJsonViewer title="response.json" search="Search" data={{ id: 1, user: { name: 'Ana', roles: ['admin', 'editor'], deep: { a: { b: 1 } } }, rows: Array.from({ length: 300 }, (_, i) => ({ id: i, name: `Row ${i}` })) }} onExpandedChange={(v) => say('expanded')(v)} {...clean(m)} />)
export const Scroll = lab((m) => <><GlassScrollProgress {...clean(m)} /><article style={{ height: 2400, background: '#cde' }} /></>)
export const Apps = lab((m) => <GlassAppSwitcher defaultValue="docs" apps={[{ value: 'mail', label: 'Mail', color: '#0a6cff' }, { value: 'docs', label: 'Docs' }, { value: 'pay', label: 'Pay', href: '#pay' }, { value: 'maps', label: 'Maps' }]} onValueChange={(v) => say('value')(v)} onOpenChange={(o: boolean) => say('open')(o)} {...clean(m)} />)
const find = async (q: string, signal: AbortSignal) => { say('load')(q); await new Promise((r) => setTimeout(r, w.slow ?? 60)); if (signal.aborted) say('aborted')(q); return ['1 Market Street', '2 Market Street', '3 Market Road'].map((label, i) => ({ value: `${i}`, label, address: async (s: AbortSignal) => { say('fetch')(label); await new Promise((r) => setTimeout(r, w.slow ?? 60)); if (s.aborted) say('fetch aborted')(label); return { country: 'US', line1: label, city: 'Boston', region: 'MA', postalCode: '02116' } } })) }
export const Address = lab((m) => <GlassAddressInput legend="Ship to" name="ship" defaultValue={{ country: 'US' }} loadOptions={(q, s) => find(q, s)} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'MA', label: 'Massachusetts' }] }} onValueChange={(v) => say('value')(v)} {...clean(m)} />)
export const Receipt = lab((m) => <GlassReceipt title="North & Pine" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa 4242', amount: 52.5 }]} code="https://northandpine.example/r/20417" {...clean(m)}>Thanks</GlassReceipt>)
export const Keyboard = lab((m) => <><GlassInput aria-label="Name" onValueChange={(v) => say('value')(v)} /><GlassVirtualKeyboard listen extra={['@', '.com']} {...clean(m)} /></>)
export const Download = lab((m) => <GlassDownloadButton filename="own.txt" onDownload={(d) => new Promise((done, fail) => { say('start')(); d.signal.addEventListener('abort', () => say('abort')()); w.d = { ...d, done, fail } })} onDownloaded={() => say('there')()} onDownloadError={(e) => say('error')(String(e))} {...clean(m)} />)

/** The page holds the value; what it stands in comes and goes. */
const held = (key: string, tell: string, first: any, make: (props: any) => ReactNode) => () => {
  const [v, setV] = useState<any>(first); const [on, setOn] = useState(true)
  w.on = setOn; w.val = v
  return <><button id="first">first</button><div id="spot">{on && make({ [key]: v, [tell]: (x: any) => { say('value')(x); setV(x) } })}</div><button id="last">last</button></>
}
export const HPoll = held('value', 'onValueChange', 'park', (p) => <GlassPoll question="Where?" options={[{ value: 'lake', label: 'Lake', votes: 2 }, { value: 'park', label: 'Park', votes: 2 }]} {...p} />)
export const HMasked = held('value', 'onValueChange', 'AB12', (p) => <GlassMaskedInput aria-label="Plate" mask="@@-###" uppercase {...p} />)
export const HJson = held('expanded', 'onExpandedChange', ['/user'], (p) => <GlassJsonViewer aria-label="Data" data={{ user: { name: 'Ana', deep: { a: 1 } }, b: { c: 1 } }} {...p} />)
export const HAddress = held('value', 'onValueChange', { country: 'US', line1: '1 Main', city: 'Boston', region: 'MA' }, (p) => <GlassAddressInput aria-label="Ship to" regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'MA', label: 'Massachusetts' }] }} loadOptions={(q, s) => find(q, s)} {...p} />)
export const HApps = held('value', 'onValueChange', 'mail', (p) => <GlassAppSwitcher apps={[{ value: 'mail', label: 'Mail' }, { value: 'docs', label: 'Docs' }]} {...p} />)
export const HLanguage = held('value', 'onValueChange', 'de', (p) => <GlassLanguageSwitcher languages={['en', 'de', 'ka']} {...p} />)
