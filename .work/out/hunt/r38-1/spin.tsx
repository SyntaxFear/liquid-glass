import { useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const set = (hue: number) => Array.from({ length: 12 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect x="${40 + i * 5}" y="50" width="80" height="100" fill="hsl(${hue} 60% 50%)"/></svg>`)}`)
const oak = set(30), blue = set(210)
/** A shop's page: the colour that is chosen has its photos, and one of them has none. */
export function Colours() {
  const [images, setImages] = useState(oak); const [n, setN] = useState(0)
  Object.assign(window, { photos: (k: string) => setImages(k === 'none' ? [] : k === 'blue' ? blue : oak), told: n })
  return <main className="p-6"><GlassViewer360 alt="A chair" images={images} onValueChange={() => setN((x) => x + 1)} className="max-w-64" /></main>
}
