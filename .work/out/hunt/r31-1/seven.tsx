import { useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const photo = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#f2c14e"/><circle cx="${60 + i * 11}" cy="150" r="50" fill="#2f6f8f"/></svg>`)}`
const pics = Array.from({ length: 24 }, (_, i) => photo(i))
const files = [{ name: 'Pier.svg', src: photo(3), size: 3000 }, { name: 'Notes.md', src: 'data:text/plain,Hello%20pier', size: 12 }]
export const Glass = () => { const [v, setV] = useState(6); return <main className="relative isolate grid grid-cols-2 gap-4 p-5"><span aria-hidden className="absolute top-20 left-40 -z-10 size-72 rounded-full bg-[#0a84ff]" />
  <GlassLyrics value={v} onValueChange={setV} className="h-52" lines={['Row the boat', 'Over the bay', 'Home by the evening', 'Light on the pier'].map((text, i) => ({ time: i * 5, text }))} />
  <GlassViewer360 alt="A ball" images={pics} ratio={2} className="max-w-72" />
  <GlassTreeTable aria-label="Boats" selectable defaultExpanded={['a']} defaultSelected={['b']} columns={[{ accessor: 'name', header: 'Boat' }, { accessor: 'n', header: 'Seats', align: 'end' }]} data={[{ id: 'a', name: 'Sail', n: 9, children: [{ id: 'b', name: 'Tern', n: 4 }, { id: 'c', name: 'Gull', n: 5 }] }, { id: 'd', name: 'Motor', n: 6 }] as any} />
  <GlassHotspots aria-label="Pier" className="max-w-72"><img src={photo(8)} width={400} height={300} alt="Pier" className="h-auto w-full rounded-3xl" /><GlassHotspot x={40} y={40} label="Ball"><GlassPopoverTitle>Ball</GlassPopoverTitle><p>Blue, of wool.</p></GlassHotspot><GlassHotspot x={80} y={70} label="Sand" mark="2" /></GlassHotspots>
  <GlassQuickLook files={files}><div className="flex">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook></main> }
// A viewer whose photos come from an API, a note written in a hotspot's card, a file renamed while it is looked at
export const Odd = () => { const [p, setP] = useState<string[]>([]), [t, setT] = useState(''), [fs, setFs] = useState(files); (window as any).photos = () => setP(pics); (window as any).rename = () => setFs((l) => l.map((f, i) => i ? { ...f, name: 'Better.md' } : f))
  return <main className="max-w-md p-4"><GlassViewer360 alt="A ball" images={p} autoPlay className="max-w-60" /><GlassHotspots aria-label="P"><img src={photo(8)} width={400} height={300} alt="P" className="h-auto w-full" /><GlassHotspot x={50} y={20} label="Note"><GlassInput aria-label="Your note" value={t} onChange={(e: any) => setT(e.target.value)} /></GlassHotspot></GlassHotspots><p data-t="">{t}</p>
  <GlassQuickLook files={fs}><div className="flex">{fs.map((f, i) => <GlassQuickLookItem key={i} index={i} />)}</div></GlassQuickLook></main> }
