import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCarousel } from '@/components/liquid-glass/glass-carousel'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
const names = Array.from({ length: 14 }, (_, i) => `Section ${i}`)
export const Rtl = () => { const [v, setV] = useState('Section 0'); void GlassToggleGroup; void GlassToggleGroupItem; return <div className="w-[320px]"><button onClick={() => setV('Section 12')}>go</button><GlassTabs aria-label="t" options={names.map((value) => ({ value, label: value }))} value={v} onValueChange={(x) => x && setV(x)} /></div> }
const pic = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="teal"/></svg>')
const I = () => <GlassImage src={pic} alt="" />
export const Pics = () => <div className="grid w-[900px] grid-cols-3 gap-4"><div id="compare"><GlassCompareSlider before={<I />} after={<I />} aria-label="c" /></div><div id="magnifier"><GlassMagnifier><I /></GlassMagnifier></div><div id="flip"><GlassFlipCard front={<I />} back={<p>Back</p>} /></div><div id="tilt"><GlassTiltCard><I /></GlassTiltCard></div><div id="stack"><GlassCardStack aria-label="s" variant="bare">{[1, 2, 3].map((i) => <I key={i} />)}</GlassCardStack></div><div id="row" className="col-span-3"><GlassCarousel aria-label="r">{[1, 2, 3].map((i) => <I key={i} />)}</GlassCarousel></div></div>
export const Slot = () => { const [v, setV] = useState<string | null>(null), [s, setS] = useState(['2026-10-05T09:00', '2026-10-05T10:00']); return <div><GlassBookingSlots aria-label="x" slots={s} value={v} onValueChange={setV} today="2026-10-01" onMonthChange={(m) => setS((a) => [...new Set([...a, `${m}-06T09:00`])])} /><p id="v">{String(v)}</p></div> }
export const Act = () => <GlassActionButton errorLabel="Not saved" onAction={async () => { await new Promise((r) => setTimeout(r, 200)); throw new Error('x') }}>Save</GlassActionButton>
