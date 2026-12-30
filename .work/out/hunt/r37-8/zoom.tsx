import { useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const O = ['Day', 'Week', 'Month', 'Year'].map((l) => ({ value: l, label: l }))
const All = () => { const [v, set] = useState(10), [on, sw] = useState(false), [t, tab] = useState('Day'), [b, bar] = useState('Day'); (window as any).got = () => ({ v, on, t, b })
  return <div className="flex w-[333.4px] flex-col gap-6"><RangeSlider label="Volume" value={v} onChange={set} /><div data-sw=""><Switch checked={on} onChange={sw} label="On" /></div><GlassTabs aria-label="Range" value={t} onValueChange={tab} options={O} className="w-full" /><GlassTabBar aria-label="Bar" value={b} onValueChange={bar} items={O.map((o) => ({ ...o, icon: <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg> })) as any} {...({ options: O } as any)} /></div> }
export const Page = () => <main id="m" className="p-8"><div id="box"><All /></div></main>
export const Pane = () => { const [o, set] = useState(false); (window as any).open_ = set; return <main className="p-8"><GlassDialog open={o} onOpenChange={set}><GlassDialogContent className="w-[420px]"><GlassDialogTitle>Sound</GlassDialogTitle><div id="box"><All /></div></GlassDialogContent></GlassDialog></main> }
