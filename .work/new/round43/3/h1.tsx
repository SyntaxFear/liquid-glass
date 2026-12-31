import { useState } from 'react'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import A from '@/docs/demos/glass-page-header-basic'
import B from '@/docs/demos/glass-page-header-plain'
const W = () => window as any
export const Pile = () => <><GlassCardStack controls={false} aria-label="x">{['a', 'b', 'c'].map((t) => <p key={t}>{t}</p>)}</GlassCardStack><button>after</button></>
export const Demos = () => <div className="flex flex-col gap-8"><A /><B /></div>
const Fill = () => <div>{Array.from({ length: 16 }, (_, i) => <div key={i} className={`mb-3 h-28 rounded-2xl p-4 text-white ${['bg-[#0f766e]', 'bg-[#be123c]', 'bg-[#fde68a]'][i % 3]}`}>Row {i}</div>)}</div>
/** The page's own code. */
export function Page() {
  const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x }))
  return <main className="px-4"><GlassPageHeader title="Svaneti" id="h" data-k="1" ref={(e) => { W().el = e }} description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Share</GlassSoftButton>} {...o}><button id="chip">Chip</button></GlassPageHeader><Fill /></main>
}
const S = (surface: any) => () => <main className="px-4"><GlassPageHeader surface={surface} level={4} title={<>A long name of a <em>page</em> that has no room</>} back={<GlassPageHeaderBack asChild className="mine"><button onClick={() => { W().went = (W().went ?? 0) + 1 }}>All the trips of this year and the last</button></GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" iconOnly aria-label="a">A</GlassSoftButton><GlassSoftButton size="lg" variant="solid">Book</GlassSoftButton></>} /><Fill /></main>
export const Liquid = S('liquid'); export const Hybrid = S('hybrid'); export const Clear = S('clear')
export const Bare = () => <main className="px-4"><GlassPageHeader title="Only a name" className="top-20" /><Fill /></main>
