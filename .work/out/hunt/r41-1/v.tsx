import { useState } from 'react'
import { all, ws, ic, pics, goods, flows } from './parts'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassShareSheet, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger, GlassShareSheetActions, GlassShareSheetAction } from '@/components/liquid-glass/glass-share-sheet'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
void all
const M = ({ children }: any) => <main className="grid grid-cols-[minmax(0,1fr)] gap-6 p-4">{children}</main>
const N = (n: number, f: any) => Array.from({ length: n }, (_, i) => f(i))
const names = ['Ana', 'Bernadette Constantinescu', 'Chen', 'Dmitri', 'Elisabeth', 'Farid', 'Georgia']
export const One = () => <M>
  <div className="flex flex-wrap items-center gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <GlassWorkspaceSwitcher key={s} size={s} workspaces={N(30, (i: number) => ({ value: 'w' + i, name: names[i % 7] + ' ' + i }))} />)}</div>
  <GlassBrowserTabs aria-label="many" defaultItems={N(30, (i: number) => ({ value: 't' + i, label: names[i % 7], icon: ic, pinned: i < 2, unsaved: i % 4 === 3, loading: i === 5 }))} onAdd={() => {}} />
  {(['sm', 'lg'] as const).map((s) => <GlassBrowserTabs key={s} size={s} variant="soft" aria-label={s} defaultItems={ws.map((w) => ({ value: w.value, label: w.name }))} className="max-w-md" />)}
  <div className="grid gap-6 md:grid-cols-2"><GlassStorageMeter label="Many" max={300e9} data={N(9, (i: number) => ({ label: names[i % 7] + i, value: (i + 1) * 5e9 }))} /><GlassStorageMeter size="sm" label="Full" max={10e9} data={[{ label: 'Photos', value: 14e9 }]} /></div>
  <GlassSankeyChart aria-label="many" height={420} data={[...N(12, (i: number) => ({ from: names[i % 7] + i, to: 'All', value: 10 + i * 7 })), ...N(9, (i: number) => ({ from: 'All', to: 'Out ' + i, value: 20 + i * 8 }))]} />
  <GlassSankeyChart aria-label="three" height={160} data={flows.slice(0, 3)} />
</M>
export const Two = () => <M>
  <GlassShareSheet><GlassShareSheetTrigger>Share it</GlassShareSheetTrigger><GlassShareSheetContent title="Ein sehr langer Titel für eine Wanderung am Hafen entlang bis zum Leuchtturm und zurück"><GlassShareSheetRow label="P">{N(30, (i: number) => <GlassShareSheetTarget key={i} label={names[i % 7]} shape="circle" badge={i % 3 ? undefined : ic} />)}</GlassShareSheetRow><GlassShareSheetActions>{N(12, (i: number) => <GlassShareSheetAction key={i} label={'Do ' + i} icon={ic} />)}</GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
  <div className="flex flex-wrap items-end gap-4">{(['sm', 'md', 'lg'] as const).map((s) => <GlassAnalogClock key={s} size={s} at={Date.UTC(2026, 1, 1, 10, 8)} timeZone="UTC" seconds label="Lisbon" />)}<GlassAnalogClock at={Date.UTC(2026, 1, 1, 10, 8)} timeZone="UTC" className="w-40" /></div>
  <GlassSeatPicker aria-label="hall" stage="Stage" size="sm" rows={N(12, (r: number) => ({ label: String.fromCharCode(65 + r), seats: N(24, (i: number) => (i === 6 || i === 17 ? null : `${String.fromCharCode(65 + r)}${i}`)) }))} />
  <div className="grid gap-4 sm:grid-cols-3">{N(3, (i: number) => <GlassTiltCard key={i} className="p-5"><GlassTiltLayer depth={40}><h3 className="text-lg font-semibold">Card {i}</h3></GlassTiltLayer><p>{names.join(', ')}</p></GlassTiltCard>)}</div>
  <GlassMasonryGrid columnWidth={220}>{N(30, (i: number) => <GlassPanel key={i} className="p-4">{names.slice(0, 1 + (i % 7)).join(', ')}</GlassPanel>)}</GlassMasonryGrid>
</M>
export const Three = () => { const [i, set] = useState(goods); return <M>
  <div className="flex h-72 items-center justify-around">{(['sm', 'md', 'lg'] as const).map((s) => <GlassRadialMenu key={s} size={s} label={s} items={names.map((label) => ({ label, icon: ic }))} />)}</div>
  <div className="grid gap-6 md:grid-cols-3"><GlassViewer360 alt="v" images={pics} ratio={16 / 9} /><GlassViewer360 alt="w" images={pics.slice(0, 3)} ring={false} className="h-64" /><GlassViewer360 alt="x" images={pics} disabled /></div>
  <div className="flex flex-wrap items-start gap-4"><GlassNumberKeypad size="sm" /><GlassNumberKeypad className="w-full max-w-60" type="decimal" /><GlassNumberKeypad size="lg" type="phone" letters /></div>
  <GlassShoppingCart className="max-h-120 max-w-md" items={[...i, ...N(12, (k: number) => ({ id: 'g' + k, title: names[k % 7] + ' Reisetasche', description: 'Gr. ' + k, price: 1234.5 * k, quantity: k }))]} onRemove={() => set([])} onQuantityChange={() => {}} currency="EUR" onCheckout={() => {}} adjustments={[{ label: 'Delivery', amount: 'Free' }]} />
</M> }
