import { useEffect, useState } from 'react'
import { GlassMap, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const tile = ({ z, x, y, dark }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#26282c' : (x + y) % 2 ? '#dfe9d6' : '#f3f1ec'}" d="M0 0h256v256H0z"/><path stroke="${dark ? '#4a4e57' : '#fbd98a'}" stroke-width="12" d="M0 90H256M130 0V256"/><text x="20" y="40">${z}/${x}/${y}</text></svg>`)}`
// A parcel on its way: the van moves each half second, its card is open, somebody looks elsewhere and comes back
export const Courier = () => { const [n, setN] = useState(0), [sel, setSel] = useState<string | null>('van'); useEffect(() => { const t = setInterval(() => setN((x) => x + 1), 400); return () => clearInterval(t) }, []); useEffect(() => { log('sel', sel) }, [sel])
  return <main className="p-4"><GlassMap aria-label="Your parcel" tiles={tile} defaultValue={{ lat: 41.7, lng: 44.8, zoom: 14 }} places={[{ id: 'home', label: 'Home', lat: 41.705, lng: 44.815 }, { id: 'van', label: 'Van 7', lat: 41.7 + n * 0.0001, lng: 44.8 + n * 0.0002, detail: `${20 - Math.floor(n / 4)} minutes` }]} selected={sel} onSelectedChange={setSel} onValueCommit={(v) => log('rest', v)} className="h-96" /></main> }
// A drone over a map: the stick flies the map
export const Drone = () => { const [v, setV] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 14 }); useEffect(() => { (window as any).v = v }, [v])
  return <main className="p-4"><GlassMap aria-label="Below" tiles={tile} value={v} onValueChange={setV} places={[{ id: 'a', label: 'Base', lat: 41.7, lng: 44.8 }]} className="h-80" /><GlassJoystick className="mt-3" label="Fly" onHold={({ x, y }, s) => setV((o) => ({ ...o, lng: o.lng + x * 0.02 * s, lat: o.lat + y * 0.02 * s }))} /></main> }
export const Bills = () => <main className="p-4"><GlassDialog><GlassDialogTrigger asChild><GlassButton>Bills</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Bills</GlassDialogTitle><GlassDownloadButton label="Export the year" filename="year.csv" onDownload={async ({ signal }) => { signal.addEventListener('abort', () => log('abort')); await new Promise((r) => setTimeout(r, 1200)); return new Blob(['x']) }} onDownloaded={() => log('done')} /></GlassDialogContent></GlassDialog></main>
// Changed his mind on the country, twice; the whole form emptied by the page
export const Abroad = () => { const [a, setA] = useState<Partial<GlassAddress> | null>({ country: 'US', line1: '1 Main St', city: 'Reno', region: 'NV', postalCode: '89501' }); return <main className="max-w-xl p-4"><GlassAddressInput legend="Where" value={a} onValueChange={setA} suggested={['US', 'IE', 'JP']} /><button data-clear="" onClick={() => setA(null)}>Clear</button><output data-a="">{JSON.stringify(a)}</output></main> }
// A taxi that is followed: the map's middle is the taxi, told five times a second
export const Taxi = () => { const [n, setN] = useState(0); useEffect(() => { const t = setInterval(() => setN((x) => x + 1), 200); return () => clearInterval(t) }, []); const at = { lat: 41.7, lng: 44.8 + n * 0.0002 }
  return <main className="p-4"><GlassMap aria-label="Taxi" tiles={tile} value={{ ...at, zoom: 15 }} places={[{ id: 'taxi', label: 'Taxi', ...at }]} className="h-80" /></main> }
