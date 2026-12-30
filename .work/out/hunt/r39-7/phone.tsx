import { useEffect, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AirplaneModeIcon, BluetoothIcon, Camera01Icon, CellularNetworkIcon, FlashlightIcon, Moon02Icon, Sun03Icon, VolumeHighIcon, Wifi01Icon } from '@hugeicons/core-free-icons'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const w = window as any
export function useScreen(first: any) {
  const [s, set] = useState<any>(() => w.S ?? first)
  const put = (x: any) => set((was: any) => ({ ...was, ...(typeof x === 'function' ? x(was) : x) }))
  useEffect(() => { w.S = s; w.put = put }, [s])
  return [s, put] as const
}
const bay = (sky: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200" preserveAspectRatio="none"><path fill="${sky}" d="M0 0h100v200H0z"/><path fill="#f9cba0" d="M0 60h100v60H0z"/><circle cx="70" cy="84" r="11" fill="#fff1c9"/><path fill="#b0607a" d="m0 112 20-22 14 12 18-20 22 26 12-10 14 14v24H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/><path fill="#3f86a6" d="M0 134h100v5H0zm0 20h100v5H0zm0 22h100v5H0z"/></svg>`)}`
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
export const SONGS = ['Night Tram', 'Rain on Rustaveli', 'The Long Way Home Along the River', 'Lamps Go On', 'Salt'].map((title, i) => ({ id: 's' + i, title, artist: i < 3 ? 'Loma & Co' : 'The Harbour Clerks', src: quiet(3 + i), duration: 3 + i, cover: <svg viewBox="0 0 64 64"><path fill={['#24304f', '#2f6f8f', '#8f5f7d', '#3c2f55', '#dfe9e6'][i]} d="M0 0h64v64H0z" /><circle cx="42" cy="22" r="11" fill="#f7c873" /></svg> }))
const I = (icon: any) => <HugeiconsIcon icon={icon} />

/** A phone's page: battery at the top, controls, music, a clock that turns; Lock at the foot. */
export const Phone = () => {
  const [s, put] = useScreen({ locked: false, sky: '#f6b38b', plane: false, wifi: true, blue: false, bright: 64, loud: 40, focus: true, song: null, ids: null, charge: 84, charging: false, note: false, flipped: false, tab: 'home', from: 4, at: '2026-12-29T09:59Z' })
  useEffect(() => { if (!s.ids) { const t = setTimeout(() => put({ ids: ['s0', 's1', 's2', 's3'] }), 600); return () => clearTimeout(t) } }, [s.ids])
  const tracks = SONGS.filter((x) => s.ids?.includes(x.id))
  return <main className="relative isolate min-h-screen p-5 text-white">
    <img alt="" src={bay(s.sky)} className="absolute inset-0 -z-10 size-full" />
    <header className="mb-4 flex items-center justify-between"><GlassTabs aria-label="Page" value={s.tab} onValueChange={(tab: string) => put({ tab })} options={[{ value: 'home', label: 'Home' }, { value: 'music', label: 'Music' }]} /><GlassCard className="rounded-full px-3 py-2"><GlassBattery value={s.charge} charging={s.charging} aria-label="Phone" /></GlassCard></header>
    {s.note && <GlassAlert title="The night boat is late" className="mb-4">It leaves at seven.</GlassAlert>}
    <div className="flex flex-wrap items-start gap-5">
      {s.tab === 'home' && <>
        <GlassControlCenter variant="glass" aria-label="Controls">
          <GlassControlGroup label="Connections">
            <GlassControlToggle label="Aeroplane mode" tone="orange" icon={I(AirplaneModeIcon)} pressed={s.plane} onPressedChange={(plane) => put(plane ? { plane, wifi: false, blue: false } : { plane })} />
            <GlassControlToggle label="Mobile data" tone="green" icon={I(CellularNetworkIcon)} pressed={!s.plane} disabled={s.plane} />
            <GlassControlToggle label="Wi-Fi" icon={I(Wifi01Icon)} pressed={s.wifi} onPressedChange={(wifi) => put({ wifi })} />
            <GlassControlToggle label="Bluetooth" icon={I(BluetoothIcon)} pressed={s.blue} onPressedChange={(blue) => put({ blue })} />
          </GlassControlGroup>
          <GlassControlSlider label="Brightness" icon={I(Sun03Icon)} value={s.bright} onValueChange={(bright) => put({ bright })} />
          <GlassControlSlider label="Volume" icon={I(VolumeHighIcon)} value={s.loud} onValueChange={(loud) => put({ loud })} />
          <GlassControlToggle columns={2} label="Focus" description={s.focus ? 'Until 6 pm' : 'Off'} icon={I(Moon02Icon)} pressed={s.focus} onPressedChange={(focus) => put({ focus })} />
          <GlassControlToggle label="Torch" icon={I(FlashlightIcon)} pressed={!!s.torch} onPressedChange={(torch) => put({ torch })} />
          <GlassControlButton label="Camera" icon={I(Camera01Icon)} onClick={() => put({ sky: s.sky === '#f6b38b' ? '#0b1733' : '#f6b38b' })} />
          <GlassControlTile label="Battery"><GlassBattery value={s.charge} charging={s.charging} label="This phone" /></GlassControlTile>
        </GlassControlCenter>
        <GlassFlipCard aria-label="Clock" className="w-64 p-5" flipped={s.flipped} onFlippedChange={(flipped) => put({ flipped })} front={<GlassFlipClock at={s.at} timeZone="Asia/Tbilisi" hour12={false} label="Tbilisi" size="sm" />} back={<GlassFlipClock at={s.at} timeZone="Asia/Tokyo" hour12={false} label="Tokyo" size="sm" />} />
        <GlassCard className="flex gap-6 p-5"><GlassBattery size="lg" value={s.charge} charging={s.charging} label="Phone" /></GlassCard>
      </>}
      {s.tab === 'music' && <GlassPlaylist tracks={tracks} value={s.song} onValueChange={(song) => put({ song })} className="w-[min(22rem,100%)]" trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => put((was: any) => ({ ids: was.ids.filter((x: string) => x !== id) })) }]} />}
    </div>
    <footer className="mt-5 flex flex-wrap gap-3">
      <GlassButton onClick={() => put({ locked: true })}>Lock</GlassButton>
      <GlassButton onClick={() => put({ charging: !s.charging, charge: s.charging ? 84 : 12 })}>Charge</GlassButton>
      <GlassButton onClick={() => put({ note: !s.note })}>Notice</GlassButton>
      <GlassButton onClick={() => put((was: any) => ({ at: new Date(+new Date(was.at) + 60000).toISOString() }))}>A minute</GlassButton>
      {s.tab === 'music' && <GlassButton onClick={() => put((was: any) => ({ ids: SONGS.map((x) => x.id) }))}>All songs</GlassButton>}
    </footer>
    <GlassLockScreen locked={s.locked} onLockedChange={(locked) => put({ locked })} check={s.code ? (c) => new Promise((r) => setTimeout(() => r(c === '2468'), 500)) : undefined} time={new Date(s.at)} timeZone="Asia/Tbilisi" hour12={false} wallpaper={s.paper ? bay('#7a4f8f') : undefined}>
      <GlassItemGroup><GlassItem media={<GlassAvatar name="Ana Beridze" size="md" aria-hidden />} title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup>
    </GlassLockScreen>
  </main>
}
