import { createRef } from 'react'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
const d = createRef<HTMLDivElement>(), b = createRef<HTMLButtonElement>(), t = createRef<HTMLTextAreaElement>(), a = createRef<HTMLAudioElement>()
const all = { id: 'mine', className: 'mine', style: { marginTop: 3 }, 'data-mine': 'x', title: undefined, 'aria-label': 'Mine' } as const
const { title: _, ...own } = all
const rows = [{ a: 1, b: 2, n: 'x' }]
export const Own = () => <div>
  <section data-k="icon-panel"><GlassIconPanel icons={[{ name: 'sun', icon: 1 }]} {...own} /></section>
  <section data-k="code"><GlassCodeEditor {...own} ref={t} /></section>
  <section data-k="clock"><GlassWorldClock {...own} cities={[]} /></section>
  <section data-k="battery"><GlassBattery {...own} value={3} ref={d} /></section>
  <section data-k="scatter"><GlassScatterPlot {...own} data={rows} x="a" y={(r) => r.b} label="n" /></section>
  <section data-k="leader"><GlassLeaderboard {...own} items={[]} /></section>
  <section data-k="apps"><GlassAppSwitcher {...own} apps={[]} ref={b} /></section>
  <section data-k="hold"><GlassHoldButton {...own} onConfirm={() => {}} ref={b}>Hold</GlassHoldButton></section>
  <section data-k="bento"><GlassBentoGrid {...own} ref={d}><GlassBentoTile title="x" ref={d} /></GlassBentoGrid></section>
  <section data-k="pricing"><GlassPricingTable {...own} plans={[]} /></section>
  <section data-k="spots"><GlassHotspots {...own} ref={d}><GlassHotspot x={1} y={2} label="l" id="p" ref={b} data-mine="y">x</GlassHotspot></GlassHotspots></section>
  <section data-k="board"><GlassOnboardingChecklist {...own} title="t" steps={[]} ref={d} /></section>
  <section data-k="list"><GlassPlaylist {...own} tracks={[{ id: 'a', title: 'a', src: 'data:audio/wav;base64,AAAA' }]} ref={a} /></section>
  <section data-k="pdf"><GlassPdfViewer {...own} src={null} load={async () => ({ numPages: 1, getPage: async () => { throw 1 } })} ref={d} /></section>
</div>
export const Wrong = () => <>
  {/* @ts-expect-error */}
  <GlassIconPicker icons={[{ icon: 1 }]} />
  {/* @ts-expect-error */}
  <GlassCodeEditor problems={[{ line: '3', message: 'x' }]} />
  {/* @ts-expect-error */}
  <GlassWorldClock />
  {/* @ts-expect-error */}
  <GlassBattery value="80" />
  {/* @ts-expect-error */}
  <GlassScatterPlot data={rows} x="nope" y="b" />
  {/* @ts-expect-error */}
  <GlassLeaderboard items={[{ id: 'a', name: 'b', score: '3' }]} />
  {/* @ts-expect-error */}
  <GlassAppSwitcher apps={[{ label: 'x' }]} />
  {/* @ts-expect-error */}
  <GlassHoldButton>Hold</GlassHoldButton>
  {/* @ts-expect-error */}
  <GlassBentoGrid columns={5} />
  {/* @ts-expect-error */}
  <GlassPricingTable plans={[{ value: 'a', title: 'b', price: '3' }]} />
  {/* @ts-expect-error */}
  <GlassHotspot x="1" y={2} label="x" />
  {/* @ts-expect-error */}
  <GlassOnboardingChecklist title="x" steps={[{ value: 'a' }]} />
  {/* @ts-expect-error */}
  <GlassPlaylist tracks={[{ id: 'a' }]} />
  {/* @ts-expect-error */}
  <GlassPdfViewer src="x" />
</>
