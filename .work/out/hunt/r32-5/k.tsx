import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
const d = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="6" /></svg>
const pic = <picture><img alt="Sun" src={'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='300' height='700'><rect width='300' height='700' fill='teal'/><circle cx='150' cy='350' r='140' fill='gold'/></svg>")} /></picture>
const five = ['Photo', 'Note', 'Place', 'Voice', 'Link'].map((label) => ({ label, icon: d }))
const T = ['blue', 'neutral', 'green', 'orange', 'red'] as const
export const Kinds = () => <div className="grid w-[1200px] gap-4 p-4">
  {(['glass', 'soft'] as const).map((v) => <div key={v} className="flex gap-2">{T.map((t) => <GlassFollowButton key={t} tone={t} variant={v} />)}{T.map((t) => <GlassLikeButton key={t} tone={t} variant={v} count={12} defaultPressed />)}<GlassLikeButton tone="yellow" variant={v} defaultPressed /></div>)}
  <div className="flex gap-4"><GlassCallControls showLabels>{(['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const).map((k) => <GlassCallControl key={k} kind={k} />)}{(['leave', 'decline', 'answer'] as const).map((k) => <GlassCallAction key={k} kind={k} />)}</GlassCallControls></div>
  <GlassCallControls>{(['microphone', 'camera', 'speaker', 'screen', 'hand', 'captions'] as const).map((k) => <GlassCallControl key={k} kind={k} defaultPressed />)}{T.map((t) => <GlassCallControl key={t} kind="hand" tone={t} defaultPressed />)}</GlassCallControls>
  <div className="grid grid-cols-4">{(['done', 'pending', 'warning', 'error'] as const).map((k) => <GlassResultPage key={k} size="md" kind={k} title={k}>Words</GlassResultPage>)}</div>
  <div className="grid h-56 grid-cols-5 place-items-center">{(['around', 'top', 'bottom', 'start', 'end'] as const).map((s, i) => <GlassRadialMenu key={s} label={s} spread={s} size="sm" open items={five} surface={(['hybrid', 'liquid', 'frosted'] as const)[i % 3]} material={i === 4 ? 'tinted' : 'clear'} buttonClassName={i === 4 ? 'bg-blue-600 text-white' : ''} />)}</div>
  <div className="flex gap-3">{(['hybrid', 'liquid', 'frosted'] as const).map((s) => <GlassIconPicker key={s} surface={s} icons={[{ name: 'a', icon: d }]} defaultValue="a" />)}<GlassJsonViewer className="w-60" variant="bare" data={{ a: [1, true, null] }} defaultExpanded={3} /><GlassJsonViewer className="w-60" data={{ a: [1, true, null] }} defaultExpanded={3} title="a.json" /><GlassSpotlightCard variant="glass" className="p-4">Glass</GlassSpotlightCard><GlassSpotlightCard className="p-4">Plain</GlassSpotlightCard><GlassCardStack className="w-60" variant="bare">{[1, 2, 3].map((n) => <div key={n} className="h-24 rounded-2xl bg-amber-400 p-4">Bare {n}</div>)}</GlassCardStack></div>
</div>
export const Bento = () => <div className="grid w-[1200px] gap-6 p-4">{([2, 3, 4] as const).map((c) => <GlassBentoGrid key={c} columns={c} variant={c === 3 ? 'glass' : 'plain'} rowHeight={110}><GlassBentoTile across={2} media={pic} title="Picture" /><GlassBentoTile down={2} media={pic} title="Tall" /><GlassBentoTile title="A">1</GlassBentoTile><GlassBentoTile across={4} title="Across" /></GlassBentoGrid>)}<div className="grid grid-cols-3 gap-4">{(['green', 'orange', 'neutral'] as any[]).map((t) => <GlassSankeyChart key={t} height={140} tone={t} data={[{ from: 'A', to: 'B', value: 3 }, { from: 'A', to: 'C', value: 2 }]} />)}</div></div>
