import { useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const many = ['Ada', 'Ben', 'Cat', 'Dan', 'Eva'].map((name, i) => ({ id: `g${i}`, group: 'like', people: [{ name }], action: 'liked Harbour plan', time: `2026-10-0${8 - i}T09:00` }))
const base = [{ id: 'a', people: [{ name: 'Mara Lind', href: '#m' }], action: 'moved it', time: '2026-10-12T09:00' }, { id: 'b', people: [{ name: 'Bo' }], action: 'left', time: '2026-10-11T00:00' }, ...many.map((m) => ({ ...m, time: '2026-10-08T09:00' }))]
export const Feed = () => { const [items, set] = useState<any[]>(base); const [page, setP] = useState(0); Object.assign(window, { items: set }); return <div><button>before</button><GlassActivityFeed hold items={items} onLoadMore={page < 2 ? async () => { await new Promise((r) => setTimeout(r, 200)); set((l) => [...l, { id: `p${page}`, people: [{ name: `Page ${page}` }], action: 'was here', time: '2026-09-01T10:00' }]); setP(page + 1) } : undefined} /><button>after</button></div> }
export const Grid = () => { const [n, set] = useState(7); const [c, cls] = useState(''); const [t, one] = useState(''); Object.assign(window, { n: set, cls, one }); return <GlassMasonryGrid className={c}>{Array.from({ length: n }, (_, i) => <GlassPanel key={i} className={`p-4 ${i === 1 ? t : ''}`}><button style={{ height: 40 + ((i * 37) % 90) }}>{i}</button></GlassPanel>)}</GlassMasonryGrid> }
