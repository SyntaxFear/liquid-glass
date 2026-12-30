import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
const act = (f: () => void) => { (window as any).act = f }
// a dialog of the page's own, plain, in the flow at the end of the page: comes over the glass and goes
export function Own() { const [on, set] = useState(false); useEffect(() => { act(() => set(true)); (window as any).off = () => set(false) }, []); return <div className="relative h-[560px] w-[460px] bg-[#2f6f8f] p-8"><GlassCard className="w-64 p-4"><p>By the water</p><GlassButton>Book</GlassButton></GlassCard>{on && <div className="fixed inset-0 bg-black/60"><div className="m-8 h-60 w-72 bg-[#c8402f]">Mine</div></div>}</div> }
const o = [{ value: 'a', label: 'Oslo' }, { value: 'b', label: 'Rome' }]
export const Pops = () => <div className="flex h-[560px] w-[460px] flex-col items-start gap-6 bg-[#2f6f8f] p-8"><div id="sel"><GlassSelect aria-label="City" options={o} /></div><GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent aria-label="Pop">Words</GlassPopoverContent></GlassPopover><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle></GlassDialogContent></GlassDialog></div>
export function Leak() { const [n, set] = useState(0); useEffect(() => { (window as any).go = async () => { for (let i = 0; i < 200; i++) { set(i + 1); await new Promise((r) => setTimeout(r, 20)) } set(0) } }, []); return <div className="p-4"><GlassButton>Stays</GlassButton>{n % 2 ? <GlassCard key={n} className="w-64 p-4"><GlassButton>Go {n}</GlassButton></GlassCard> : null}</div> }
