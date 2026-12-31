import { useEffect, useMemo, useState } from 'react'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const w = window as any; w.log = []
const log = (...x: unknown[]) => void w.log.push(x)

// A ticket that leans: how many, how good, and off with it.
export function Ticket() {
  const [n, setN] = useState<number | null>(2), [stars, setStars] = useState<number | null>(null), [vol, setVol] = useState(40), [gone, setGone] = useState(false)
  return <div className="relative isolate flex min-h-[30rem] w-full items-center justify-center p-4"><span aria-hidden className="absolute top-2 right-[14%] -z-10 size-44 rounded-full bg-[#ff375f]" /><span aria-hidden className="absolute bottom-0 left-[12%] -z-10 size-52 rounded-full bg-[#0a84ff]" />
    {gone ? <p>Given back</p> : <GlassTiltCard className="flex w-80 max-w-full flex-col gap-4 p-5"><GlassTiltLayer depth={40}><div className="flex items-center justify-between"><h3 className="text-xl font-semibold">Night at the opera</h3><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm" aria-label="More">...</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => log('share')}>Share</GlassMenuItem><GlassMenuItem onSelect={() => log('move')}>Move</GlassMenuItem></GlassMenuContent></GlassMenu></div></GlassTiltLayer>
      <GlassRating aria-label="Stars" value={stars} onValueChange={(v) => { log('stars', v); setStars(v) }} />
      <RangeSlider label="Loudness" value={vol} onChange={(v) => { log('vol', v); setVol(v) }} />
      <GlassTiltLayer depth={24}><GlassNumberInput variant="soft" aria-label="Seats" min={1} max={6} value={n} onValueChange={(v) => { log('n', v); setN(v) }} /></GlassTiltLayer>
      <GlassPopconfirm title="Give it back?" confirmLabel="Give back" cancelLabel="Keep" tone="red" variant="soft" onConfirm={() => { log('back'); setGone(true) }}>Give back</GlassPopconfirm></GlassTiltCard>}</div>
}
// Settings: the language of the page turns words, numbers and the direction of the cards beside it.
export function Abroad() {
  const [lang, set] = useState('en')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  return <div className="flex w-full max-w-md flex-col gap-4 p-4"><GlassItemGroup aria-label="Settings"><GlassItem title="Language" description="Of the whole app" actions={<GlassLanguageSwitcher variant="plain" size="sm" align="end" languages={['en', 'de', 'ka', 'ar', 'ja']} value={lang} onValueChange={(v) => { log('lang', v); set(v) }} />} /></GlassItemGroup>
    <GlassCountryPicker aria-label="Country" defaultValue="DE" className="w-full" onValueChange={(v) => log('country', v)} />
    <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} className="w-full" hours={Array.from({ length: 9 }, (_, i) => ({ time: `2026-10-16T${String(12 + i).padStart(2, '0')}:00`, temperature: 14 + i, condition: 'rain' as const, rain: 0.4 }))} days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }]} />
    <GlassWorldClock aria-label="Places" at="2026-10-16T09:00Z" home="Europe/London" cities={[{ timeZone: 'Asia/Tokyo' }, { timeZone: 'America/New_York' }]} />
    <GlassReceipt title="North" items={[{ id: 'a', title: 'Mug', price: 1240.5, quantity: 2 }]} payments={[{ label: 'Visa', amount: 2481 }]} /></div>
}
// Files: found by name, renamed in their place, ticked and thrown away by a bar.
type F = { id: string; name: string; size: number; children?: F[] }
const FILES: F[] = [{ id: 'photos', name: 'Photos', size: 40, children: [{ id: 'summer', name: 'Summer', size: 30, children: [{ id: 'boat', name: 'Boat.mov', size: 20 }, { id: 'pier', name: 'Pier.mov', size: 10 }] }, { id: 'jeep', name: 'Jeep.jpg', size: 10 }] }, { id: 'letters', name: 'Letters', size: 5, children: [{ id: 'ana', name: 'Ana.txt', size: 5 }] }, { id: 'map', name: 'Map.pdf', size: 9 }]
const find = (rows: F[], q: string): F[] => rows.flatMap((r) => { const inside = r.children ? find(r.children, q) : []; return r.name.toLowerCase().includes(q) ? [r] : inside.length ? [{ ...r, children: inside }] : [] })
const without = (rows: F[], ids: string[]): F[] => rows.filter((r) => !ids.includes(r.id)).map((r) => r.children ? { ...r, children: without(r.children, ids) } : r)
const rename = (rows: F[], id: string, name: string): F[] => rows.map((r) => r.id === id ? { ...r, name } : r.children ? { ...r, children: rename(r.children, id, name) } : r)
export function Files() {
  const [all, setAll] = useState(FILES), [q, setQ] = useState(''), [open, setOpen] = useState<string[]>(['photos']), [sel, setSel] = useState<string[]>([]), [edit, setEdit] = useState<string | null>(null)
  const data = useMemo(() => q ? find(all, q.toLowerCase()) : all, [all, q])
  const columns = useMemo<GlassTreeTableColumn<F>[]>(() => [{ accessor: 'name', header: 'Name', cell: (r) => <GlassContextMenu><GlassContextMenuTrigger asChild><span className="flex min-w-0"><GlassEditableText as="span" label={`Name of ${r.name}`} value={r.name} editing={edit === r.id} onEditingChange={(on) => { log('edit', r.id, on); setEdit(on ? r.id : null) }} onSave={(name) => { log('save', r.id, name); setAll((a) => rename(a, r.id, name)) }} /></span></GlassContextMenuTrigger><GlassContextMenuContent aria-label={r.name}><GlassMenuItem onSelect={() => setEdit(r.id)}>Rename</GlassMenuItem><GlassMenuItem destructive onSelect={() => setAll((a) => without(a, [r.id]))}>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu> }, { accessor: 'size', header: 'Size', align: 'end', width: 70 }], [edit])
  return <div className="flex w-full max-w-md flex-col gap-3 p-4"><GlassInput type="search" aria-label="Find" value={q} onChange={(e) => setQ(e.target.value)} className="w-full" />
    <GlassTreeTable aria-label="Files" columns={columns} data={data} expanded={open} onExpandedChange={(e) => { log('open', e); setOpen(e) }} selectable selected={sel} onSelectedChange={(s) => { log('sel', s); setSel(s) }} />
    <GlassActionBar count={sel.length} onClear={() => setSel([])}><GlassToolbarButton priority={1} label="Delete" icon={<i>x</i>} destructive onSelect={() => { setAll((a) => without(a, sel)); setSel([]) }} /></GlassActionBar></div>
}
// Houses: chips and a slider say which points stay; the one that is read opens in a dialog.
const H = Array.from({ length: 30 }, (_, i) => ({ name: `House ${i}`, km: Math.round((0.3 + 9 * ((i * 0.618) % 1)) * 10) / 10, price: 80 + ((i * 37) % 160), place: ['Water', 'Town', 'Hills'][i % 3] }))
export function Houses() {
  const [most, setMost] = useState(10), [on, setOn] = useState(['Water', 'Town', 'Hills']), [at, setAt] = useState<number | null>(null)
  const data = useMemo(() => H.filter((h) => h.km <= most && on.includes(h.place)), [most, on])
  return <GlassPanel className="flex w-full max-w-lg flex-col gap-4 p-5"><GlassChipGroup aria-label="Where">{['Water', 'Town', 'Hills'].map((x) => <GlassChip key={x} pressed={on.includes(x)} onPressedChange={(p) => setOn((a) => p ? [...a, x] : a.filter((y) => y !== x))}>{x}</GlassChip>)}</GlassChipGroup><RangeSlider label="At most" value={most} onChange={setMost} min={0} max={10} />
    <GlassScatterPlot aria-label="Houses" data={data} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" active={at} onActiveChange={(i) => { log('at', i, i === null ? null : data[i]?.name); setAt(i) }} />
    <p id="read">{at === null ? 'Nothing read' : data[at]?.name ?? 'GONE'}</p>
    <GlassDialog><GlassDialogTrigger>Book it</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{at === null ? 'Which house?' : data[at]?.name}</GlassDialogTitle><GlassScatterPlot aria-label="In the dialog" data={data} x="km" y="price" label="name" height={160} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></GlassPanel>
}
// The end of a page: a letter one can ask for, the terms in a dialog, the language that opens upwards, and the way back up.
export function End() {
  const [lang, set] = useState('en')
  return <div><main className="h-[1400px] p-4"><p>Top</p></main><GlassFooter><GlassFooterBrand href="#top" description="Slow travel.">Wayfare</GlassFooterBrand>
    <GlassFooterLinks>{['Trips', 'Company'].map((t) => <GlassFooterGroup key={t} title={t} onOpenChange={(o) => log(t, o)}><GlassFooterLink href="#a">{t} one</GlassFooterLink><GlassFooterLink href="#b">{t} two</GlassFooterLink></GlassFooterGroup>)}</GlassFooterLinks>
    <GlassForm className="max-w-sm" onSubmit={async (v: any) => { log('mail', v); await new Promise((r) => setTimeout(r, 300)); if (v.email.startsWith('no')) return { email: 'That address has it already.' } }}><GlassField name="email"><GlassFieldLabel>Our letter</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your address.</GlassFieldError><GlassFieldError match="typeMismatch">Not an address.</GlassFieldError></GlassField><GlassFormMessage sent="You are in." /><GlassFormSubmit>Send it</GlassFormSubmit></GlassForm>
    <GlassFooterEnd>© 2026 Wayfare<GlassDialog><GlassFooterLink asChild><button type="button" onClick={() => log('terms')}>Terms</button></GlassFooterLink></GlassDialog><GlassDialog><GlassDialogTrigger asChild><GlassFooterLink asChild><button type="button">Privacy</button></GlassFooterLink></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Privacy</GlassDialogTitle><p>None of it leaves.</p><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog><GlassFooterActions><GlassLanguageSwitcher variant="plain" size="sm" side="top" align="end" languages={['en', 'de', 'fr', 'ka']} value={lang} onValueChange={(v) => { log('lang', v); set(v) }} /></GlassFooterActions></GlassFooterEnd></GlassFooter><GlassBackToTop /></div>
}
