import { useEffect, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { Glyph, type GlyphName } from '@/components/liquid-glass/glass-parts'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
const w = window as any
const P = [['lantern', 41.6461, 41.6406], ['pier', 41.8214, 41.7792], ['garden', 41.7236, 41.7311], ['mill', 41.5432, 41.7712], ['dune', 41.9958, 41.7747]].map(([id, lat, lng]) => ({ id: id as string, label: `The ${id}`, lat: lat as number, lng: lng as number }))
export function Phone() {
  const [by, setBy] = useState('list'), [places, setPlaces] = useState<typeof P>([]), [chosen, setChosen] = useState<string | null>(null)
  useEffect(() => { const t = setTimeout(() => setPlaces(P), 600); return () => clearTimeout(t) }, [])
  w.chosen = chosen
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-3"><GlassTabs aria-label="As" value={by} onValueChange={setBy} options={[{ value: 'list', label: 'List' }, { value: 'map', label: 'Map' }]} />
    <ul className={by === 'list' ? '' : 'hidden'}>{places.map((p) => <li key={p.id}><button onClick={() => { setChosen(p.id); setBy('map') }}>{p.label}</button></li>)}</ul>
    <div className={by === 'map' ? '' : 'hidden'}><GlassMap aria-label="Houses" places={places} selected={chosen} onSelectedChange={setChosen} onValueCommit={(v) => (w.view = v)} className="h-96" /></div></div>
}
export function Fetched() {
  const [places, setPlaces] = useState<typeof P>([]); useEffect(() => { const t = setTimeout(() => setPlaces(P), 600); return () => clearTimeout(t) }, [])
  return <GlassMap aria-label="Houses" places={places} className="h-96" />
}
type B = { slot: string | null; zone: string | null; plate: string; keys: string; icon: string | null }
const ICONS = (['calendar', 'clock', 'pencil'] as GlyphName[]).map((name) => ({ name, icon: <Glyph name={name} /> }))
export function Edit() {
  const [b, setB] = useState<B>({ slot: null, zone: null, plate: '', keys: '', icon: null }), [slots, setSlots] = useState<string[]>([]), [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setB({ slot: '2026-11-17T13:00', zone: 'Asia/Tbilisi', plate: 'AB-123-CD', keys: 'mod+shift+b', icon: 'clock' }), 300), u = setTimeout(() => { setSlots(['10', '11'].flatMap((m) => ['16', '17'].flatMap((d) => ['09:00', '13:00'].map((t) => `2026-${m}-${d}T${t}`)))); setLoading(false) }, 700); return () => { clearTimeout(t); clearTimeout(u) } }, [])
  w.b = b; const set = (n: Partial<B>) => setB((x) => ({ ...x, ...n }))
  return <GlassForm className="max-w-2xl" onSubmit={async (v: any) => { w.sent = v }}><GlassField name="slot"><GlassFieldLabel>Arrival</GlassFieldLabel><GlassBookingSlots today="2026-10-15" slots={slots} loading={loading} value={b.slot} onValueChange={(slot) => set({ slot })} className="w-full" /></GlassField>
    <GlassField name="zone"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker value={b.zone} onValueChange={(zone) => set({ zone })} /></GlassField><GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase value={b.plate} onValueChange={(plate) => set({ plate })} /></GlassField>
    <GlassField name="keys"><GlassFieldLabel>Keys</GlassFieldLabel><GlassShortcutRecorder value={b.keys} onValueChange={(keys) => set({ keys })} /></GlassField>
    <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} value={b.icon} onValueChange={(icon) => set({ icon })} /></GlassField><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm>
}
export function Rail() {
  const [t, setT] = useState<number | null>(null), [n, setN] = useState(3), [open, setOpen] = useState(false), [text, setText] = useState('')
  w.text = text; w.temp = setT; w.more = setN
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-6 pb-32"><GlassWeatherCard place="Batumi" temperature={t} condition="clear" high={t && t + 2} low={t && t - 5} hours={t === null ? [] : [{ time: '2026-10-16T15:00', temperature: 17, condition: 'rain', rain: 0.4 }]} />
    <GlassCarousel aria-label="Rooms"><GlassCarouselSlides>{['Upper room', 'Stove room', 'Balcony'].map((r) => <GlassCarouselItem key={r}><GlassTiltCard className="h-48 w-full p-5"><GlassTiltLayer depth={40}><h3>{r}</h3></GlassTiltLayer><GlassButton size="sm" onClick={() => (w.room = r)}>Take {r}</GlassButton></GlassTiltCard></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
    <GlassCarousel aria-label="Said"><GlassCarouselSlides>{['Ana', 'Jo', 'Mariam'].map((r) => <GlassCarouselItem key={r}><GlassTestimonial name={r} rating={5} lines={2} className="h-full">{'The sea was across the road and the stove was warm when we came in from the rain. '.repeat(r === 'Jo' ? 5 : 1)}</GlassTestimonial></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
    <GlassBentoGrid columns={2}>{Array.from({ length: n }, (_, i) => <GlassBentoTile key={i} down={i ? 1 : 2} title={`Tile ${i}`} />)}</GlassBentoGrid>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Note</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Note</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="Your note" inputMode="none" value={text} onValueChange={setText} /><GlassVirtualKeyboard size="sm" className="mt-4 w-full" /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <div className="h-[700px]" /><GlassBackToTop className="bottom-24" after={200} />
    <GlassDock aria-label="Desk" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">{(['calendar', 'clock', 'pencil', 'trash', 'file', 'copy', 'play', 'info'] as GlyphName[]).map((g) => <GlassDockItem key={g} label={g} icon={<Glyph name={g} />} onSelect={() => (w.pressed = g)} badge={g === 'info' ? 4 : 0} />)}</GlassDock></div>
}
export function League() {
  const [items, setItems] = useState<any[]>([]); useEffect(() => { const t = setTimeout(() => setItems(['Ana', 'Jo', 'Mari', 'Leo'].map((name, i) => ({ id: name, name, score: 10 - i, onSelect: () => (w.who = name) }))), 500), u = setInterval(() => setItems((x) => x.map((o) => ({ ...o, score: o.score + (o.name === 'Leo' ? 1 : 0) }))), 700); return () => { clearTimeout(t); clearInterval(u) } }, [])
  return <GlassLeaderboard aria-label="Live" podium items={items} className="max-w-md" />
}
