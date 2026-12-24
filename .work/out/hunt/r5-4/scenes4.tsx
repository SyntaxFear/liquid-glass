// @ts-nocheck
import { useEffect, useState } from 'react'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
const kcols = [{ value: 'a', label: 'To do' }, { value: 'b', label: 'Doing' }, { value: 'c', label: 'Done' }]
const kcards = (n) => Array.from({ length: n }, (_, i) => ({ value: 'w' + i, label: 'Card ' + i, column: i % 3 === 2 ? 'b' : 'a' }))
const events = [{ value: 'x', label: 'Dentist', start: '2026-10-14T09:00', end: '2026-10-14T10:30' }, { value: 'z', label: 'Off', start: '2026-10-15' }]
const Menu = () => <nav className="w-24 shrink-0 rounded-xl bg-current/5 p-3">Menu</nav>
export const kan = () => <div className="flex h-[420px] w-full gap-4"><Menu /><GlassKanban aria-label="k" className="flex-1" defaultColumns={kcols} defaultCards={kcards(30)} renderCard={(c) => <div className="flex items-center justify-between">{c.label}{c.value === 'w0' && <GlassButton size="sm">Go</GlassButton>}</div>} /></div>
export const col = () => <div className="flex h-[560px] w-full flex-col gap-4"><p>Head</p><GlassKanban aria-label="k" className="flex-1" defaultColumns={kcols} defaultCards={kcards(12)} /><p data-foot>Foot</p></div>
export const evcol = () => <div className="flex h-[560px] w-full flex-col gap-4"><p>Head</p><GlassEventCalendar className="flex-1" defaultEvents={events} defaultDate="2026-10-14" today="2026-10-14" /><p data-foot>Foot</p></div>
export const evrow = () => <div className="flex w-full gap-4"><Menu /><GlassEventCalendar className="flex-1" defaultEvents={events} defaultDate="2026-10-14" today="2026-10-14" /></div>
export const krow = () => <div className="flex w-full gap-4"><Menu /><GlassKanban aria-label="k" className="flex-1" defaultColumns={kcols} defaultCards={kcards(12)} /></div>
