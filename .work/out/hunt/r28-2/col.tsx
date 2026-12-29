import type { ReactNode } from 'react'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="#f3c9a5" d="M0 0h900v600H0z"/><circle cx="450" cy="300" r="90" fill="#1f5f7a"/></svg>')}`
const img = <img src={pic} alt="A plate" />
const Long = () => <p className="text-sm">{'Made by hand, one at a time, in a small place by the sea. '.repeat(30)}</p>
const all: [string, ReactNode][] = [
  ['magnifier', <GlassMagnifier className="aspect-[3/2]">{img}</GlassMagnifier>], ['magnifier h-40', <GlassMagnifier className="h-40">{img}</GlassMagnifier>], ['magnifier, its own', <GlassMagnifier>{img}</GlassMagnifier>],
  ['aspect-ratio', <GlassAspectRatio ratio={1.5}>{img}</GlassAspectRatio>], ['compare', <GlassCompareSlider className="aspect-[3/2]" before={img} after={img} {...({} as any)} />], ['map', <GlassMap aria-label="Map" className="aspect-[3/2]" {...({ tiles: null } as any)} />], ['video', <GlassVideoPlayer className="aspect-video" src="" label="Film" />],
  ['flip', <GlassFlipCard aria-label="a" className="h-40 p-5" front="a" back="b" />], ['flip bare', <GlassFlipCard variant="bare" aria-label="a" className="h-40" front="a" back="b" />], ['bento', <GlassBentoGrid><GlassBentoTile title="a" media={<GlassImage src={pic} alt="" />} /></GlassBentoGrid>], ['testimonial', <GlassTestimonial name="Ana" lines={2}>{'word '.repeat(80)}</GlassTestimonial>], ['heatmap', <GlassHeatmap aria-label="h" rows={['a']} columns={['b']} data={[[1]]} />], ['stack', <GlassCardStack aria-label="s"><p key="1" className="h-20">a</p><p key="2">b</p></GlassCardStack>], ['news', <GlassNotificationCenter defaultItems={[{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }]} />], ['cart', <GlassShoppingCart items={[{ id: 'a', title: 'A', price: 1 }]} />], ['steps', <GlassOnboardingChecklist title="t" steps={[{ value: 'a', label: 'A' }]} />], ['clock', <GlassAnalogClock label="Tokyo" />],
]
const Parts = ({ only }: { only?: string }) => <>{all.filter(([n]) => !only || n === only).map(([n, x]) => <div key={n} data-n={n} className="contents">{x}</div>)}<Long /></>
export const Short = () => <main style={{ height: 6000 }} className="flex flex-col gap-5 p-4"><Parts /></main>
export const Sheet = () => <GlassSheet side="right" defaultOpen><GlassSheetContent><GlassSheetTitle>Plate</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-5"><Parts /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Product = () => <GlassSheet side="right" defaultOpen><GlassSheetContent><GlassSheetTitle>Plate</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-5"><Parts only="magnifier" /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const Column = () => <main className="p-4"><div className="flex h-96 flex-col gap-5 overflow-y-auto"><Parts only="magnifier" /></div></main>
export const Pane = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Plate</GlassDialogTitle><Parts only="magnifier" /></GlassDialogContent></GlassDialog>
export const Places = () => <main className="flex flex-col gap-6 p-4"><div className="flex items-start gap-4" data-row=""><GlassMagnifier className="aspect-[3/2]">{img}</GlassMagnifier><p className="w-40 shrink-0">Words beside it</p></div><div className="flex items-start gap-4" data-row=""><GlassMagnifier className="aspect-[3/2] flex-1"><img src={pic} alt="" /></GlassMagnifier><p className="flex-1">Words beside it</p></div><div className="grid grid-cols-2 gap-4" data-row=""><GlassMagnifier className="aspect-square">{img}</GlassMagnifier><GlassMagnifier className="h-24 rounded-none">{img}</GlassMagnifier></div><GlassMagnifier className="max-w-xs" size="sm"><div className="w-[700px] bg-[#f4efe4] p-6 text-[10px]">Wide label text that is as wide as this</div></GlassMagnifier></main>
