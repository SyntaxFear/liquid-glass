import { useState } from 'react'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const rows = Array.from({ length: 60 }, (_, i) => ({ id: i }))
const Pop = () => <GlassPopover><GlassPopoverTrigger>Details</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>Order 12</GlassPopoverTitle><p className="h-40">Paid</p></GlassPopoverContent></GlassPopover>
/** A list with a button that floats over it, as "New" does. Left: the line, right: the fade. */
export const Lists = () => <main className="grid grid-cols-2 gap-8 p-6">{(['line', 'none'] as const).map((e) => <div key={e} data-side={e} className="relative"><GlassScrollArea aria-label={e} edges={e} className="h-96 rounded-2xl border border-black/10" contentClassName="p-4">{rows.map((r) => <div key={r.id} className="h-12">{r.id % 6 ? '' : `Order ${r.id}`}</div>)}</GlassScrollArea><GlassButton surface="liquid" size="lg" className="absolute! right-6 bottom-6 w-40">New</GlassButton><GlassCard surface="liquid" className="absolute! top-24 left-28 h-32 w-48">Card</GlassCard></div>)}</main>
export const Pops = () => <main className="grid grid-cols-2 gap-8 p-6">{(['line', 'none'] as const).map((e) => <div key={e} data-side={e} className="relative"><GlassScrollArea aria-label={e} edges={e} className="h-96 rounded-2xl border border-black/10" contentClassName="p-4">{rows.map((r) => <div key={r.id} className="flex h-24 items-start">Order {r.id} {r.id === 5 && <Pop />}</div>)}</GlassScrollArea></div>)}</main>
