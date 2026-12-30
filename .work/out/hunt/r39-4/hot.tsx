import { useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="${c}" d="M0 0h1200v800H0z"/><circle cx="600" cy="400" r="200" fill="#fff"/></svg>`)}`
export const Room = () => {
  const [n, set] = useState(0), [room, setRoom] = useState('blue'), [on, setOn] = useState(true)
  return <div className="flex flex-col gap-4"><GlassTabs aria-label="Room" size="sm" value={room} onValueChange={setRoom} options={[{ value: 'blue', label: 'Blue' }, { value: 'red', label: 'Red' }]} />
    {on && <GlassHotspots aria-label="Room"><img src={pic(room)} width={1200} height={800} alt="" className="h-auto w-full" />
      <GlassHotspot key={room} defaultOpen side="right" x={50} y={50} label="Chair"><GlassPopoverTitle>Chair {n}</GlassPopoverTitle><GlassPopoverDescription>{'Oak, made by hand in the valley. '.repeat(1 + (n % 3))}</GlassPopoverDescription><GlassButton size="sm" onClick={() => set(n + 1)}>Add</GlassButton></GlassHotspot></GlassHotspots>}
    <GlassMagnifier className="max-w-xs"><img src={pic(room)} alt="Room under the lens" /></GlassMagnifier><GlassButton onClick={() => setOn((o) => !o)}>Picture</GlassButton></div>
}
