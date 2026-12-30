import { useState } from 'react'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
const w = window as any
export const D = () => {
  const [p, set] = useState<any>({ size: 'md' }); w.set = (x: any) => set((o: any) => ({ ...o, ...x }))
  const work = ({ progress }: any) => new Promise<void>((ok) => { w.tell = progress; w.end = ok })
  return <main className="relative isolate h-80 p-6"><div aria-hidden className="absolute top-0 left-0 -z-1 size-40 bg-[#ff9f0a]" /><div className="flex items-center gap-3"><GlassDownloadButton onDownload={work} {...p} /><GlassLikeButton defaultPressed count={41} {...p} iconOnly={undefined} material={undefined} label={undefined} /><span>beside</span></div></main>
}
