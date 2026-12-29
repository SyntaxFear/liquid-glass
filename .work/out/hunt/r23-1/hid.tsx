import { useState } from 'react'
import { One, Two, Sheet as ShareIt } from './size'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassControlCenter, GlassControlSlider } from '@/components/liquid-glass/glass-control-center'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
void ShareIt
const w = (typeof window === 'undefined' ? {} : window) as any
/** In a tab that is not shown yet. */
export const Hidden = () => { const [on, set] = useState(false); w.show = set; return <div id="h" style={{ display: on ? undefined : 'none' }}><One /><Two /></div> }
export const InDialog = () => { const [open, set] = useState(true); w.shut = !open; return <GlassDialog open={open} onOpenChange={(o) => set(o)}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassCountryPicker aria-label="Country" defaultValue="FR" /><GlassMonthPicker aria-label="Month" defaultValue="2026-02" /><GlassXYPad className="h-32 w-60" /><GlassControlCenter variant="bare"><GlassControlSlider orientation="horizontal" label="Vol" defaultValue={50} /></GlassControlCenter><GlassMagnifier className="h-20 w-40"><p>words</p></GlassMagnifier><GlassRadarChart aria-label="Radar" height={120} data={[{ k: 'a', v: 1 }, { k: 'b', v: 2 }, { k: 'c', v: 3 }]} x="k" series={[{ key: 'v' }]} /></GlassDialogContent></GlassDialog> }
/** People and data that come, fail and come again; the one with the focus goes. */
export const Data = () => { const [n, set] = useState<any>(null); w.data = set
  return <div className="flex w-full flex-col gap-3"><GlassOrgChart aria-label="Org" defaultValue="b" items={n ? n.org : []} /><GlassJsonViewer aria-label="Json" data={n ? n.json : null} /><GlassRadarChart aria-label="Radar" data={n ? n.radar : []} x="k" series={[{ key: 'v' }]} /><GlassFlipCard key={n?.k} aria-label="Card" className="p-4" front={n?.k ?? 'Loading'} back="b" /></div> }
