import { useEffect, useState } from 'react'

import { GlassWordCloud, type GlassWordCloudProps } from '@/components/liquid-glass/glass-word-cloud'

type W = Window & { use?: (o: Partial<GlassWordCloudProps>) => void; told?: unknown[] }
const w = () => window as W

const data = [
  { label: 'garden', value: 16 },
  { label: 'quiet', value: 64 },
  { label: 'breakfast', value: 36, tone: 'orange' as const },
  { label: 'the view', value: 9 },
  { label: 'slow', value: 4, tone: 'green' as const },
]

export const Basic = () => <GlassWordCloud aria-label="What guests wrote" data={data} />
export const Many = () => <GlassWordCloud aria-label="Many" data={Array.from({ length: 420 }, (_, i) => ({ label: `word${(i * 7919) % 1000}${'x'.repeat(i % 5)}`, value: 1000 / (i + 1) }))} />
export const Empty = () => <GlassWordCloud aria-label="None" data={[]} />
export const Long = () => (
  <GlassWordCloud
    aria-label="Long"
    data={[
      { label: 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen und noch viel mehr als das', value: 9 },
      { label: 'سهولة الوصول إلى المنزل', value: 8 },
      { label: '🏡', value: 7 },
      { label: 'ความเงียบ', value: 5 },
      { label: '静かな朝', value: 5 },
    ]}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassWordCloudProps>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassWordCloud id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-xl" aria-label="What guests wrote" data={data} onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The one that is read is the parent's, and it says no. */
export const Refusing = () => <GlassWordCloud id="mine" aria-label="What guests wrote" data={data} active={null} onActiveChange={(i) => (w().told ??= []).push(i)} />
/** It renders again and again, with words written in render. */
export const Again = () => {
  const [n, set] = useState(0)
  useEffect(() => {
    const id = setInterval(() => set((n) => n + 1), 50)
    return () => clearInterval(id)
  }, [])
  return <GlassWordCloud id="mine" data-n={n} aria-label="What guests wrote" data={data.map((one) => ({ ...one }))} />
}
