import { useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
export const Feed = () => { const [n, set] = useState(4); (window as any).n = set; return <GlassActivityFeed items={['Ada', 'Ben', 'Cat', 'Dan'].slice(0, n).map((name, i) => ({ id: name, people: [{ name }], action: 'left', time: `2026-10-0${8 - i}T09:00` }))} /> }
export const Wide = () => <GlassMasonryGrid>{[60, 40, 90, 50, 70].map((h, i) => <GlassPanel key={i} className={`p-4 ${i === 1 ? 'col-span-2' : ''}`}><div style={{ height: h }}>{i}</div></GlassPanel>)}</GlassMasonryGrid>
