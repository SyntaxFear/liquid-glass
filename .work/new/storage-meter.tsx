import { useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassStorageMeter, type GlassStorageMeterProps } from '@/components/liquid-glass/glass-storage-meter'

const W = () => window as Window & Record<string, unknown>
const GB = 1e9
const DATA = [
  { label: 'Photos', value: 41.2 * GB },
  { label: 'Apps', value: 22.8 * GB },
  { label: 'Music', value: 6.1 * GB },
  { label: 'Mail', value: 0.2 * GB },
]

export const Basic = () => <GlassStorageMeter label="iPhone" max={128 * GB} data={DATA} />
export const Many = () => (
  <div className="flex w-full flex-col gap-6">
    <GlassStorageMeter label="Forty folders" max={1000} data={Array.from({ length: 40 }, (_, i) => ({ label: `Folder ${i + 1}`, value: 40 - i }))} />
    {Array.from({ length: 30 }, (_, i) => (
      <GlassStorageMeter key={i} tube={false} size="sm" legend={false} label={`Disk ${i + 1}`} max={100} data={[{ label: 'Used', value: i * 3 }]} format={(v) => `${v}%`} />
    ))}
  </div>
)
export const Empty = () => <GlassStorageMeter label="New disk" max={128 * GB} data={[]} />
export const Long = () => <GlassStorageMeter label="The disk in the grey box under the desk by the window of the reading room" max={128 * GB} data={[{ label: 'Photographs of the holidays in the mountains from the years before we had a telephone', value: 41 * GB }, ...DATA]} />

/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassStorageMeterProps>({ data: DATA, max: 128 * GB, label: 'iPhone' })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: GlassStorageMeterProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
  }, [])
  return <GlassStorageMeter ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} className="self-start" {...props} />
}
export const Sizes = () => (
  <div className="flex w-full flex-col gap-6">
    <GlassStorageMeter size="sm" label="sm" max={128 * GB} data={DATA} />
    <GlassStorageMeter size="lg" label="lg, six and more" max={128 * GB} data={[14, 12, 10, 9, 8, 7, 6, 5].map((n, i) => ({ label: `Kind ${i + 1}`, value: n * GB }))} />
    <GlassStorageMeter label="Too full" max={64 * GB} data={DATA} tube={false} />
    <GlassStorageMeter aria-label="None" max={0} data={DATA} className="w-60" />
  </div>
)
export const OnCard = () => (
  <div className="flex gap-6 bg-[#0a84ff] p-6">
    <GlassCard className="w-96 p-5">
      <GlassStorageMeter label="iPhone" max={128 * GB} data={DATA} />
    </GlassCard>
  </div>
)
