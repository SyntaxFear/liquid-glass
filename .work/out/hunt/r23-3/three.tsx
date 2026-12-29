import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const w = globalThis as any
const X = 'Donaudampfschifffahrtsgesellschaftskapitänswitwenrentenantragsformular'
export function Long() {
  return <div className="flex w-60 flex-col gap-4">
    <GlassFontPicker aria-label="Schrift" fonts={[X, 'Inter']} defaultValue={X} />
    <GlassShortcutRecorder aria-label="Kurzbefehl" placeholder={X} />
    <GlassStopwatch className="w-full" startLabel="Zeitmessung beginnen" stopLabel="Zeitmessung anhalten" lapLabel="Zwischenzeit nehmen" resetLabel="Zurücksetzen" defaultLaps={[1000, 2000, 3000]} lapName={(l) => `Zwischenzeitmessung ${l}`} fastestLabel="Schnellste" slowestLabel="Langsamste" />
    <GlassUserMenu details user={{ name: X, email: `${X}@example.com` }}><GlassMenuItem>Aus</GlassMenuItem></GlassUserMenu>
    <GlassFollowButton label="Benachrichtigungen abonnieren" pressedLabel="Benachrichtigungen abonniert" undoLabel="Abbestellen" className="max-w-full" />
    <GlassSpotlightCard className="p-4 wrap-anywhere">{X}</GlassSpotlightCard>
    <GlassTicket title={X} description={X} details={[{ label: X, value: X }, { label: 'Tor', value: '3' }]} code="x" number={X} />
    <GlassResultPage size="md" title={X} actions={<><GlassResultPageAction>Zu meinen Buchungen gehen</GlassResultPageAction><GlassResultPageAction variant="quiet">Rechnung herunterladen</GlassResultPageAction></>}>{X}</GlassResultPage>
    <GlassActivityFeed items={[{ id: '1', people: [{ name: X }, { name: '山田太郎' }], action: X, time: Date.now(), body: X, unread: true }]} />
    <GlassMap className="h-60" places={[{ lat: 41, lng: 44, label: X, detail: X, id: 'a' }]} defaultSelected="a" attribution={X} />
    <GlassSeatPicker aria-label="Sitze" stage={X} freeLabel={X} rows={[{ label: 'Reihe 1', seats: ['1', '2'] }]} />
  </div>
}
export function MapFit() {
  const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref }, [])
  return <GlassMap ref={ref} onValueCommit={(v) => { w.v = v }} aria-label="Shops" className="h-80 w-full" places={[{ label: 'A', lat: 41.6, lng: 44.6 }, { label: 'B', lat: 41.8, lng: 45 }]} />
}
export function MapGrow() {
  const [h, set] = useState(0); useEffect(() => { let n = 0; const t = setInterval(() => { n += 20; set(Math.min(n, 400)); if (n >= 400) clearInterval(t) }, 16); return () => clearInterval(t) }, [])
  return <div style={{ height: h, width: 500 }}><MapFull /></div>
}
export function MapFull() { const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref }, []); return <GlassMap ref={ref} onValueCommit={(v) => { w.v = v }} aria-label="Shops" className="h-full w-full" places={[{ label: 'A', lat: 41.6, lng: 44.6 }, { label: 'B', lat: 41.8, lng: 45 }]} /> }
export function MapFull400() { return <div style={{ height: 400, width: 500 }}><MapFull /></div> }
export function Idle() {
  const [l, set] = useState(false); useEffect(() => { w.lock = set }, [])
  return <div className="p-4 ps-60"><input id="in" /><GlassUserMenu user={{ name: 'Ana' }}><GlassMenuItem>One</GlassMenuItem></GlassUserMenu><GlassLockScreen locked={l} onLockedChange={set} /></div>
}
export function Count() {
  const [n, set] = useState(5); useEffect(() => { const t = setInterval(() => set((n) => Math.max(0, n - 1)), 300); return () => clearInterval(t) }, [])
  return <GlassResultPage title="Paid">Back to the shop in {n} s</GlassResultPage>
}
export function SpotTouch() { return <div style={{ height: 3000 }}><GlassSpotlightGroup className="grid gap-3">{[1, 2, 3, 4].map((i) => <GlassSpotlightCard key={i} variant="glass" className="h-40 p-5">Card</GlassSpotlightCard>)}</GlassSpotlightGroup></div> }
export function MapRandom() {
  const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, [])
  const svg = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="250" height="250" fill="tan"/></svg>'
  return <GlassMap className="h-80 w-96" data-n={n} tiles={({ z, x, y }) => `${svg}#${'abc'[Math.floor(Math.random() * 3)]}${z}${x}${y}`} />
}
