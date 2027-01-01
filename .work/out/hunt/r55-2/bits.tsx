// What no app had: each in the place where it is likely next to stand.
import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const pic = (c: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 120 80"><path fill="${c}" d="M0 0h120v80H0z"/></svg>`)
// German, a museum shop's page: every word handed over
export function German() {
  const [hand, setHand] = useState(false)
  return <div className="flex max-w-3xl flex-col gap-4"><GlassTicket title="Lange Nacht der Museen" description="Naturkundemuseum, Haupteingang" status={hand ? 'used' : 'valid'} details={[{ label: 'Einlass', value: '18:30' }, { label: 'Personen', value: 2 }, { label: 'Name', value: 'Annegret Schulze-Wartenberg' }]} code="https://m.example/4" number="LN-4" labels={{ used: 'Eingelöst', expired: 'Abgelaufen', cancelled: 'Storniert', code: 'Ticketcode', number: 'Ticketnummer' }} />
    <GlassCoupon offer="Versandkostenfrei" title="Ab 40 Euro Bestellwert" code="VERSAND" expires="2099-09-30" applyLabel="Einlösen" pendingLabel="Wird geprüft" successLabel="Eingelöst" errorLabel="Ungültig" expiresLabel={(d) => `Gültig bis ${d}`} copyLabel="Kopieren" copiedLabel="Kopiert" onApply={() => new Promise((r) => setTimeout(r, 300))} />
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3"><GlassProductCard title="Dinosaurierskelett-Bausatz" description="Aus Birkensperrholz" price={1249.9} originalPrice={1499} currency="EUR" media={<img src={pic('#d9a441')} alt="" />} badge="Neuheit" rating={4.5} ratingCount={1290} addLabel="In den Warenkorb" pendingLabel="Wird hinzugefügt" successLabel="Hinzugefügt" errorLabel="Fehlgeschlagen" onAdd={() => new Promise((r) => setTimeout(r, 500))} /><GlassProductCard title="Lupe" price={12} currency="EUR" media={<img src={pic('#2f6f8f')} alt="" />} soldOut soldOutLabel="Ausverkauft" addLabel="In den Warenkorb" onAdd={() => {}} /></div>
    <GlassPoll question="Was sollen wir als Nächstes zeigen?" options={[{ value: 'a', label: 'Tiefseeungeheuer', votes: 1200 }, { value: 'b', label: 'Schmetterlinge', votes: 340 }]} votesLabel={(n) => `${n.toLocaleString('de')} Stimmen`} resultsLabel="Ergebnis" note="Noch 2 Tage" />
    <GlassStorageMeter label="Depotfläche" max={2000} format={(v) => `${v.toLocaleString('de')} m²`} valueLabel={(a, b) => `${a} von ${b}`} freeLabel="Frei" data={[{ label: 'Wirbeltierpräparate', value: 900 }, { label: 'Insektenkästen', value: 420 }]} />
    <GlassTreemap aria-label="Sammlung" height={220} data={[{ label: 'Insekten', value: 5200000 }, { label: 'Säugetiere', value: 310000 }, { label: 'Vögel', value: 205000 }]} ofAllLabel="Von allen" valueLabel="Stücke" /><GlassButton onClick={() => setHand(!hand)}>Entwerten</GlassButton></div>
}
// A sensor table: gauges and coupons in cells, live
export function Table() {
  const [t, setT] = useState(0); useEffect(() => { const i = setInterval(() => setT((n) => n + 1), 400); return () => clearInterval(i) }, [])
  return <div className="max-w-2xl"><table className="w-full"><tbody>{['Pool', 'Sauna', 'Foyer'].map((n, i) => <tr key={n}><td>{n}</td><td><GlassGauge size="sm" tube={false} aria-label={n} value={i === 2 ? null : 20 + ((t * 7 + i * 30) % 80)} format={(v) => `${v}°`} /></td><td><GlassStorageMeter size="sm" tube={false} legend={false} aria-label={`${n}, lockers`} max={40} data={[{ label: 'taken', value: (t + i * 9) % 40 }]} format={String} /></td><td><GlassAnalogClock size="sm" variant="bare" at={1.78e12 + t * 6e5} timeZone="UTC" aria-label={`${n}, next clean`} /></td></tr>)}</tbody></table></div>
}
// A poll whose answers come late, an answer added by a visitor, a pad of a light that a list sets while it is held
export function Late() {
  const [o, setO] = useState<{ value: string; label: string; votes: number }[]>([]), [l, setL] = useState({ x: 50, y: 50 }), [n, setN] = useState(0), [docks, setDocks] = useState(['a', 'b'])
  useEffect(() => { const t = setTimeout(() => setO([{ value: 'a', label: 'Lanes', votes: 4 }, { value: 'b', label: 'Play hour', votes: 9 }]), 700); return () => clearTimeout(t) }, [])
  useEffect(() => { const i = setInterval(() => setN((x) => x + 1), 120); return () => clearInterval(i) }, [])
  return <div className="flex max-w-md flex-col gap-4"><GlassPoll question="What is the big pool for on Friday?" defaultValue="b" options={o} onValueChange={(v) => say('vote', v)} /><GlassButton onClick={() => setO((x) => [...x, { value: 'c' + x.length, label: 'Water polo ' + x.length, votes: 0 }])}>Add an answer</GlassButton>
    <GlassXYPad aria-label="Lamp" value={l} onValueChange={setL} onValueCommit={(v) => say('let go', v)} x={{ label: 'Across', format: (v) => `${v} (${n % 10})` }} /><div className="pt-10"><GlassDock aria-label="Open files">{docks.map((d) => <GlassDockItem key={d} label={`File ${d}`} icon={<b>{d}</b>} running onSelect={() => setDocks((x) => x.filter((y) => y !== d))} />)}<GlassDockItem label="New" icon={<b>+</b>} onSelect={() => setDocks((x) => [...x, String.fromCharCode(97 + n % 26)])} /></GlassDock></div></div>
}
// A win in a dialogless game: thrown three times quickly, and out of a hotspot on a picture
export function Win() {
  const [n, setN] = useState(0), [open, setOpen] = useState(false)
  return <div className="max-w-md"><GlassConfetti active={n > 0 && n % 3 === 0} onEnd={() => say('end')}><GlassHotspots aria-label="Find the coin"><img src={pic('#0f766e')} width={1200} height={800} alt="Water" className="h-auto w-full" /><GlassHotspot x={2} y={3} label="Corner" open={open} onOpenChange={setOpen}><GlassPopoverTitle>Here it is</GlassPopoverTitle><GlassButton onClick={() => { setN(n + 1); setOpen(false) }}>Take it</GlassButton></GlassHotspot><GlassHotspot x={98} y={97} label="Far corner" mark={n} onClick={() => setN(n + 1)} /></GlassHotspots></GlassConfetti><p role="status">{n} found</p></div>
}
