import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AirplaneModeIcon, BluetoothIcon, Briefcase01Icon, Call02Icon, Car01Icon, EvChargingIcon, Fan01Icon, Home01Icon, Moon02Icon, MusicNote01Icon, Navigation03Icon, SnowIcon, Sun03Icon, VolumeHighIcon, Wifi01Icon, Door01Icon } from '@hugeicons/core-free-icons'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const real = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.muted = true; return real.call(this) }
const I = (icon: any) => <HugeiconsIcon icon={icon} />
function tune(note: number, long: number) { const rate = 8000, size = Math.floor(long * rate), wav = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((w, i) => wav.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128 + 40 * Math.sin((i * note) / 900)); return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })) }
const songs = [['tram', 'Night Tram', 6], ['rain', 'Rain on Rustaveli', 9], ['river', 'The Long Way Home', 7], ['lamps', 'Lamps Go On', 8]] as const
const PLACES: Record<string, any> = {
  Kazbegi: { temperature: -3, condition: 'snow', high: 0, low: -9 }, Batumi: { temperature: 18, condition: 'rain', high: 20, low: 13 }, Tbilisi: { temperature: 24, condition: 'clear', high: 27, low: 15 }, Gudauri: null }
const hours = (t: number, c: string) => Array.from({ length: 8 }, (_, i) => ({ time: `2026-10-16T${String(12 + i).padStart(2, '0')}:00`, temperature: t + (i % 3), condition: c as any, rain: c === 'rain' ? .1 * i : undefined }))
const ask = (place: string, net: boolean) => new Promise<any>((yes, no) => setTimeout(() => net && PLACES[place] ? yes({ ...PLACES[place], hours: hours(PLACES[place].temperature, PLACES[place].condition) }) : no(new Error('offline')), 700))
const car = (turn: number, paint: string, open: boolean) => { const c = Math.cos(turn), w = 60 + 100 * Math.abs(c), s = Math.sin(turn); return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 400 250"><ellipse cx="200" cy="200" rx="${w + 20}" ry="18" fill="#0002"/><rect x="${200 - w}" y="120" width="${2 * w}" height="60" rx="16" fill="${paint}"/><rect x="${200 - w * .6 + s * 8}" y="80" width="${1.2 * w}" height="46" rx="14" fill="${paint}" opacity=".8"/><circle cx="${200 + c * w * .9}" cy="140" r="7" fill="#fff6a8"/><circle cx="${200 - w * .6}" cy="185" r="20" fill="#222"/><circle cx="${200 + w * .6}" cy="185" r="20" fill="#222"/>${open ? `<path d="M${200} 125l${40 * s} -40v50z" fill="${paint}" stroke="#000"/>` : ''}</svg>`)}` }
const PAINT = { Sand: '#d9c08a', Sea: '#2f6f8f', Brick: '#b5452f' }
const TABS = [{ value: 'drive', label: 'Drive', icon: I(Navigation03Icon) }, { value: 'music', label: 'Music', icon: I(MusicNote01Icon) }, { value: 'car', label: 'Car', icon: I(Car01Icon) }]
export function Car() {
  const [tab, setTab] = useState('drive'), [to, setTo] = useState<string | null>(null), [typing, setTyping] = useState(false)
  const [sky, setSky] = useState<any>(null), [bad, setBad] = useState(false), [again, setAgain] = useState(0)
  const [net, setNet] = useState({ plane: false, wifi: true, blue: true }), [vol, setVol] = useState(40), [bright, setBright] = useState(80), [warm, setWarm] = useState(21), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark')
  const [quick, setQuick] = useState(false), [call, setCall] = useState(false), [paint, setPaint] = useState<keyof typeof PAINT>('Sea'), [doors, setDoors] = useState(false), [angle, setAngle] = useState(0)
  const [files, setFiles] = useState<string[]>([]), [ids, setIds] = useState<string[]>(songs.map((s) => s[0])), [song, setSong] = useState<string | null>(null)
  const sound = useRef<HTMLAudioElement>(null)
  useEffect(() => { const all = songs.map((s, i) => tune(40 + i * 9, s[2])); setFiles(all); return () => all.forEach((u) => URL.revokeObjectURL(u)) }, [])
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  useEffect(() => { if (sound.current) sound.current.volume = vol / 100 }, [vol, tab])
  const online = !net.plane && net.wifi
  useEffect(() => { if (!to) return; let on = true; setSky(null); setBad(false); ask(to, online).then((s) => on && setSky(s), () => on && setBad(true)); return () => { on = false } }, [to, again])
  const photos = useMemo(() => Array.from({ length: 36 }, (_, i) => car((i * Math.PI) / 18, PAINT[paint], doors)), [paint, doors])
  const drive = (place: string) => { const was = to; log('to', place); setTo(place); setTyping(false); toast(`On the way to ${place}`, { action: { label: 'Undo', onAction: () => setTo(was) } }) }
  const tracks = ids.map((id) => { const i = songs.findIndex((s) => s[0] === id); return { id, title: songs[i][1], artist: 'Loma & Co', src: files[i] ?? '', duration: songs[i][2] } })
  const cc = <GlassControlCenter variant="bare" aria-label="Quick settings">
    <GlassControlGroup label="Connections">
      <GlassControlToggle label="Aeroplane mode" tone="orange" icon={I(AirplaneModeIcon)} pressed={net.plane} onPressedChange={(p) => setNet(p ? { plane: true, wifi: false, blue: false } : { ...net, plane: false, wifi: true })} />
      <GlassControlToggle label="Wi-Fi" icon={I(Wifi01Icon)} pressed={net.wifi} onPressedChange={(p) => setNet({ ...net, wifi: p })} />
      <GlassControlToggle label="Bluetooth" icon={I(BluetoothIcon)} pressed={net.blue} onPressedChange={(p) => setNet({ ...net, blue: p })} />
      <GlassControlToggle label="Doors" icon={I(Door01Icon)} pressed={doors} onPressedChange={setDoors} />
    </GlassControlGroup>
    <GlassControlSlider label="Brightness" icon={I(Sun03Icon)} value={bright} onValueChange={setBright} min={10} />
    <GlassControlSlider label="Volume" icon={I(VolumeHighIcon)} value={vol} onValueChange={setVol} onValueCommit={(v) => log('vol', v)} />
    <GlassControlToggle columns={2} label="Night" description={night ? 'Dark screen' : 'Light screen'} icon={I(Moon02Icon)} pressed={night} onPressedChange={setNight} />
    <GlassControlButton columns={2} label="Call" description="The garage" icon={I(Call02Icon)} onClick={() => { setQuick(false); setCall(true) }} />
    <GlassControlSlider orientation="horizontal" tone="orange" label="Warmth" icon={I(Fan01Icon)} min={16} max={28} step={1} value={warm} onValueChange={setWarm} format={(v) => `${v} degrees`} />
    <GlassControlTile label="On the air"><p className="px-3 text-sm">{song ? tracks.find((t) => t.id === song)?.title ?? 'Something' : 'Nothing on'}, {warm}°</p></GlassControlTile>
  </GlassControlCenter>
  return <div className="flow-root min-h-screen bg-[#eef1f5] text-neutral-900 dark:bg-[#14161b] dark:text-white" style={{ filter: undefined }}>
    <div className="flex items-center gap-3 px-4 pt-4"><h1 className="text-lg font-semibold">{to ? `To ${to}` : 'Parked'}</h1><span className="ms-auto text-sm">{warm}°</span><GlassButton onClick={() => setQuick(true)}>Quick settings</GlassButton></div>
    <GlassTabBar aria-label="Screens" value={tab} onValueChange={(v: any) => setTab(v)} items={TABS} className="fixed bottom-4 left-1/2 z-10 -translate-x-1/2">
      <GlassTabBarPanel value="drive"><main className="mx-auto grid max-w-5xl gap-5 p-4 pb-28 md:grid-cols-2">
        <div className="grid content-start gap-4">
          <GlassCombobox aria-label="Where to" className="w-full" placeholder="Where to?" inputMode="none" options={Object.keys(PLACES).map((v) => ({ value: v, label: v }))} value={to} onValueChange={(v) => { if (v) drive(v); else { log('to', null); setTo(null) } }} onClick={() => setTyping(true)} onFocus={() => setTyping(true)} />
          {!to ? <GlassEmptyState size="sm" title="No way chosen">Say where, or press the round button.</GlassEmptyState> : bad ? <GlassEmptyState size="sm" kind="offline" title={`No weather for ${to}`} actions={<GlassEmptyStateAction onClick={() => setAgain((n) => n + 1)}>Ask again</GlassEmptyStateAction>} /> : <GlassSkeleton loading={!sky} shape="block" className="min-h-40">{sky && <GlassWeatherCard className="w-full max-w-none" place={to} {...sky} night={night} note="Just now" />}</GlassSkeleton>}
        </div>
        <div className="grid content-start gap-4">
          <GlassStopwatch aria-label="On the road" className="w-full" precision={0} startLabel="Drive" stopLabel="Rest" lapLabel="Stage" />
          {typing && <div className="grid gap-2"><GlassVirtualKeyboard size="sm" className="w-full" labels={{ enter: 'go' }} /><GlassSoftButton onClick={() => setTyping(false)}>Put the keyboard away</GlassSoftButton></div>}
        </div>
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="music"><main className="mx-auto max-w-md p-4 pb-28"><GlassPlaylist ref={sound} className="w-full" title="For the road" tracks={tracks} value={song} onValueChange={(v) => { log('song', v); setSong(v) }} trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => { const was = ids; setIds(ids.filter((x) => x !== id)); toast('Taken off', { action: { label: 'Undo', onAction: () => setIds(was) } }) } }]} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="car"><main className="mx-auto max-w-lg p-4 pb-28"><GlassPanel className="grid gap-4 p-4">
        <GlassViewer360 alt="Your car" images={photos} ratio={8 / 5} autoPlay duration={10} value={angle} onValueChange={setAngle} onValueCommit={(v) => log('angle', v)} />
        <div className="flex flex-wrap justify-center gap-2">{[['Front', 0], ['Side', 90], ['Back', 180]].map(([n, a]) => <GlassSoftButton key={n} aria-pressed={angle === a} onClick={() => setAngle(a as number)}>{n}</GlassSoftButton>)}</div>
        <div className="flex flex-wrap items-center gap-3"><GlassSelect label="Paint" value={paint} onValueChange={(v) => v && setPaint(v as any)} options={Object.keys(PAINT).map((v) => ({ value: v, label: v }))} /><GlassSoftButton aria-pressed={doors} onClick={() => setDoors(!doors)}>{doors ? 'Shut the doors' : 'Open the doors'}</GlassSoftButton></div>
      </GlassPanel></main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassRadialMenu label="Drive to" className="fixed right-4 bottom-24 z-20" icon={I(Navigation03Icon)} items={[{ label: 'Home', icon: I(Home01Icon), onSelect: () => drive('Tbilisi') }, { label: 'Work', icon: I(Briefcase01Icon), onSelect: () => drive('Batumi') }, { label: 'Charge', icon: I(EvChargingIcon), onSelect: () => drive('Gudauri') }, { label: 'Snow', icon: I(SnowIcon), onSelect: () => drive('Kazbegi') }, { label: 'Call', icon: I(Call02Icon), disabled: !net.blue, onSelect: () => setCall(true) }]} />
    <GlassSheet side="top" open={quick} onOpenChange={setQuick}><GlassSheetContent><GlassSheetTitle>Quick settings</GlassSheetTitle><GlassSheetBody>{cc}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={call} onOpenChange={setCall}><GlassDialogContent><GlassDialogTitle>Call the garage?</GlassDialogTitle><GlassDialogDescription>They open at nine.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => toast('Calling')}>Call</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
