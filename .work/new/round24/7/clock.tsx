import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
/** A clock at the right end of a head, as on any desk. */
export const Head = () => <header className="flex items-center justify-between"><h1>Good morning</h1><GlassAnalogClock seconds aria-label="Local time" /></header>
export const Widget = () => <GlassPanel className="p-4"><GlassAnalogClock seconds className="w-full" label="Here" /></GlassPanel>
export const Aside = () => <div className="flex justify-end"><GlassScrollArea aria-label="Clocks" className="h-60 w-36" data-box=""><GlassAnalogClock at="2026-10-16T09:07:38Z" timeZone="UTC" seconds label="Oslo" /></GlassScrollArea></div>
