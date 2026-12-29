import { useState } from 'react'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = window as any
const H = ['#c33', '#2a2', '#33c', '#c80', '#828', '#088']
const pic = (c: string, t: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640"><rect width="360" height="640" fill="${c}"/><text x="60" y="330" font-size="60" fill="white">${t}</text></svg>`)}`
const one = (name: string, i: number, k = 2): GlassStoryPerson => ({ id: name, name, stories: Array.from({ length: k }, (_, j) => ({ id: name + j, src: pic(H[(i + j) % 6], name + j), alt: name + ' ' + j, caption: 'Caption ' + j, when: '2h' })) })
w.one = one
const names = ['Ana', 'Ben', 'Cy', 'Dan']
const make = (n: number) => Array.from({ length: n }, (_, i) => one(names[i] ?? 'P' + i, i))
const S = ({ n }: { n: number }) => {
  const [people, set] = useState(() => make(n)); w.set = set
  return <div className="flex flex-col gap-4"><GlassPageHeader title="Team" description="What everybody is up to" /><GlassStoryViewer people={people} duration={600} onOpenChange={(o, d: any) => { w.log = [...(w.log ?? []), [o, d?.reason]] }} actions={(p) => <GlassInput size="lg" aria-label={'Answer ' + p.name} className="w-full" />} /></div>
}
export const One = () => <S n={1} />
export const Two = () => <S n={2} />
export const Four = () => <S n={4} />
export const Forty = () => <S n={40} />
export const Hundred = () => <S n={120} />
