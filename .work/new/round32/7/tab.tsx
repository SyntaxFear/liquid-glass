import { useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const T = Array.from({ length: 14 }, (_, i) => ({ id: `t${i}`, title: `Song ${i}`, artist: 'Loma', src: `/no${i}.mp3`, duration: 100 }))
export const L = () => {
  const [o, s] = useState('a'), [v, set] = useState('t9')
  ;(window as any).put = set
  return <main className="p-4"><GlassTabs aria-label="View" value={o} onValueChange={s} options={[{ value: 'a', label: 'About' }, { value: 'b', label: 'Songs' }]} />
    <GlassPanel className="mt-4 p-4"><div hidden={o !== 'a'}>About</div><div hidden={o !== 'b'}><GlassPlaylist tracks={T} title="Album" value={v} onValueChange={set} /></div></GlassPanel></main>
}
