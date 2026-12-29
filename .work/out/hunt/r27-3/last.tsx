import { useState } from 'react'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
const T = Array.from({ length: 12 }, (_, i) => ({ value: 't' + i, label: 'Letter number ' + i }))
export const Tabs = () => { const [n, s] = useState(0); return <div><GlassBrowserTabs aria-label="F" defaultItems={T} onAdd={() => s(n + 1)} /><button id="x">x</button></div> }
export const Mix = () => { const [log, set] = useState<string[]>([]); return <div className="flex flex-col gap-4">
  <GlassHotspots aria-label="B" className="h-60 bg-[#7ac]">{[8, 50, 92].map((x) => <GlassHotspot key={x} x={x} y={50} label={'P' + x} side="right">Words about it that take some room.</GlassHotspot>)}</GlassHotspots>
  <GlassThemeSwitcher options={['light', 'dark']} />
  <GlassXYPad aria-label="Pad" defaultValue={{ x: 10, y: 10 }} onValueCommit={(v) => set((l) => [...l, v.x + ',' + v.y])} />
  <div className="flex items-center gap-3"><GlassAnalogClock timeZone="Asia/Tokyo" /><GlassFlipClock timeZone="Asia/Tokyo" /></div>
  <GlassMagnifier className="h-40"><p className="p-4">Small print that nobody reads</p></GlassMagnifier>
  <output>{log.join(' ')}</output><div className="h-[900px]" /></div> }
