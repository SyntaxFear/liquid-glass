// The page's own example "Out of a button": a lamp's slider and its switch are one value.
import { useState } from 'react'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
export const Lamp = () => { const [v, set] = useState(80); return <GlassControlCenter aria-label="Home" className="m-10"><GlassControlSlider label="Kitchen" tone="orange" icon={<b>k</b>} value={v} onValueChange={set} /><GlassControlToggle columns={2} tone="orange" label="Kitchen" description={v ? `${v}%` : 'Off'} icon={<b>k</b>} pressed={v > 0} onPressedChange={(on) => set(on ? 80 : 0)} /></GlassControlCenter> }
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export const Filter = () => { const [v, set] = useState(300); return <div className="flex w-72 flex-col gap-4 p-8"><RangeSlider label="Rent" min={0} max={900} value={v} onChange={set} /><GlassButton>Show {Math.round(v / 7)} homes</GlassButton><GlassButton variant="soft">{`Show ${Math.round(v / 7)} homes`}</GlassButton></div> }
