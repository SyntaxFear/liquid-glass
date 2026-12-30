import { useState } from 'react'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
const L = Array.from({ length: 14 }, (_, i) => ({ time: i * 4, text: `Line ${i + 1} of the song` }))
export const Song = () => { const [at, set] = useState(0); return <GlassLyrics lines={L} value={at} onValueChange={set} className="h-72 w-80" /> }
export const Bare = () => { const [at, set] = useState(0); return <GlassLyrics variant="bare" size="sm" lines={L} value={at} onValueChange={set} className="h-60 w-80" /> }
