import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { Glyph, type GlyphName } from '@/components/liquid-glass/glass-parts'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const w = window as any
const PIC = (a: string, b: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="${a}"/><circle cx="600" cy="140" r="80" fill="#ffd166"/><path d="M0 330C200 260 420 400 800 300V500H0z" fill="${b}"/></svg>`)
const DAYS = (m: string) => ['16', '17', '23'].flatMap((d) => ['09:00', '13:00', '18:00'].map((t) => `${m}-${d}T${t}`))

/** The page asks anew for each month and has nothing to show meanwhile (`loading ? [] : slots`). `keep`: as the docs say, the old ones stay. */
function Slots({ keep }: { keep?: boolean }) {
  const [slots, setSlots] = useState(DAYS('2026-10')), [loading, setLoading] = useState(false), [slot, setSlot] = useState<string | null>(null)
  w.slot = slot
  const again = (m?: string) => { setLoading(true); setTimeout(() => { if (m) setSlots((was) => [...new Set([...was, ...DAYS(m)])]); setLoading(false) }, 300) }
  w.again = again
  return <GlassBookingSlots aria-label="Arrival" today="2026-10-15" slots={loading && !keep ? [] : slots} loading={loading} onMonthChange={again} value={slot} onValueChange={setSlot} />
}
export const Empties = () => <Slots />
export const Keeps = () => <Slots keep />

export function Kiosk() {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md'), [off, setOff] = useState(false)
  const note = useRef<HTMLTextAreaElement>(null)
  return (
    <div className="mx-auto grid max-w-xl gap-4">
      <GlassForm onSubmit={async (v: any) => { w.sent = [...(w.sent ?? []), v] }}>
        <GlassField name="zone"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker defaultValue={null} inputMode="none" clearable={false} className="w-full" /></GlassField>
        <GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask={['@@-###', '@@-###-@@']} uppercase inputMode="none" start="GE" className="w-full" /></GlassField>
        <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea ref={note} inputMode="none" className="w-full" /></GlassField>
        <GlassFormSubmit>Go</GlassFormSubmit>
      </GlassForm>
      <GlassVirtualKeyboard size={size} disabled={off} listen extra={['.ge', '@']} className="w-full" labels={{ enter: 'next' }} />
      <div className="flex gap-2">{(['sm', 'md', 'lg'] as const).map((s) => <GlassButton key={s} size="sm" onClick={() => setSize(s)}>{s}</GlassButton>)}<GlassButton size="sm" onClick={() => setOff(!off)}>off</GlassButton></div>
    </div>
  )
}

const WEEK = [['ana', 'Ana Beridze', 12, 1], ['jo', 'Jonas Weiß', 31, -1], ['mari', 'Mariam K.', 25, 0], ['leo', 'Leo Marchetti', null, 0], ['sofia', 'Sofia Nakashidze', 8, 2]] as const
export function Team() {
  const [span, setSpan] = useState('week'), [down, setDown] = useState(false)
  const items = useMemo(() => WEEK.map(([id, name, score, change], i) => ({ id, name, change, me: id === 'sofia', description: span === 'week' ? undefined : 'Host', score: score === null ? null : span === 'week' ? score : score * 7 - i * 40 })), [span])
  return (
    <div className="grid max-w-2xl gap-4">
      <GlassTabs aria-label="Span" value={span} onValueChange={setSpan} options={[{ value: 'week', label: 'This week' }, { value: 'year', label: 'This year' }, { value: 'none', label: 'Next' }]} />
      <GlassLeaderboard aria-label="Hosts" podium goodWhen={down ? 'down' : 'up'} items={span === 'none' ? [] : items} max={4} format={(n) => `${n} min`} size="lg" />
      <GlassCard className="p-3"><GlassLeaderboard aria-label="In a card" variant="bare" size="sm" items={items} labels={{ me: 'Du' }} /></GlassCard>
      <GlassButton onClick={() => setDown(!down)}>Turn</GlassButton>
    </div>
  )
}

export function House() {
  const [view, setView] = useState<GlassMapView>({ lat: 41.65, lng: 41.64, zoom: 12 }), [fixed, setFixed] = useState(false), [f, setF] = useState(false), [extra, setExtra] = useState(true)
  w.view = view; w.setView = setView
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div className="relative overflow-hidden rounded-[20px] p-6"><img src={PIC('#7cc6e8', '#2a6f97')} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="relative flex flex-wrap items-start gap-4">
          <GlassWeatherCard variant="glass" place="Batumi, the port" temperature={f ? 64 : null} unit={f ? 'fahrenheit' : 'celsius'} condition="partly-cloudy" night high={f ? 70 : null} low={null} hour12={false} conditionLabels={{ 'partly-cloudy': 'Some cloud' }} className="w-64" />
          <GlassTestimonial variant="glass" size="lg" name="Ana Beridze" href="https://example.com" rating={4.5} className="w-80">The sea was across the road.</GlassTestimonial>
          <GlassSpotlightCard variant="glass" reach={120} className="w-56 p-5">Late arrival<br />until midnight</GlassSpotlightCard>
          <GlassTiltCard variant="bare" tilt={16} className="h-40 w-56 overflow-hidden"><img src={PIC('#e88f7c', '#97402a')} alt="" className="size-full object-cover" /><GlassTiltLayer depth={50} className="absolute bottom-3 left-4 font-semibold text-white">The upper room</GlassTiltLayer></GlassTiltCard>
        </div></div>
      <GlassBentoGrid columns={3} rowHeight={120}>
        <GlassBentoTile across={2} title="The way from the station"><GlassMap aria-label="The way" value={view} onValueChange={setView} fixed={fixed} cluster={false} controls={!fixed} className="h-56" shapes={[{ kind: 'line', color: '#e5484d', width: 5, label: 'On foot, 12 minutes', points: [[41.655, 41.62], [41.65, 41.64], [41.646, 41.66]] }]} places={[{ lat: 41.655, lng: 41.62, label: 'Station', color: '#0a7d5a' }, { lat: 41.646, lng: 41.66, label: 'Lantern House' }]} /></GlassBentoTile>
        {extra && <GlassBentoTile title="Said by guests"><GlassTestimonial variant="plate" name="Jonas" avatar={null} marks={false} rating={null}>We would take the upper room again.</GlassTestimonial></GlassBentoTile>}
        <GlassBentoTile title="Wash" description="Every Friday" /><GlassBentoTile title="Bikes" description="Two, in the shed" /><GlassBentoTile across={3} title="Rules" description="No fires on the balcony" />
      </GlassBentoGrid>
      <div className="flex gap-2"><GlassButton onClick={() => setFixed(!fixed)}>Hold</GlassButton><GlassButton onClick={() => setF(!f)}>Fahrenheit</GlassButton><GlassButton onClick={() => setExtra(!extra)}>Tile</GlassButton></div>
      <div className="h-[900px]" />
      <GlassBackToTop size="md" position="bottom-start" after={100} icon={<Glyph name="chevron-up" />} material="tinted" buttonClassName="bg-[#0088ff] text-white" onClick={(e) => { if (w.hold) e.preventDefault() }} />
    </div>
  )
}

const I = (['calendar', 'clock', 'pencil', 'trash', 'file', 'copy', 'play', 'info', 'search', 'download'] as GlyphName[]).map((name, i) => ({ name, icon: <Glyph name={name} />, group: i < 5 ? 'Work' : 'Play' }))
export function Editor() {
  const [icon, setIcon] = useState<string | null>('clock'), [plate, setPlate] = useState('AB123CD'), [zone, setZone] = useState<string | null>('Asia/Tbilisi'), [keys, setKeys] = useState('g'), [rooms, setRooms] = useState(['mail', 'house'])
  w.ed = { icon, plate, zone, keys }
  return (
    <div className="grid max-w-2xl gap-4">
      <GlassForm onSubmit={async (v: any) => { w.sent = v }}>
        <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker asChild icons={I} value={icon} onValueChange={setIcon} closeOnSelect={false} groupIcons={{ Play: <Glyph name="play" /> }}><GlassButton>{icon ?? 'Choose'}</GlassButton></GlassIconPicker></GlassField>
        <GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase value={plate} onValueChange={setPlate} end="ok" size="lg" className="w-full" /></GlassField>
        <GlassField name="wifi"><GlassFieldLabel>Router</GlassFieldLabel><GlassMaskedInput mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} defaultValue="0a1b2c" literals className="w-full" /></GlassField>
        <GlassField name="zone"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker value={zone} onValueChange={setZone} zones={['Asia/Tbilisi', 'Europe/Kiev', 'Europe/Istanbul', 'UTC']} suggested={[]} date="2026-07-01" size="sm" className="w-full" /></GlassField>
        <GlassField name="keys"><GlassFieldLabel>Key</GlassFieldLabel><GlassShortcutRecorder bare value={keys} onValueChange={setKeys} size="sm" className="w-full" /></GlassField>
        <GlassFormMessage sent="Saved" /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></div>
      </GlassForm>
      <GlassIconPanel icons={I} suggested={['info']} defaultValue="play" className="h-80" onValueChange={(v) => (w.panel = v)} />
      <GlassDock aria-label="Rooms" size="sm" surface="liquid">{rooms.map((r) => <GlassDockItem key={r} label={r} badge={r === 'mail' ? 'new' : 120} icon={<Glyph name="file" />} onSelect={() => setRooms((x) => (r === 'mail' ? [...x, `room ${x.length}`] : x.filter((y) => y !== r)))} />)}<GlassDockSeparator /><GlassDockItem label="Photo"><img src={PIC('#7cc6e8', '#2a6f97')} alt="" /></GlassDockItem></GlassDock>
      <GlassDialog><GlassDialogTrigger>Quick</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Quick note</GlassDialogTitle><GlassInput aria-label="Quick text" inputMode="none" /><GlassVirtualKeyboard size="sm" className="w-full" /></GlassDialogContent></GlassDialog>
    </div>
  )
}
