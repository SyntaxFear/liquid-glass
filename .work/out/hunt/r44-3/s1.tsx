import { startTransition, useState } from 'react'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
const w = () => window as any
const Row = ({ v }: { v: boolean }) => { const end = performance.now() + 2; while (performance.now() < end); return <li hidden>{String(v)}</li> }
export const Post = () => {
  const [v, set] = useState(false)
  return <><GlassLikeButton pressed={v} count={41 + +v} onPressedChange={(n: boolean) => ((w().told ??= []).push(n), startTransition(() => set(n)))} />
    <ul>{Array.from({ length: 12 }, (_, i) => <Row key={i} v={v} />)}</ul></>
}
