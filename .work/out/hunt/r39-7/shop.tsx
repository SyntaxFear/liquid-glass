import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const w = window as any
function useScreen(first: any) { const [s, set] = useState<any>(() => w.S ?? first); const put = (x: any) => set((was: any) => ({ ...was, ...(typeof x === 'function' ? x(was) : x) })); useEffect(() => { w.S = s; w.put = put }, [s]); return [s, put] as const }

const turnOf = (hue: number, n = 24) => Array.from({ length: n }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 200 200"><ellipse cx="100" cy="165" rx="70" ry="14" opacity=".15"/><rect x="${100 - 60 * Math.abs(Math.cos((i / n) * 6.283)) - 12}" y="50" width="${120 * Math.abs(Math.cos((i / n) * 6.283)) + 24}" height="110" rx="10" fill="hsl(${hue} 60% ${45 + 12 * Math.sin((i / n) * 6.283)}%)"/><circle cx="${100 + 60 * Math.sin((i / n) * 6.283)}" cy="100" r="12" fill="#fff" opacity="${Math.cos((i / n) * 6.283) > -0.1 ? 1 : 0.15}"/></svg>`)}`)
const text = (t: string) => `data:text/plain,${encodeURIComponent(t)}`
const FILES = [
  { name: 'Assembly.md', size: 640, src: text('# Assembly\n\nFour legs, eight screws.\n') },
  { name: 'Colour card.svg', size: 2400, src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="#f6b38b" d="M0 0h450v600H0z"/><path fill="#2f6f8f" d="M450 0h450v600H450z"/></svg>')}` },
  { name: 'Measures.csv', size: 300, src: text('What,cm\nHeight,84\nWidth,52\n') },
  { name: 'Care.txt', size: 120, src: text('Wipe it with a damp cloth.') },
]
/** The page of a chair: its photos once round, colours, a card with its measures, its papers, a long text below. */
export const Shop = () => {
  const [s, put] = useScreen({ colour: 'red', photos: null, angle: 0, flipped: false, files: 3, late: false, more: false, dark: false })
  const [index, setIndex] = useState(0)
  useEffect(() => { if (!s.photos) { const t = setTimeout(() => put({ photos: s.colour }), 600); return () => clearTimeout(t) } }, [s.photos, s.colour])
  const hue = ({ red: 5, blue: 210, green: 140 } as any)[s.photos]
  return <div className={`relative isolate bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white ${s.dark ? 'dark' : ''}`}>
    <GlassScrollProgress className="z-60" />
    <GlassNavbar brand="Loma chairs" className="sticky top-2 z-50 mx-4">{[]}</GlassNavbar>
    <main className="mx-auto max-w-3xl p-5">
      {s.late && <p className="mb-4 rounded-2xl bg-amber-200 p-4 text-neutral-900">Not in stock until March.</p>}
      <section className="flex flex-wrap items-start gap-6 rounded-3xl bg-[linear-gradient(120deg,#ffd6a5,#ff8fab,#8ec5ff)] p-5 dark:bg-[linear-gradient(120deg,#5b2a86,#1e3a8a,#0f766e)]">
        <GlassViewer360 alt="A chair of oak" images={s.photos ? turnOf(hue) : []} value={s.angle} onValueChange={(angle) => put({ angle })} className="w-72" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <GlassTabs aria-label="Colour" value={s.colour} onValueChange={(colour: string) => put({ colour, photos: null })} options={['red', 'blue', 'green'].map((v) => ({ value: v, label: v }))} />
          <GlassFlipCard aria-label="Measures" className="h-44 w-64 max-w-full p-5" flipped={s.flipped} onFlippedChange={(flipped) => put({ flipped })} front={<div><p className="pe-8 text-[17px] font-semibold">Chair in {s.colour}</p><p className="mt-2 text-sm">€ 240, seen from {Math.round(s.angle)}°</p></div>} back={<div><p className="pe-8 text-[17px] font-semibold">Measures</p><p className="mt-2 text-sm">84 by 52 cm, 4.2 kg</p></div>} />
          <GlassCard className="p-4 text-sm">Sent in two days</GlassCard>
        </div>
      </section>
      <h2 className="mt-6 mb-3 text-[17px] font-semibold">Papers, {s.files}</h2>
      <GlassQuickLook files={FILES.slice(0, s.files)} index={index} onIndexChange={setIndex}>
        <GlassItemGroup className="max-w-sm">{FILES.slice(0, s.files).map((f, i) => <GlassItem key={f.name} asChild title={f.name} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup>
      </GlassQuickLook>
      <div className="my-5 flex flex-wrap gap-3"><GlassButton onClick={() => put({ files: s.files === 4 ? 2 : s.files + 1 })}>Papers</GlassButton><GlassButton onClick={() => put({ late: !s.late })}>Notice</GlassButton><GlassButton onClick={() => put({ more: !s.more })}>Read more</GlassButton></div>
      <article className="space-y-4">{Array.from({ length: s.more ? 40 : 14 }, (_, i) => <p key={i}>It was drawn in Tbilisi and is made of oak from the hills, one at a time, by three people who have done little else for nine years.</p>)}</article>
    </main>
  </div>
}
