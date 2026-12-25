import { useEffect, useState } from 'react'

import { GlassOrgChart, type GlassOrgChartProps, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'

type W = Window & { use?: (o: Partial<GlassOrgChartProps>) => void; told?: unknown[] }
const w = () => window as W

const items: GlassOrgItem[] = [
  { value: 'ana', label: 'Ana', description: 'Owner', children: [
    { value: 'mateo', label: 'Mateo', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki' }, { value: 'omar', label: 'Omar' }] },
    { value: 'lena', label: 'Lena', description: 'Rooms', children: [{ value: 'ines', label: 'Ines' }] },
    { value: 'tom', label: 'Tom' },
  ] },
]
const deep = (level: number, wide: number, name = 'p'): GlassOrgItem[] => Array.from({ length: wide }, (_, i) => ({ value: `${name}${i}`, label: `${name}${i}`, children: level > 1 ? deep(level - 1, wide, `${name}${i}`) : undefined }))

export const Basic = () => <GlassOrgChart aria-label="The house" items={items} />
export const Many = () => <GlassOrgChart aria-label="Many" items={[{ value: 'top', label: 'Top', children: deep(3, 5) }]} />
export const Empty = () => <GlassOrgChart aria-label="Nobody" items={[]} />
export const Long = () => (
  <GlassOrgChart
    aria-label="Long names"
    defaultValue="b"
    items={[{ value: 'a', label: 'Donaudampfschifffahrtsgesellschaft', description: 'Everything that can be said of what they do, on more than two lines of this plate', children: [
      { value: 'b', label: 'سهولة الوصول إلى المنزل', description: 'المطبخ' },
      { value: 'c', label: '🏡', children: [{ value: 'd', label: 'Maximiliane von und zu Hohenstein-Waldenburg' }] },
    ] }]}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassOrgChartProps>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassOrgChart id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-2xl" aria-label="The house" items={items} onValueChange={(v) => w().told?.push(v)} onExpandedChange={(v) => w().told?.push(v.length)} {...o} />
}
/** The parent keeps it: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<string | null>('tom')
  const [open, setOpen] = useState(['ana'])
  return (
    <div className="flex flex-col gap-6">
      <GlassOrgChart aria-label="Refuses" items={items} value={at} expanded={open} />
      <GlassOrgChart aria-label="Late" items={items} value={at} onValueChange={(v) => setTimeout(() => set(v), 80)} expanded={open} onExpandedChange={(v) => setTimeout(() => setOpen(v), 80)} />
    </div>
  )
}
