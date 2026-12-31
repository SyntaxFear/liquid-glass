'use client'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { useState } from 'react'
const w = globalThis as any; w.L = []; const say = (s: string) => () => void w.L.push(s)
const Rows = () => { const [rows, set] = useState(['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lena', 'Omar']); return <GlassItemGroup aria-label="Mail">{rows.map((n) => <GlassContextMenu key={n}><GlassContextMenuTrigger asChild data-k={n}><GlassItem title={n} description="A line" onClick={say(n + ':click')} swipeActions={[{ label: 'Archive', removes: true, onSelect: () => { say(n + ':archive')(); set((r) => r.filter((x) => x !== n)) } }, { label: 'Mute', onSelect: say(n + ':mute') }]} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={say(n + ':copy')}>Copy</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}</GlassItemGroup> }
export const Mail = () => <><header className="sticky top-0 z-30 h-14 bg-white">Mail</header><main className="p-4 pb-28"><Rows /><div className="h-[1200px]" /></main></>
export const MailSheet = () => <main><GlassSheet defaultOpen onOpenChange={(o) => w.L.push('sheet' + o)}><GlassSheetContent><GlassSheetTitle>Mail</GlassSheetTitle><GlassSheetBody><Rows /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
const many = Array.from({ length: 30 }, (_, i) => ({ value: 'r' + i, label: 'Stop ' + i }))
export const Long = () => { const [items, set] = useState(many); return <><header className="sticky top-0 z-30 h-14 bg-white">Stops</header><main className="p-4 pb-28"><GlassSortableList aria-label="Stops" items={items} onItemsChange={(i: any) => { w.L.push(i.findIndex((x: any) => x.value === 'r2')); set(i) }} /></main><div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={['Home', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> })) as any} aria-label="App" /></div></> }
export const LongSheet = () => { const [items, set] = useState(many); return <main><GlassSheet defaultOpen onOpenChange={(o) => w.L.push('sheet' + o)}><GlassSheetContent><GlassSheetTitle>Stops</GlassSheetTitle><GlassSheetBody><GlassSortableList aria-label="Stops" items={items} onItemsChange={(i: any) => { w.L.push(i.findIndex((x: any) => x.value === 'r2')); set(i) }} /></GlassSheetBody></GlassSheetContent></GlassSheet></main> }
export const Steps = () => { const [v, setV] = useState('a'); return <main><GlassSheet defaultOpen snapPoints={[0.45, 0.9]} onOpenChange={(o) => w.L.push('sheet' + o)}><GlassSheetContent><GlassSheetTitle>Places</GlassSheetTitle><GlassSheetBody><GlassTooltip><GlassTooltipTrigger asChild><GlassButton onClick={say('btn')}>Export</GlassButton></GlassTooltipTrigger><GlassTooltipContent>Saves a file</GlassTooltipContent></GlassTooltip><RangeSlider label="Radius" defaultValue={40} onValueChange={(x: any) => { w.r = x }} /><GlassSelect aria-label="Kind" value={v} onValueChange={(x: any) => setV(x)} options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'Food' }]} />{many.map((m) => <p key={m.value} className="h-12">{m.label}</p>)}</GlassSheetBody></GlassSheetContent></GlassSheet></main> }
