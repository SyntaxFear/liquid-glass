// Clocks in what is pressed, hovered, sorted, folded; their place, moment, seconds and language changed by the page.
import { useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
export const Clocks = () => {
  const [zone, setZone] = useState<string | null>('Asia/Tokyo'), [at, setAt] = useState<string | undefined>('2026-10-16T09:00Z'), [sec, setSec] = useState(false), [h12, setH] = useState<boolean | undefined>(), [lang, setLang] = useState('en'), [list, setList] = useState([{ value: 'a', label: 'London', icon: <GlassAnalogClock size="sm" variant="bare" className="w-8" at="2026-10-16T09:00Z" timeZone="Europe/London" /> }, { value: 'b', label: 'Tokyo', icon: <GlassAnalogClock size="sm" variant="bare" className="w-8" at="2026-10-16T09:00Z" timeZone="Asia/Tokyo" /> }])
  const same = { timeZone: zone ?? undefined, at, seconds: sec, locale: lang }
  return <main className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-4 p-6"><GlassTimeZonePicker aria-label="Zone" value={zone} onValueChange={setZone} />
    <div className="flex flex-wrap gap-2"><GlassButton onClick={() => setAt('2026-10-16T20:45Z')}>Evening</GlassButton><GlassButton onClick={() => setAt(undefined)}>Now</GlassButton><GlassButton onClick={() => setAt('nonsense')}>Bad</GlassButton><GlassButton onClick={() => setSec(!sec)}>Seconds</GlassButton><GlassButton onClick={() => setH(h12 === undefined ? false : h12 ? undefined : true)}>Hours</GlassButton><GlassButton onClick={() => setLang(lang === 'en' ? 'ka' : lang === 'ka' ? 'ar-EG' : 'en')}>Language</GlassButton></div>
    <div data-pair="" className="flex flex-wrap items-end gap-6"><GlassAnalogClock {...same} label="There" /><GlassFlipClock {...same} hour12={h12} label="There" /></div>
    <a href="#one" className="block"><GlassCard className="flex items-center gap-4 p-4"><GlassAnalogClock {...same} size="md" /><GlassFlipClock {...same} hour12={h12} size="sm" /><span>The whole card is a link</span></GlassCard></a>
    <GlassItemGroup><GlassItem href="#two" title="A row" media={<GlassAnalogClock {...same} size="sm" className="w-10" />} meta={<GlassFlipClock {...same} hour12={h12} className="w-20" />} /></GlassItemGroup>
    <GlassSortableList aria-label="Order" items={list} onItemsChange={setList} />
    <GlassTooltip><GlassTooltipTrigger>Hover</GlassTooltipTrigger><GlassTooltipContent><GlassFlipClock {...same} size="sm" /></GlassTooltipContent></GlassTooltip>
    <GlassCollapsible><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent><GlassFlipClock seconds /><GlassAnalogClock seconds /></GlassCollapsibleContent></GlassCollapsible></main>
}
