import { useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const tiles = () => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="#cfe6c3" d="M0 0h256v256H0z"/></svg>')
const items = ['One', 'Two', 'Three', 'Four'].map((label) => ({ value: label, label, icon: <i /> }))
export const Small = () => {
  const [v, set] = useState(0), [on, turn] = useState(false), [tab, go] = useState<string>('One')
  return (
    <div id="phone" className="flex w-96 origin-top-left scale-50 flex-col gap-8 p-6">
      <div id="slider"><RangeSlider value={v} onChange={set} label="Volume" /></div>
      <div id="switch"><Switch checked={on} onChange={turn} label="Night" /></div>
      <GlassTabBar aria-label="Parts" value={tab} onValueChange={go} items={items} />
      <GlassMap aria-label="Shops" tiles={tiles} places={[{ label: 'Shop', lat: 38.2, lng: -33 }]} defaultValue={{ lat: 38.2, lng: -33, zoom: 13 }} className="h-80" />
      <output>{JSON.stringify({ v: Math.round(v), on, tab })}</output>
    </div>
  )
}
