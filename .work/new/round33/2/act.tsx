import { Activity, useEffect, useState, type ReactNode } from 'react'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const w = window as any
const log = (name: string) => (...a: any[]) => { (w.log ??= []).push(name + ':' + JSON.stringify(a.map((x) => (x?.nativeEvent ? 'event' : x)))) }
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="7" /></svg>
const flat = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 10},100,200)"/></svg>`)}`
const later = (ms: number, v?: unknown) => new Promise((d) => setTimeout(() => d(v), ms))
type P = Record<string, any>
/** Each as its page writes it, all its lists and functions new at every render. `o` is more props. */
export const KIT: Record<string, (o: P) => ReactNode> = {
  equalizer: (o) => <GlassEqualizer aria-label="Equalizer" bands={['60', '150', '400', '1k']} defaultValue={[5, 3, -1, -3]} onValueChange={log('change')} onValueCommit={log('commit')} {...o} />,
  coupon: (o) => <GlassCoupon offer="20% off" title="Your first order" description="On everything" code="HELLO20" expires="2099-01-31" onApply={(c) => (log('apply')(c), later(w.wait ?? 600, w.answer))} onAppliedChange={log('applied')} {...o} />,
  'flip-card': (o) => <GlassFlipCard aria-label="Porto" className="h-56 w-72 p-5" front={<h3 className="pe-8">Porto</h3>} back={<input aria-label="Name" className="border" />} onFlippedChange={log('flip')} {...o} />,
  'activity-feed': (o) => <GlassActivityFeed aria-label="Activity" hold items={[
    { id: '1', people: [{ name: 'Yuki Ono' }], action: <>moved <a href="#b">Boat list</a> to Done</>, time: new Date(w.t0 - 5 * 60000) },
    ...['Ana', 'Kwame', 'Lena', 'Omar'].map((name, i) => ({ id: 'g' + i, people: [{ name }], action: 'liked Harbour plan', group: 'like', time: new Date(w.t0 - (i + 1) * 3600000), unread: true })),
  ]} onLoadMore={() => (log('more')(), later(w.wait ?? 600))} {...o} />,
  'viewer-360': (o) => <GlassViewer360 alt="A chair" images={Array.from({ length: 12 }, (_, i) => flat(i))} className="max-w-60" onValueChange={log('change')} onValueCommit={log('commit')} {...o} />,
  'viewer-auto': (o) => <GlassViewer360 alt="A chair" autoPlay images={Array.from({ length: 12 }, (_, i) => flat(i))} className="max-w-60" onValueChange={log('change')} onValueCommit={log('commit')} {...o} />,
  'page-header': (o) => <GlassPageHeader title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#trips">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} {...o}><div>Chips</div></GlassPageHeader>,
  'tree-table': (o) => <GlassTreeTable aria-label="Budget" selectable defaultExpanded={['travel']} columns={[{ accessor: 'name', header: 'Trip' }, { accessor: 'spent', header: 'Spent', align: 'end' }] as any} data={[
    { id: 'travel', name: 'Travel', spent: 10, children: [{ id: 'fl', name: 'Flights', spent: 6 }, { id: 'tr', name: 'Trains', spent: 4 }] },
    { id: 'far', name: 'Far', spent: 3, children: [] }, { id: 'gifts', name: 'Gifts', spent: 1 }] as any[]}
    loadChildren={(row: any, { signal }: any) => (log('load')(row.id), signal.addEventListener('abort', () => log('abort')(row.id)), later(w.wait ?? 600, [{ id: row.id + 'x', name: 'Came', spent: 1 }]) as any)} onExpandedChange={log('expanded')} onSelectedChange={log('selected')} {...o} />,
  map: (o) => <GlassMap aria-label="Places" tiles={({ z, x, y }) => flat((x + y + z) % 20)} attribution="Ours" places={[{ id: 'a', label: 'Harbour', lat: 38.18, lng: -33, detail: 'Open' }, { id: 'b', label: 'Library', lat: 38.2, lng: -33.02 }, { id: 'c', label: 'Hotel', lat: 38.21, lng: -32.98 }]} shapes={[{ points: [[38.18, -33], [38.21, -32.98]], label: 'Way' }]}
    onValueChange={log('change')} onValueCommit={log('commit')} onSelectedChange={log('selected')} className="h-80" {...o} />,
  'bento-grid': (o) => <GlassBentoGrid columns={4} {...o}><GlassBentoTile across={2} down={2} title="Trips" media={<div className="size-full bg-blue-300" />} /><GlassBentoTile title="Guests">12</GlassBentoTile><GlassBentoTile across={2} title="Money" /><GlassBentoTile title="Rooms" /></GlassBentoGrid>,
  'radial-menu': (o) => <GlassRadialMenu label="Add" onOpenChange={log('open')} items={['Photo', 'Note', 'Place', 'Date'].map((label) => ({ label, icon: <Dot />, onSelect: () => log('select')(label) }))} {...o} />,
  'cookie-consent': (o) => <GlassCookieConsent categories={[{ id: 'necessary', label: 'Necessary', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }]} onConsent={log('consent')} {...o} />,
  dock: ({ itemOff, ...o }) => <GlassDock aria-label="Apps" {...o}><GlassDockItem label="Mail" icon={<Dot />} badge={3} running /><GlassDockItem label="Notes" icon={<Dot />} disabled={itemOff} onSelect={() => (log('select')(), later(w.wait ?? 600))} /><GlassDockSeparator /><GlassDockItem label="Help" icon={<Dot />} asChild><a href="#help" /></GlassDockItem><GlassDockItem label="Bin" icon={<Dot />} /></GlassDock>,
  footer: (o) => <GlassFooter {...o}><GlassFooterBrand href="#" description="Slow travel.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Trips"><GlassFooterLink href="#s">Svaneti</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Company"><GlassFooterLink href="#a">About</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions>English</GlassFooterActions></GlassFooterEnd></GlassFooter>,
  'seat-picker': (o) => <GlassSeatPicker aria-label="Seats" rows={[{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', { id: 'B4', tier: 't' }] }]} taken={['A3']} tiers={[{ id: 't', label: 'Balcony', price: '$40', tone: 'green' }]} max={2} defaultValue={['A1']} onValueChange={log('change')} {...o} />,
}
export const OPEN: Record<string, P> = { 'radial-menu': { defaultOpen: true }, map: { defaultSelected: 'a' }, 'tree-table': { defaultExpanded: ['travel', 'far'] }, 'flip-card': { defaultFlipped: true }, coupon: { variant: 'glass' }, footer: { variant: 'glass' }, 'bento-grid': { variant: 'glass' } }
;(w as any).OPENS = OPEN

/** window.rig({ what, show, more, two, top, tick }) */
export function Rig() {
  const [s, set] = useState<P>({ what: '', show: true, n: 0 })
  w.rig = (o: P) => set((x) => ({ ...x, ...o }))
  w.t0 ??= Date.now()
  useEffect(() => {
    if (!s.tick) return
    const t = setInterval(() => set((x) => ({ ...x, n: x.n + 1 })), 100)
    return () => clearInterval(t)
  }, [s.tick])
  const one = s.what && s.show ? KIT[s.what]({ ...s.more }) : null
  return (
    <div className="p-10 text-neutral-900 dark:text-white" data-n={s.n}>
      <button id="before">Before</button>
      {s.top && <div style={{ height: s.top }} />}
      <div id="box">{one}</div>
      {s.two && s.show && <div id="box2" className="mt-10">{KIT[s.what]({ ...s.more })}</div>}
      <div style={{ height: s.under ?? 1200 }} />
    </div>
  )
}
/** In what goes away and comes back: `how` is hidden (display: none), activity (React's own), or a dialog/sheet. */
export function Holds() {
  const [s, set] = useState<P>({ what: '', more: {}, how: 'hidden', on: true })
  w.rig = (o: P) => set((x) => ({ ...x, ...o }))
  w.t0 ??= Date.now()
  const one = s.what && <div id="box">{KIT[s.what]({ ...s.more })}</div>
  return <div className="p-10 text-neutral-900 dark:text-white"><button id="before">Before</button>{s.how === 'activity' ? <Activity mode={s.on ? 'visible' : 'hidden'}>{one}</Activity> : <div style={s.on ? undefined : { display: 'none' }}>{one}</div>}<div style={{ height: 1200 }} /></div>
}
export function Asks() { const c = useCookieConsent(); w.cookies = c; return <div>{KIT['cookie-consent']({})}<button onClick={c.ask}>Cookies</button></div> }
