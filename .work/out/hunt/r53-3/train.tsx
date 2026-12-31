// The screen in a cabin of a night train: a dock, the light and the heat, where one is going, the ticket, what can be heard, what is kept for the tunnel, the bill of the bar.
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Home01Icon, MusicNote03Icon, Settings01Icon, Sun03Icon, VolumeHighIcon, Moon02Icon, Wifi01Icon, BluetoothIcon, CallIcon, Coffee01Icon, HelpCircleIcon } from '@hugeicons/core-free-icons'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
const I = (icon: any) => <HugeiconsIcon icon={icon} />
const STOPS: Record<string, { name: string; zone: string; t: number; high: number; low: number; sky: GlassWeather; rain?: number }> = {
  oslo: { name: 'Oslo', zone: 'Europe/Oslo', t: -4, high: 0, low: -11, sky: 'snow', rain: 0.7 },
  vienna: { name: 'Vienna', zone: 'Europe/Vienna', t: 9, high: 12, low: 3, sky: 'partly-cloudy' },
  istanbul: { name: 'Istanbul', zone: 'Europe/Istanbul', t: 17, high: 21, low: 14, sky: 'clear' },
  mumbai: { name: 'Mumbai', zone: 'Asia/Kolkata', t: 31, high: 34, low: 26, sky: 'storm', rain: 0.9 },
}
const hours = (s: (typeof STOPS)[string]) => Array.from({ length: 12 }, (_, i) => ({ time: i ? `2026-10-16T${String(12 + i).padStart(2, '0')}:00` : 'Now', temperature: s.t + Math.round(Math.sin(i) * 3), condition: s.sky, rain: s.rain, night: i > 7 }))
const days = (s: (typeof STOPS)[string]) => [0, 1, 2, 3].map((i) => ({ date: i ? `2026-10-${16 + i}` : 'Today', condition: s.sky, high: s.high - i, low: s.low + i, rain: s.rain }))
const STORY = [[0, 'It was the last carriage, and it was warm'], [2, 'Someone had left a glove on the seat'], [4, ''], [6, 'We kept it until the border'], [8, 'where a man came through and asked for it'], [10, 'by its name'], [12, 'The snow began again'], [14, 'Nobody drew the curtain'], [16, 'and the lamps went by like a slow count']].map(([time, text]) => ({ time: time as number, text: text as string }))
const DRINKS = [['tea', 'Tea', 3], ['soup', 'Soup', 7.5], ['wine', 'Glass of wine', 6]] as const
type App = 'home' | 'story' | 'trip' | 'bar' | 'set'
export function Train() {
  const [app, setApp] = useState<App>('home')
  const [ran, setRan] = useState<App[]>(['home'])
  const [stop, setStop] = useState<string | null>('vienna')
  const [sky, setSky] = useState<Record<string, boolean>>({})
  const [off, setOff] = useState(false)
  const [lamp, setLamp] = useState(60), [vol, setVol] = useState(30), [night, setNight] = useState(false), [wifi, setWifi] = useState(true), [blue, setBlue] = useState(false)
  const [at, setAt] = useState(0), [play, setPlay] = useState(false)
  const [order, setOrder] = useState<Record<string, number>>({}), [bill, setBill] = useState(false)
  const [kept, setKept] = useState([{ label: 'Films', value: 21e9 }, { label: 'Stories', value: 3e9 }, { label: 'Maps', value: 0.6e9 }])
  const [controls, setControls] = useState(false)
  const box = useRef<HTMLDivElement>(null), fails = useRef(0)
  useEffect(() => { if (!stop || sky[stop]) return; let on = true; setOff(false); later(600).then(() => { if (!on) return; if (stop === 'mumbai' && fails.current++ === 0) setOff(true); else setSky((s) => ({ ...s, [stop]: true })) }); return () => { on = false } }, [stop, sky])
  useEffect(() => { if (!play) return; const t = setInterval(() => setAt((a) => { if (a > 18) { setPlay(false); return 0 } return a + 0.25 }), 250); return () => clearInterval(t) }, [play])
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  const s = STOPS[stop!], known = sky[stop!]
  const go = (a: App) => { log('app', a); setApp(a); setRan((r) => (r.includes(a) ? r : [...r, a])); box.current?.scrollTo(0, 0) }
  const items = useMemo(() => DRINKS.filter(([id]) => order[id]).map(([id, title, price]) => ({ id, title, price, quantity: order[id] })), [order])
  const n = items.reduce((a, i) => a + i.quantity, 0)
  const panel = (
    <GlassControlCenter variant="bare" aria-label="Cabin">
      <GlassControlGroup label="Air"><GlassControlToggle label="Wi-Fi" icon={I(Wifi01Icon)} pressed={wifi} onPressedChange={(v) => { log('wifi', v); setWifi(v) }} /><GlassControlToggle label="Bluetooth" icon={I(BluetoothIcon)} pressed={blue} onPressedChange={setBlue} /><GlassControlButton label="Call the guard" icon={I(CallIcon)} onClick={() => toast('The guard is coming')} /></GlassControlGroup>
      <GlassControlSlider label="Lamp" icon={I(Sun03Icon)} value={lamp} onValueChange={setLamp} onValueCommit={(v) => log('lamp', v)} />
      <GlassControlSlider label="Sound" icon={I(VolumeHighIcon)} value={vol} onValueChange={setVol} onValueCommit={(v) => log('sound', v)} />
      <GlassControlToggle columns={2} label="Night" description={night ? 'On' : 'Off'} icon={I(Moon02Icon)} pressed={night} onPressedChange={(v) => { setNight(v); if (v) setLamp(10) }} />
      <GlassControlButton columns={2} label="Lamp off" icon={I(Sun03Icon)} disabled={lamp === 0} onClick={() => { setLamp(0); log('dark') }} />
      <GlassControlTile label="Playing" className="flex items-center justify-between px-4"><span className="truncate text-sm font-medium" data-testid="tile">{play ? 'The Glove' : 'Nothing plays'}</span><GlassSoftButton size="sm" onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</GlassSoftButton></GlassControlTile>
    </GlassControlCenter>
  )
  return (
    <div className="relative h-dvh overflow-hidden bg-gradient-to-b from-sky-200 to-amber-100 text-neutral-900 dark:from-slate-900 dark:to-indigo-950 dark:text-white">
      <GlassToaster />
      <div ref={box} className="h-full overflow-y-auto px-5 pt-5 pb-28" data-testid="box">
        <header className="flex items-start justify-between gap-4 pb-6"><GlassFlipClock size="sm" label={s.name} timeZone={s.zone} aria-label={`Time in ${s.name}`} hour12={false} />
          <span className="flex gap-2"><span data-testid="state" className="text-sm">{lamp}% {vol}%</span><GlassPopover open={controls} onOpenChange={setControls}><GlassPopoverTrigger>Cabin</GlassPopoverTrigger><GlassPopoverContent aria-label="Cabin" className="w-88 max-w-[calc(100vw-1rem)] p-3">{panel}</GlassPopoverContent></GlassPopover></span></header>
        {app === 'home' && <div className="flex flex-wrap items-start gap-5">
          <div className="flex w-full max-w-80 flex-col gap-4"><GlassSelect label="Where" value={stop} onValueChange={(v) => { if (v) setStop(v) }} options={Object.entries(STOPS).map(([value, x]) => ({ value, label: x.name }))} />
            <GlassWeatherCard variant="glass" place={s.name} temperature={known ? s.t : null} condition={known ? s.sky : 'cloudy'} high={known ? s.high : null} low={known ? s.low : null} hours={known ? hours(s) : []} days={known ? days(s) : []} note={known ? 'Looked up now' : off ? 'No answer' : 'Asking…'} />
            {off && <GlassAlert tone="red" title="No weather" actions={<GlassSoftButton onClick={() => { setOff(false); setSky((x) => ({ ...x })) }}>Again</GlassSoftButton>}>The line broke in the tunnel.</GlassAlert>}</div>
          <GlassStorageMeter label="Kept for the tunnel" max={32e9} data={kept} />
          <GlassSoftButton onClick={() => { const was = kept; setKept(kept.filter((k) => k.label !== 'Films')); toast('Films are gone', { action: { label: 'Undo', onAction: () => setKept(was) } }) }}>Delete the films</GlassSoftButton>
        </div>}
        {app === 'story' && <div className="flex max-w-md flex-col gap-4"><h1 className="text-xl font-semibold">The Glove</h1><GlassLyrics label="Story" lines={STORY} value={at} onValueChange={(t) => { log('to', t); setAt(t); setPlay(true) }} variant="bare" size="lg" className="h-80" /><div className="flex items-center gap-3"><GlassButton onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</GlassButton><span data-testid="at">{at}</span></div></div>}
        {app === 'trip' && <div className="flex flex-col gap-5">{['vienna', 'istanbul', 'mumbai', 'oslo'].map((x, i) => <GlassTicket key={x} variant={i ? 'plain' : 'glass'} title={`To ${STOPS[x].name}`} description="Carriage 14" status={x === 'oslo' ? 'used' : 'valid'} details={[{ label: 'Day', value: `${16 + i} Oct` }, { label: 'Bed', value: `${i + 3} up` }]} code={`https://night.example/${x}`} number={`NT-${i}`} className="max-w-lg"><GlassSoftButton onClick={() => { setStop(x); go('home') }}>Weather there</GlassSoftButton></GlassTicket>)}</div>}
        {app === 'bar' && <div className="flex max-w-sm flex-col gap-3">{DRINKS.map(([id, name, price]) => <div key={id} className="flex items-center justify-between"><span>{name}, ${price}</span><span className="flex items-center gap-2"><GlassSoftButton iconOnly size="sm" aria-label={`Less ${name}`} disabled={!order[id]} onClick={() => setOrder((o) => ({ ...o, [id]: o[id] - 1 }))}>−</GlassSoftButton><b>{order[id] ?? 0}</b><GlassSoftButton iconOnly size="sm" aria-label={`More ${name}`} onClick={() => setOrder((o) => ({ ...o, [id]: (o[id] ?? 0) + 1 }))}>+</GlassSoftButton></span></div>)}
          {n > 0 && <GlassReceipt title="The bar" items={items} adjustments={[{ label: 'Night', amount: 1.5 }]}>{bill ? 'Paid with the cabin.' : 'Not paid yet.'}</GlassReceipt>}
          <GlassButton disabled={!n} onClick={() => { setBill(true); toast('On its way'); }}>Bring it</GlassButton></div>}
        {app === 'set' && <div className="max-w-sm"><h1 className="pb-3 text-xl font-semibold">The cabin</h1><GlassControlCenter aria-label="Lamp and heat" className="w-full"><GlassControlSlider orientation="horizontal" label="Lamp, along" icon={I(Sun03Icon)} value={lamp} onValueChange={setLamp} onValueCommit={(v) => log('lamp', v)} /><GlassControlToggle columns={4} label="Night" description="Dims all of it" icon={I(Moon02Icon)} pressed={night} onPressedChange={setNight} /></GlassControlCenter></div>}
      </div>
      <GlassBackToTop className="absolute bottom-24" after={150} />
      <GlassDock aria-label="Apps" className="absolute inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Home" icon={I(Home01Icon)} color="#0088ff" running={ran.includes('home')} onSelect={() => go('home')} />
        <GlassDockItem label="Story" icon={I(MusicNote03Icon)} color="#d9488b" running={ran.includes('story')} onSelect={async () => { if (!ran.includes('story')) await later(900); go('story') }} />
        <GlassDockItem label="Trip" icon={I(Calendar03Icon)} color="#d9730d" running={ran.includes('trip')} onSelect={() => go('trip')} />
        <GlassDockItem label="Bar" icon={I(Coffee01Icon)} color="#3a8f5c" badge={n} running={ran.includes('bar')} onSelect={() => go('bar')} />
        <GlassDockSeparator />
        <GlassDockItem label="Cabin settings" icon={I(Settings01Icon)} running={ran.includes('set')} onSelect={() => go('set')} />
        <GlassDockItem label="Help" icon={I(HelpCircleIcon)} onSelect={async () => { await later(700); toast.error('Nobody answers'); throw new Error('help') }} />
      </GlassDock>
    </div>
  )
}
