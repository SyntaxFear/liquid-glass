import { useEffect, useRef, useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const w = window as any
const seed = location.hash ? JSON.parse(decodeURIComponent(location.hash.slice(1))) : {}
/** The state of a page, kept in `window.st`, begun from the address: so the same page can be loaded fresh with it. */
function useKept<T>(name: string, first: T) {
  const [v, set] = useState<T>(name in seed ? seed[name] : first)
  useEffect(() => { w.st = { ...w.st, [name]: v }; w.set = { ...w.set, [name]: set } })
  return [v, set] as const
}
const fresh = !!location.hash
const useLater = (ms = 600) => { const [on, set] = useState(fresh); useEffect(() => { const t = setTimeout(() => set(true), ms); return () => clearTimeout(t) }, []); return on }
const svg = (s: string, W = 1600, H = 1000) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 160 100" preserveAspectRatio="none">${s}</svg>`)}`
const SEA = svg('<path fill="#f7b78a" d="M0 0h160v100H0z"/><circle cx="120" cy="24" r="12" fill="#fff1c9"/><path fill="#b0607a" d="m0 60 30-28 26 20 34-34 40 38 30-20v40H0z"/><path fill="#22617f" d="M0 62h160v38H0z"/><path fill="#fff" d="m60 70 10-20 10 20z"/>')
const WOOD = svg('<path fill="#12352b" d="M0 0h160v100H0z"/><circle cx="30" cy="20" r="14" fill="#d7e8a0"/><path fill="#1f6a4a" d="m0 80 20-50 20 50 20-60 20 60 20-45 20 45 20-60 20 60v20H0z"/><path fill="#0b1f1a" d="M0 84h160v16H0z"/>')
const T0 = Date.parse('2026-10-16T10:00:00Z')
const blue = 'bg-[#0088ff] text-white dark:bg-[#0091ff]'

// 1. A clinic's page: a photo behind it, the weather of the place, a zone, the free times that are asked for, a bell.
const day = (d: number, t: string) => `2026-10-${d}T${t}`
const FREE = [day(19, '09:00'), day(19, '09:30'), day(19, '14:00'), day(20, '10:00'), day(20, '18:30'), day(22, '08:00'), day(22, '08:30'), day(22, '11:00'), '2026-11-03T09:00', '2026-11-03T10:00']
const WHERE = { Lisbon: ['Europe/Lisbon', 16, 'cloudy', 19, 12], Bergen: ['Europe/Oslo', 6, 'rain', 8, 4], Sapporo: ['Asia/Tokyo', -3, 'snow', -1, -8] } as any
export const Clinic = () => {
  const [place, setPlace] = useKept('place', 'Lisbon'), [zone, setZone] = useKept<string | null>('zone', 'Europe/Lisbon'), [slot, setSlot] = useKept<string | null>('slot', null)
  const [booked, setBooked] = useKept<string[]>('booked', []), [news, setNews] = useKept<any>('news', [{ id: 'hi', group: 'Clinic', title: 'Welcome', description: 'Your papers are in order', time: T0 }]), [busy, setBusy] = useState(false)
  const there = useLater(), at = WHERE[place], left = FREE.filter((s) => !booked.includes(s))
  return (
    <div className="min-h-[900px] bg-cover bg-center p-4 text-white sm:p-8" style={{ backgroundImage: `url("${place === 'Bergen' ? WOOD : SEA}")` }}>
      <header className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-[22px] font-semibold">Harbour clinic</h1>
        <GlassNotificationBell items={news} onItemsChange={setNews} />
      </header>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex w-full flex-col gap-5 lg:w-72 lg:shrink-0">
          <GlassTabs aria-label="Clinic" size="sm" value={place} onValueChange={(p) => { setPlace(p); setZone(WHERE[p][0]) }} options={Object.keys(WHERE).map((value) => ({ value, label: value }))} />
          <GlassWeatherCard variant="glass" place={place} temperature={there ? at[1] : null} condition={at[2]} high={at[3]} low={at[4]} className="w-full"
            hours={there ? ['15', '16', '17', '18', '19', '20', '21'].map((h, i) => ({ time: day(16, h + ':00'), temperature: at[1] - i, condition: at[2], rain: i % 3 ? 0.4 : undefined })) : undefined} />
          <GlassTimeZonePicker aria-label="Your clock" suggested={['Europe/Lisbon', 'Asia/Tbilisi']} date="2026-10-19" value={zone} onValueChange={setZone} className="w-full" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <GlassBookingSlots aria-label="Visit" today="2026-10-16" loading={!there} slots={there ? left : []} value={slot} onValueChange={setSlot}>Times are those of the clinic in {place}.</GlassBookingSlots>
          <GlassButton material="tinted" className={blue} disabled={!slot || busy} onClick={async () => { setBusy(true); await new Promise((r) => setTimeout(r, 600)); setBusy(false); setBooked((b) => [...b, slot!]); setNews((n: any) => [{ id: slot, group: 'Visits', title: 'Visit booked', description: slot, time: T0 + 1000 }, ...n]); setSlot(null) }}>{busy ? 'Booking' : 'Book'}</GlassButton>
          <ul data-booked="">{booked.map((b) => <li key={b} className="flex items-center gap-3">{b} <GlassButton size="sm" aria-label={`Cancel ${b}`} onClick={() => { setBooked((x) => x.filter((y) => y !== b)); setNews((n: any) => n.filter((y: any) => y.id !== b)) }}>Cancel</GlassButton></li>)}</ul>
        </div>
      </div>
    </div>
  )
}

// 2. A counter in a café: a name typed on the glass, a sum, how long the order takes, how full the machine is.
export const Counter = () => {
  const [name, setName] = useKept('name', ''), [sum, setSum] = useKept<number | null>('sum', 0), [orders, setOrders] = useKept<any[]>('orders', []), [laps, setLaps] = useKept<number[]>('laps', [])
  return (
    <div className="grid min-h-[900px] items-start gap-6 p-4 sm:p-8 lg:grid-cols-[minmax(0,1fr)_18rem]" style={{ background: 'linear-gradient(135deg,#ffd9a8,#ff8f70 55%,#7a4bd0)' }}>
      <form className="flex min-w-0 flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setOrders((o) => [...o, { name, sum }]); setName(''); setSum(0) }}>
        <GlassField name="name"><GlassFieldLabel>Name for the cup</GlassFieldLabel><GlassInput inputMode="none" required value={name} onChange={(e: any) => setName(e.target.value)} className="w-full" /><GlassFieldError match="valueMissing">Say a name.</GlassFieldError></GlassField>
        <GlassVirtualKeyboard size="sm" extra={['&']} labels={{ enter: 'order' }} className="w-full" />
        <GlassPanel className="p-4"><h2 className="mb-2 text-[17px] font-semibold">Orders ({orders.length})</h2><ul data-orders="">{orders.map((o, i) => <li key={i} className="flex items-center justify-between py-1">{o.name}: {o.sum}<GlassButton size="sm" onClick={() => setOrders((x) => x.filter((_, j) => j !== i))}>Done</GlassButton></li>)}</ul>
          <GlassGauge size="sm" label="Beans" value={Math.max(0, 100 - orders.length * 20)} format={(v) => `${v}%`} zones={[{ from: 0, label: 'Fill up', tone: 'red' }, { from: 50, label: 'Enough', tone: 'green' }]} /></GlassPanel>
      </form>
      <div className="flex flex-col gap-6">
        <GlassCalculator size="sm" className="w-full" value={sum} onValueChange={setSum} />
        <GlassStopwatch size="sm" aria-label="This order" laps={laps} onLapsChange={setLaps} className="w-full" />
      </div>
    </div>
  )
}

// 3. A dashboard, white, with a dark part.
const WHO = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman'], entry = (i: number) => ({ id: `e${i}`, people: [{ name: WHO[i % 4] }], action: ['cleared the disk', 'checked the pumps', 'opened the gate'][i % 3], time: T0 + i * 6e5, unread: i > 4, body: i % 4 === 1 ? 'All of it, twice.' : undefined })
const RAD = { week: [8, 7, 9, 6, 5], month: [4, 9, 6, 8, 7] } as any
export const Board = () => {
  const [n, setN] = useKept('n', 6), [videos, setVideos] = useKept('videos', true), [span, setSpan] = useKept('span', 'week'), [read, setRead] = useKept('read', false), [height, setHeight] = useKept('height', 280)
  const [items, setItems] = useKept<any>('items', [{ id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed', time: T0 }, { id: 'b', group: 'Mail', title: 'Hollis Grant', description: 'Photos', time: T0 - 1e6 }, { id: 'c', group: 'Mail', title: 'Studio North', description: 'Invoice 214', time: T0 - 2e6, read: true }, { id: 'd', group: 'Build', title: 'Preview is ready', time: T0 - 3e6 }])
  const there = useLater(), GB = 1e9, data = [{ label: 'Photos', value: 46.4 * GB }, { label: 'Videos', value: 31.8 * GB }, { label: 'Apps', value: 22.6 * GB }].filter((d) => videos || d.label !== 'Videos')
  const used = data.reduce((a, d) => a + d.value, 0) / (128 * GB)
  return (
    <div className="grid min-h-[900px] items-start gap-6 bg-white p-4 text-neutral-900 sm:p-6 lg:grid-cols-2 dark:bg-[#1c1d20] dark:text-white">
      <div className="flex min-w-0 flex-col gap-5">
        <GlassStorageMeter label="Server" max={128 * GB} data={there ? data : []} />
        <div className="flex flex-wrap gap-3"><GlassButton onClick={() => setVideos((v) => !v)}>{videos ? 'Delete the videos' : 'Bring them back'}</GlassButton><GlassButton onClick={() => setN((x) => x + 1)}>Somebody does something</GlassButton><GlassButton onClick={() => setHeight((h) => (h === 280 ? 340 : 280))}>Taller</GlassButton></div>
        <section data-theme="dark" className="rounded-3xl bg-[#101418] p-5 text-white"><GlassTabs aria-label="Span" size="sm" value={span} onValueChange={setSpan} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
          <div className="mt-4 flex flex-wrap items-center gap-6"><GlassGauge label="Disk" value={there ? used : null} max={1} format={{ style: 'percent', maximumFractionDigits: 0 }} showRange target={0.8} zones={[{ from: 0, label: 'Fine', tone: 'green' }, { from: 0.7, label: 'Nearly full', tone: 'orange' }]} />
            <div className="min-w-0 flex-1 basis-72"><GlassRadarChart aria-label="Marks" data={there ? ['Quiet', 'Kitchen', 'Beds', 'Garden', 'Hosts'].map((of, i) => ({ of, a: RAD[span][i], b: 5 })) : []} x="of" max={10} height={height} series={[{ key: 'a', label: 'We' }, { key: 'b', label: 'Others' }]} /></div></div></section>
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        <GlassCard className="w-full p-5"><GlassActivityFeed aria-label="Activity" size="sm" hold groupByDay={false} items={Array.from({ length: n }, (_, i) => ({ ...entry(n - 1 - i), unread: !read && n - 1 - i > 4 }))} /><GlassButton size="sm" onClick={() => setRead(true)}>Mark all read</GlassButton></GlassCard>
        <GlassNotificationCenter items={items} onItemsChange={setItems} maxVisible={2} className="w-full" />
      </div>
    </div>
  )
}

// 4. A record in a shop: a picture with points, one under a lens, a song with its words.
const LINES = ['The last tram leaves at two', 'With nobody but you', 'Rain writes on every pane', 'The street, and then again the street', 'And I am on the hill', 'With one lamp burning still', 'Ring once when you go by', 'And I will come down'].map((text, i) => ({ time: i * 3, text }))
const LINES2 = ['Another song begins', 'It has not many words', 'But they are sung twice', 'It has not many words'].map((text, i) => ({ time: i * 4, text }))
const quiet = () => { const n = 8000 * 30, b = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => b.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
export const Record = () => {
  const [open, setOpen] = useKept<string | null>('open', null), [bag, setBag] = useKept('bag', 0), [song, setSong] = useKept('song', 0), [pic, setPic] = useKept('pic', 0)
  const audio = useRef<HTMLAudioElement>(null), [src, setSrc] = useState(''); useEffect(() => { const u = quiet(); setSrc(u); return () => URL.revokeObjectURL(u) }, [])
  const spot = (id: string, x: number, y: number, text: string) => <GlassHotspot key={id} x={x} y={y} label={id} open={open === id} onOpenChange={(is) => setOpen((now) => (is ? id : now === id ? null : now))}><GlassPopoverTitle>{id}</GlassPopoverTitle><GlassPopoverDescription>{text}</GlassPopoverDescription><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>
  return (
    <div className="min-h-[900px] p-4 text-white sm:p-8" style={{ background: song ? 'linear-gradient(160deg,#0d3b2e,#7fb069)' : 'linear-gradient(160deg,#311b52,#c4527a)' }}>
      <h1 className="mb-4 text-[22px] font-semibold">Night Tram · {bag} in the bag</h1>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-5">
          <GlassHotspots aria-label="On the sleeve"><img src={pic ? WOOD : SEA} width={1600} height={1000} alt="The sleeve" className="h-auto w-full rounded-3xl" />{spot('Sun', 75, 24, 'Printed in gold by hand.')}{spot('Boat', 44, 60, 'It is the boat of the second song.')}{pic ? null : spot('Hill', 20, 45, 'Where the lamp burns.')}</GlassHotspots>
          <GlassMagnifier rest={{ x: 75, y: 40 }} zoom={2} className="aspect-[3/2] w-full max-w-sm"><img src={pic ? WOOD : SEA} alt="The back of it" /></GlassMagnifier>
          <div className="flex flex-wrap gap-3"><GlassButton onClick={() => setPic((p) => 1 - p)}>Other side</GlassButton><GlassButton onClick={() => setBag((b) => b + 1)}>Into the bag</GlassButton><GlassButton disabled={!bag} onClick={() => setBag((b) => b - 1)}>Take one out</GlassButton></div>
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <GlassLyrics media={audio} lines={song ? LINES2 : LINES} className="h-72" />
          <GlassAudioPlayer ref={audio} src={src} label={song ? 'Second song' : 'Night Tram'} className="w-full" />
          <GlassButton onClick={() => { audio.current!.currentTime = 0; setSong((s) => 1 - s) }}>{song ? 'First song' : 'Next song'}</GlassButton>
        </div>
      </div>
    </div>
  )
}

// 5. A team's page: toasts that the bell keeps, a feed in days that waits while one reads, older ones that are asked for (once in vain).
import { useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
export const Team = () => {
  const [news, setNews] = useToastNotifications(), [n, setN] = useKept('n', 8), [old, setOld] = useKept('old', 0), tries = useRef(0)
  w.news = news
  const e = (i: number) => ({ ...entry(i + 40), id: `t${i}`, group: i >= 2 && i <= 5 ? 'pumps' : undefined, action: i >= 2 && i <= 5 ? 'checked the pumps' : entry(i + 40).action, time: Date.now() - (n - i) * 3 * 36e5, unread: i > 6 })
  return (
    <div className="min-h-[1400px] p-4 sm:p-8" style={{ background: 'linear-gradient(#cfe8ff,#f7d9ff)' }}>
      <GlassNavbar><GlassNavbarBrand>Harbour</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} /></GlassNavbarActions></GlassNavbar>
      <GlassPanel className="mx-auto mt-6 max-w-lg p-5">
        <GlassActivityFeed aria-label="Activity" hold items={Array.from({ length: n + old }, (_, i) => e(n - 1 - i))}
          onLoadMore={old ? undefined : async () => { await new Promise((r) => setTimeout(r, 600)); if (tries.current++ === 0) throw new Error('offline'); setOld(4) }} />
      </GlassPanel>
      <div className="mt-5 flex justify-center gap-3"><GlassButton onClick={() => { setN((x) => x + 1); toast({ title: 'Somebody did something', description: `Number ${n}` }) }}>Go on</GlassButton></div>
      <GlassToaster side="bottom" />
    </div>
  )
}
