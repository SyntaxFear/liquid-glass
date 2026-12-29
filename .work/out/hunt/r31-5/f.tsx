import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage , GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassMap, type GlassMapHandle, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const tile = ({ z, x, y, dark }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#26282c' : (x + y) % 2 ? '#dfe9d6' : '#f3f1ec'}" d="M0 0h256v256H0z"/><path stroke="${dark ? '#4a4e57' : '#fbd98a'}" stroke-width="12" d="M0 90H256M130 0V256"/><text x="20" y="40">${z}/${x}/${y}</text></svg>`)}`
const S = [['dentist', 'Dr. Ito, dentist', 52.52, 13.405], ['ped', 'Kinderarzt Weiss', 52.531, 13.385], ['eye', 'Eye Clinic', 52.49, 13.43], ['skin', 'Skin and More', 52.505, 13.33], ['late', 'Night Pharmacy', 52.55, 13.45]].map(([id, label, lat, lng]) => ({ id, label, lat, lng, detail: 'Open today' })) as any[]
// A finder of doctors: words filter the list and the map; a parent on a phone goes between list and map
export const Finder = () => { const [q, setQ] = useState(''), [sel, setSel] = useState<string | null>(null), [view, setView] = useState('map'), map = useRef<GlassMapHandle>(null); const found = S.filter((s) => s.label.toLowerCase().includes(q.toLowerCase()))
  useEffect(() => { log('sel', sel) }, [sel]); useEffect(() => { if (found.length) map.current?.fit(found.map((f) => f.id)) }, [q])
  return <main className="flex flex-col gap-3 p-4"><GlassInput aria-label="Search" value={q} onChange={(e: any) => setQ(e.target.value)} /><div className="sm:hidden"><GlassTabs aria-label="View" value={view} onValueChange={setView as any} options={[{ value: 'list', label: 'List' }, { value: 'map', label: 'Map' }]} /></div>
    <div className="flex gap-3"><ul className={`w-60 shrink-0 ${view === 'list' ? '' : 'max-sm:hidden'}`}>{found.map((f) => <li key={f.id}><GlassSoftButton data-pick={f.id} onClick={() => { setSel(f.id); setView('map') }}>{f.label}</GlassSoftButton></li>)}</ul>
    <div className={`min-w-0 flex-1 ${view === 'map' ? '' : 'max-sm:hidden'}`}><GlassMap ref={map} aria-label="Doctors" tiles={tile} places={found} selected={sel} onSelectedChange={setSel} actions={<GlassButtonGroupItem aria-label="Where I am" onClick={() => map.current?.goTo({ lat: 52.5, lng: 13.4, zoom: 14 })}>o</GlassButtonGroupItem>} className="h-96" /></div></div></main> }
// Somebody plans a walk: each press on "Here" sets a pin where the map looks; back to the start; the last one off
export const Walk = () => { const HOME = { lat: 41.7, lng: 44.8, zoom: 13 }, [view, setView] = useState<GlassMapView>(HOME), [stops, setStops] = useState<any[]>([]); useEffect(() => { (window as any).view = view; (window as any).stops = stops }, [view, stops])
  return <main className="flex flex-col gap-3 p-4"><GlassMap aria-label="Walk" tiles={tile} value={view} onValueChange={setView} cluster={false} places={stops} shapes={[{ points: stops.map((s) => [s.lat, s.lng]) as any, color: '#0088ff', width: 4 }]} className="h-80" /><div className="flex gap-2"><GlassSoftButton data-here="" onClick={() => setStops((s) => [...s, { id: 's' + s.length, label: `Stop ${s.length + 1}`, lat: view.lat, lng: view.lng }])}>Here</GlassSoftButton><GlassSoftButton data-last="" onClick={() => setStops((s) => s.slice(0, -1))}>Take off</GlassSoftButton><GlassSoftButton data-home="" onClick={() => setView(HOME)}>Home</GlassSoftButton></div></main> }
// A little game and a camera on a stand
export const Game = () => { const at = useRef({ x: 100, y: 60 }), dot = useRef<HTMLDivElement>(null), [cell, setCell] = useState([0, 0]), [on, setOn] = useState(true), [flip, setFlip] = useState(false)
  return <main className="p-4"><div className="h-[300px]">Above</div><div className="relative h-40 w-full bg-black/10"><div ref={dot} data-dot="" className="absolute size-4 bg-red-500" /></div><p data-cell="">{cell.join()}</p>
    <div className="flex justify-between"><GlassJoystick label="Move" disabled={!on} onHold={({ x, y }, s) => { at.current.x += x * 100 * s; at.current.y -= (flip ? -1 : 1) * y * 100 * s; dot.current!.style.translate = `${at.current.x}px ${at.current.y}px`; (window as any).at = { ...at.current } }} onValueChange={(v) => log('v', v.x, v.y)} /><GlassJoystick label="Step" directions={4} deadZone={0.5} onValueChange={({ x, y }) => (x || y) && setCell((c) => [c[0] + Math.sign(Math.round(x)), c[1] + Math.sign(Math.round(y))])} /></div>
    <GlassSoftButton data-pause="" onClick={() => setOn(!on)}>Pause</GlassSoftButton><GlassSoftButton data-flip="" onClick={() => setFlip(!flip)}>Flip</GlassSoftButton><div className="h-[900px]" /></main> }
// A shop: a kept address or a new one, the bill to another, a street that is found and put right by hand
const BOOK: Record<string, GlassAddress> = { home: { country: 'US', line1: '12 Oak Street', line2: 'Apt 4', city: 'Austin', region: 'TX', postalCode: '78701' }, mum: { country: 'DE', line1: 'Lindenweg 3', line2: '', city: 'Köln', region: '', postalCode: '50667' } }
const REG = { US: [{ value: 'TX', label: 'Texas' }, { value: 'NY', label: 'New York' }, { value: 'CA', label: 'California' }] }
export const Shop = () => { const [ship, setShip] = useState<Partial<GlassAddress>>({ country: 'US' }), [other, setOther] = useState(false), [sent, setSent] = useState('')
  const load = async (q: string) => { await wait(150); return [{ value: 'a', label: '500 Congress Avenue', description: 'Austin, TX 78701', address: { country: 'US', line1: '500 Congress Avenue', city: 'Austin', region: 'Texas', postalCode: '78701' } }, { value: 'b', label: '500 Madison Avenue', description: 'New York, NY 10022', address: { country: 'US', line1: '500 Madison Avenue', city: 'New York', region: 'NY', postalCode: '10022' } }].filter((o) => o.label.toLowerCase().startsWith(q.toLowerCase())) }
  return <main className="max-w-xl p-4"><div className="flex gap-2">{Object.keys(BOOK).map((k) => <GlassSoftButton key={k} onClick={() => setShip(BOOK[k])}>{k}</GlassSoftButton>)}<GlassSoftButton onClick={() => setShip({ country: 'US' })}>new</GlassSoftButton></div>
    <GlassForm onSubmit={async (v: any) => { await wait(200); log('submit'); setSent(JSON.stringify(Object.entries(v).filter(([, x]) => x))) }}><GlassAddressInput legend="Ship to" name="ship" required value={ship} onValueChange={setShip} loadOptions={load} regions={REG} suggested={['US', 'DE']} />
    <label><input type="checkbox" data-other="" checked={other} onChange={(e) => setOther(e.target.checked)} />Bill to another address</label>{other && <GlassAddressInput legend="Bill to" name="bill" required defaultValue={{ country: ship.country ?? null }} regions={REG} autoComplete="billing" />}
    <GlassFormMessage /><GlassFormSubmit>Pay</GlassFormSubmit></GlassForm><output data-sent="">{sent}</output></main> }
// Receipts of a year: one after the other, two at once, one stopped, one that fails and is tried again; the list filtered meanwhile
export const Receipts = () => { const [only, setOnly] = useState(false), n = useRef(0); const rows = ['January', 'February', 'March', 'April']
  const make = (m: string) => async ({ signal, progress }: any) => { log('start', m); for (let i = 1; i <= 8; i++) { await wait(100); signal.throwIfAborted(); progress(i / 8) } if (m === 'March' && !n.current++) throw new Error('no'); return new Blob([m], { type: 'text/plain' }) }
  return <main className="max-w-md p-4"><GlassSoftButton data-only="" onClick={() => setOnly(!only)}>Only unpaid</GlassSoftButton><GlassPanel className="mt-3 p-4">{rows.filter((m) => !only || m > 'J').map((m) => <div key={m} data-m={m} className="flex items-center justify-between py-1"><span>{m}</span><GlassDownloadButton variant="soft" iconOnly label={`Download ${m}`} filename={`${m}.txt`} onDownload={make(m)} onDownloaded={() => log('done', m)} onDownloadError={() => log('error', m)} /></div>)}</GlassPanel><GlassDownloadButton className="mt-3" label="All of 2026" resetAfter={1500} filename="all.txt" onDownload={make('all')} /></main> }
// A garage: a plate by its country, a frame number; written, put right, kept and opened again
const M: Record<string, string> = { FR: '@@-###-@@', NL: '##-@@@-#', GE: '@@-###-@@' }
export const Garage = () => { const [land, setLand] = useState('FR'), [plate, setPlate] = useState(''), [done, setDone] = useState(false), [kept, setKept] = useState<string[]>([]), [vin, setVin] = useState<string | undefined>('')
  useEffect(() => { const t = setTimeout(() => setVin('1hgcm82633a004352'), 300); return () => clearTimeout(t) }, [])
  return <main className="flex max-w-sm flex-col gap-3 p-4"><select data-land="" value={land} onChange={(e) => setLand(e.target.value)}>{Object.keys(M).map((k) => <option key={k}>{k}</option>)}</select>
    <form onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))); setKept((k) => [...k, plate]); setPlate('') }} className="flex flex-col gap-3"><GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask={M[land]} uppercase required value={plate} onValueChange={(v, { complete }) => { setPlate(v); setDone(complete) }} className="w-full" /><GlassFieldError /></GlassField>
    <GlassField name="vin"><GlassFieldLabel>Frame number</GlassFieldLabel><GlassMaskedInput mask="***-******-********" uppercase value={vin} onValueChange={(v) => setVin(v)} className="w-full" /></GlassField><GlassButton type="submit">{done ? 'Keep' : 'Keep…'}</GlassButton></form>
    <ul>{kept.map((k) => <li key={k}><GlassSoftButton onClick={() => setPlate(k)}>{maskText(M[land], k)}</GlassSoftButton></li>)}</ul></main> }
export const unused = { useMemo }
