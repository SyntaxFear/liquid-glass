import { useRef, useState } from 'react'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassMap, type GlassMapHandle, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const Logo = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 22 12 12 22 2 12z" /></svg>
const Link = ({ to, ...r }: any) => <a href={to} data-router="" {...r} />
const Foot = (p: any) => {
  const [open, set] = useState(false)
  return (
    <GlassFooter {...p}>
      <GlassFooterBrand href="/home" description="Slow travel, since 2014."><Logo /> Wayfare</GlassFooterBrand>
      <GlassFooterLinks>
        <GlassFooterGroup title="Company"><GlassFooterLink href="#about">About</GlassFooterLink><GlassFooterLink asChild current><Link to="#jobs">Jobs</Link></GlassFooterLink></GlassFooterGroup>
        <GlassFooterGroup title="Places" defaultOpen><GlassFooterLink href="#svaneti">Svaneti</GlassFooterLink><GlassFooterLink href="#bergen">Bergen</GlassFooterLink></GlassFooterGroup>
        <GlassFooterGroup title="Help" open={open} onOpenChange={(o: boolean) => (log('help', o), set(o))}><GlassFooterLink href="#zebra">Zebracorn</GlassFooterLink></GlassFooterGroup>
      </GlassFooterLinks>
      <GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassButton size="sm">English</GlassButton></GlassFooterActions></GlassFooterEnd>
    </GlassFooter>
  )
}
export const FootUsage = () => <div className="flex min-h-dvh flex-col"><main>Short page</main><Foot className="mt-auto" /></div>
export const FootGlass = () => <div className="p-4" style={{ background: 'linear-gradient(120deg,#0a84ff,#30d158 60%,#ff9f0a)' }}><Foot variant="glass" /></div>
export const FootLine = () => <><main>app</main><GlassFooter><GlassFooterEnd>© 2026 Wayfare</GlassFooterEnd></GlassFooter></>

const places: (GlassMapPlace & { id: string })[] = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
]
const tile = ({ z, x, y, dark }: any) => { (w().asked ??= new Set()).add(`${z}/${x}/${y}/${dark}`); return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${dark ? '#223' : (x + y) % 2 ? '#cfe6c3' : '#a9d3ec'}"/><text x="20" y="60" font-size="24">${z}/${x}/${y}</text></svg>`)}` }
export const MapUsage = () => <div><div className="h-10">top</div><GlassMap aria-label="Our shops" tiles={tile} attribution={<a href="https://example.com/copyright">© Example Maps</a>} places={places} onSelectedChange={(id) => log('sel', id)} onValueChange={() => log('v')} onValueCommit={(v) => log('commit', v)} className="h-96" /><div className="h-[1500px]" /></div>
export const MapView = () => {
  const map = useRef<GlassMapHandle>(null), [view, setView] = useState({ lat: 41.7, lng: 44.8, zoom: 13 }), [sel, setSel] = useState<string | null>(null), [fixed, setFixed] = useState(false)
  w().view = view; w().sel = sel
  return <div className="space-y-2"><div className="flex flex-wrap gap-2"><GlassButton onClick={() => map.current?.goTo({ lat: 48.2, lng: 16.37, zoom: 11 })}>Vienna</GlassButton><GlassButton onClick={() => map.current?.fit(['old-town', 'station'])}>Both</GlassButton><GlassButton onClick={() => map.current?.fit()}>All</GlassButton><GlassButton onClick={() => setView({ lat: 0, lng: 0, zoom: 3 })}>Zero</GlassButton><GlassButton onClick={() => setSel('station')}>Choose</GlassButton><GlassButton onClick={() => setFixed((f) => !f)}>Fix</GlassButton></div>
    <GlassMap ref={map} aria-label="M" value={view} onValueChange={setView} tiles={tile} minZoom={2} maxZoom={16} maxTileZoom={12} selected={sel} onSelectedChange={setSel} fixed={fixed} labels={{ zoomIn: 'Näher', close: 'Zu' }} actions={<GlassButtonGroupItem aria-label="Home" onClick={() => log('home')}>H</GlassButtonGroupItem>}
      places={[...places, { lat: 41.7216, lng: 44.799, label: 'Kiosk', color: '#c81e2a', icon: 'K', id: 'kiosk' }]} shapes={[{ points: [[41.69, 44.79], [41.72, 44.81]], label: 'The way', width: 8, color: 'red' }, { kind: 'area', points: [[41.7, 44.79], [41.71, 44.79], [41.71, 44.8]], label: 'Park' }]} /></div>
}
export const MapPlain = () => <GlassMap aria-label="Walk" shapes={[{ points: [[38.22, -33], [38.18, -32.98]], label: 'The walk' }]} places={[{ label: 'Start', lat: 38.22, lng: -33, detail: 'x' }]} />
