// A camera in a bird hide: a stick that turns it, its controls, the pictures it takes, the weather there, a lock for the volunteers' tablet.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ d }: { d: string }): ReactNode => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={d} /></svg>
const moon = <I d="M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z" />, sun = <I d="M12 4v2m0 12v2M4 12h2m12 0h2M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0" />, mic = <I d="M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0m-7 7v3" />, cam = <I d="M4 8h3l2-3h6l2 3h3v11H4zM9 13a3 3 0 1 0 6 0 3 3 0 0 0-6 0" />, home = <I d="M4 11l8-7 8 7v9H4z" />, leaf = <I d="M5 19C5 9 11 5 20 4c0 10-5 15-13 14" />, zoomI = <I d="M4 10a6 6 0 1 0 12 0 6 6 0 0 0-12 0m10.500 4.500L20 20" />
const scene = (hue: number) => `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1200" viewBox="0 0 2400 1200"><path fill="hsl(${hue} 45% 78%)" d="M0 0h2400v1200H0z"/>${Array.from({ length: 40 }, (_, i) => `<path fill="hsl(${hue - 60} 30% ${30 + (i % 5) * 6}%)" d="M${i * 62} ${600 + (i % 7) * 40}l40-${200 + (i % 4) * 60} 50 ${200 + (i % 4) * 60}z"/>`).join('')}<circle cx="1200" cy="560" r="26" fill="#fff"/><circle cx="1210" cy="540" r="12" fill="#c33"/><path fill="hsl(${hue + 10} 40% 40%)" d="M0 860h2400v340H0z"/></svg>`
const HIDES: Record<string, { hue: number; t: number; c: GlassWeather }> = { reed: { hue: 200, t: 7, c: 'drizzle' }, oak: { hue: 100, t: 11, c: 'wind' }, dune: { hue: 40, t: 0, c: 'fog' } }
const opts = [{ value: 'reed', label: 'Reed bed' }, { value: 'oak', label: 'Old oak' }, { value: 'dune', label: 'Dune' }]
const slug = 1

export function App() {
  const [hide, setHide] = useState('reed'), [live, setLive] = useState<'wait' | 'on' | 'gone'>('wait'), [at, setAt] = useState({ x: 0.5, y: 0.5 }), [zoom, setZoom] = useState(30), [light, setLight] = useState(60), [night, setNight] = useState(false), [rec, setRec] = useState(false), [save, setSave] = useState(false), nightTries = useRef(0)
  const [shots, setShots] = useState<File[]>([]), n = useRef(slug), [kept, setKept] = useState<string[]>([]), [tab, setTab] = useState('look'), [locked, setLocked] = useState(false), [news, setNews] = useState<{ id: number; what: string }[]>([]), [dark, setDark] = useState(false), goes = useRef(0), h = HIDES[hide]
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setLive('wait'); setAt({ x: 0.5, y: 0.5 }); const t = setTimeout(() => setLive(hide === 'dune' && goes.current++ < 1 ? 'gone' : 'on'), 900); return () => clearTimeout(t) }, [hide])
  w.bird = (what: string) => setNews((a) => [{ id: Date.now(), what }, ...a]); w.at = at
  const snap = () => { const i = n.current++; const cx = 200 + at.x * 1600, cy = 100 + (1 - at.y) * 700; setShots((s) => [...s, new File([scene(h.hue).replace('width="2400" height="1200" viewBox="0 0 2400 1200"', `width="800" height="600" viewBox="${cx} ${cy} 400 300"`)], `${opts.find((o) => o.value === hide)!.label} ${i}.svg`, { type: 'image/svg+xml' })]); toast('Taken') }
  const off = live !== 'on' || save
  const controls = (variant: 'panel' | 'bare') => <GlassControlCenter variant={variant} aria-label="Camera">
    <GlassControlGroup label="What it does"><GlassControlToggle label="Night light" icon={moon} pressed={night} disabled={off} onPressedChange={async (on) => { setNight(on); if (on && nightTries.current++ < 1) { await wait(600); setNight(false); toast('The lamp does not answer') } }} /><GlassControlToggle label="Sound" icon={mic} defaultPressed disabled={off} /><GlassControlToggle label="Record" tone="red" icon={cam} pressed={rec} onPressedChange={setRec} disabled={off} /><GlassControlButton label="Look home" icon={home} disabled={off} onClick={() => setAt({ x: 0.5, y: 0.5 })} /></GlassControlGroup>
    <GlassControlSlider label="Zoom" icon={zoomI} value={zoom} onValueChange={setZoom} onValueCommit={(v) => say('zoom', v)} disabled={off} /><GlassControlSlider label="Light" tone="orange" icon={sun} value={light} onValueChange={setLight} disabled={off} />
    <GlassControlToggle columns={2} tone="green" label="Save power" description={save ? 'It sleeps' : 'Two days left'} icon={leaf} pressed={save} onPressedChange={(on) => { setSave(on); if (on) setRec(false) }} />
    <GlassControlTile columns={2} label="Recording">{<span className="text-[13px]">{rec ? 'Recording' : 'Not recording'}</span>}</GlassControlTile>
  </GlassControlCenter>
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Hides</GlassNavbarBrand><GlassNavbarActions><GlassSoftButton variant="bare" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassSoftButton><GlassSoftButton onClick={() => setLocked(true)}>Lock</GlassSoftButton></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-5xl flex-col gap-5 px-4 pt-4 pb-16">
      <div className="flex flex-wrap items-center gap-3"><GlassSelect label="Hide" options={opts} value={hide} onValueChange={(v) => v && setHide(v)} /><GlassTabs aria-label="Parts" value={tab} onValueChange={setTab} options={[{ value: 'look', label: 'Look' }, { value: 'shots', label: `Pictures (${shots.length})` }]} /></div>
      {tab === 'look' && <div className="grid gap-5 md:grid-cols-[1fr_20rem]">
        <div className="relative isolate h-[26rem] overflow-hidden rounded-[28px] bg-black">
          {live === 'on' ? <img alt="What the camera sees" data-scene src={'data:image/svg+xml,' + encodeURIComponent(scene(h.hue))} className="absolute top-1/2 left-1/2 max-w-none" style={{ width: 2400, transform: `translate(${-at.x * 100}%, ${-(1 - at.y) * 100}%) scale(${0.6 + zoom / 60})`, transformOrigin: `${at.x * 100}% ${(1 - at.y) * 100}%`, filter: `brightness(${save ? 0.15 : 0.4 + light / 100}) ${night ? 'grayscale(1) contrast(1.4)' : ''}` }} /> : <div className="grid h-full place-items-center text-white">{live === 'wait' ? 'Reaching the hide' : <GlassEmptyState size="sm" title="The hide is silent"><GlassSoftButton onClick={() => { setLive('wait'); setTimeout(() => setLive('on'), 700) }}>Call again</GlassSoftButton></GlassEmptyState>}</div>}
          <GlassWeatherCard variant="glass" className="absolute top-4 left-4 w-52" place={opts.find((o) => o.value === hide)!.label} temperature={live === 'on' ? h.t : null} condition={live === 'on' ? h.c : undefined} />
          {rec && <GlassBadge className="absolute top-4 right-4">Recording</GlassBadge>}
          <GlassJoystick className="absolute right-4 bottom-4" aria-label="Turn the camera" disabled={off} onHold={({ x, y }, s) => setAt((a) => ({ x: Math.min(1, Math.max(0, a.x + x * s * 0.4)), y: Math.min(1, Math.max(0, a.y + y * s * 0.4)) }))} onValueChange={(v) => (v.x === 0 && v.y === 0 ? say('let go') : null)} />
          <GlassButton size="lg" className="absolute bottom-4 left-4" icon={cam} iconPosition="start" disabled={off} onClick={snap}>Take</GlassButton>
          <GlassPopover><GlassPopoverTrigger className="absolute bottom-20 left-4 md:hidden">Controls</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Camera</GlassPopoverTitle>{controls('bare')}</GlassPopoverContent></GlassPopover>
        </div>
        <div className="hidden md:block">{controls('panel')}</div>
      </div>}
      {tab === 'shots' && (shots.length ? <GlassQuickLook files={shots} actions={(file) => <><GlassSoftButton size="lg" variant="bare" aria-pressed={kept.includes(file.name)} onClick={() => setKept((k) => (k.includes(file.name) ? k.filter((x) => x !== file.name) : [...k, file.name]))}>{kept.includes(file.name) ? 'Kept' : 'Keep'}</GlassSoftButton><GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => { const was = shots; setShots(shots.filter((x) => x !== file)); toast('Deleted', { action: { label: 'Undo', onAction: () => setShots(was) } }) }}><Glyph name="trash" /></GlassSoftButton></>}>
        <GlassItemGroup>{shots.map((f, i) => <GlassItem key={f.name} asChild title={f.name} description={kept.includes(f.name) ? 'Kept' : undefined} meta={formatFileSize(f.size, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup>
        <GlassHoldButton className="self-start" pendingLabel="Wiping" successLabel="Wiped" errorLabel="Could not wipe" onConfirm={async () => { await wait(700); if (kept.length === 0 && shots.length === 1) throw new Error('busy'); setShots((s) => s.filter((f) => kept.includes(f.name))); toast(kept.length ? 'Only the kept ones are left' : 'The card is empty') }} resetAfter={1200}>Hold to wipe the card</GlassHoldButton></GlassQuickLook>
        : <GlassPanel className="p-6"><GlassEmptyState title="No pictures" description="Take one with the camera."><GlassSoftButton onClick={() => setTab('look')}>To the camera</GlassSoftButton></GlassEmptyState></GlassPanel>)}
    </main>
    <GlassLockScreen locked={locked} onLockedChange={(l) => { say('locked', l); setLocked(l); if (!l) setNews([]) }} check={async (c) => { await wait(500); return c === '2468' }} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Take a picture" onClick={snap}>{cam}</GlassButton>}>
      {news.length > 0 && <GlassItemGroup>{news.map((x) => <GlassItem key={x.id} title={x.what} description="Seen just now" />)}</GlassItemGroup>}</GlassLockScreen>
    <GlassToaster />
  </div>
}
