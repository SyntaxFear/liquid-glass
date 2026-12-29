import { createRef } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
const d = createRef<HTMLDivElement>()
const all = { id: 'mine', className: 'mt-1', style: { marginLeft: 3 }, 'data-x': 'y', title: 'tip' } as const
const rows = ['a', 'b'] as const
const w = (typeof window === 'undefined' ? {} : window) as any; w.d = d
type Room = 'tea' | 'coffee'
export const T = () => <div>
  <GlassAddressInput {...all} id="address" aria-label="A" />
  <GlassNumberKeypad {...all} id="keypad" ref={d} />
  <GlassDurationPicker {...all} id="duration" aria-label="D" units={['hours', 'minutes'] as const} />
  <GlassJoystick {...all} id="joystick" aria-label="J" />
  <GlassHeatmap {...all} id="heatmap" aria-label="H" rows={['a']} columns={['b']} data={[[1]]} />
  <GlassHeatmapDays {...all} id="days" aria-label="H" data={[{ date: '2026-01-01', value: 1 }]} />
  <GlassFlowDiagram {...all} id="flow" aria-label="F" data={[{ from: 'a', to: 'b' }]} />
  <GlassDynamicIsland {...all} id="island" activities={[{ id: 'a', label: 'a', content: 'x' }]} />
  <GlassRadialMenu {...all} id="radial" label="R" items={[{ label: 'a', icon: 'x' }]} />
  <GlassCardStack {...all} id="stack" aria-label="S"><p>1</p></GlassCardStack>
  <GlassShoppingCart {...all} id="cart" title="Cart" items={[]} />
  <GlassConfetti {...all} id="confetti" active={false}>x</GlassConfetti>
  <GlassPageHeader {...all} id="header" title="x" />
  <GlassTransferList<Room> {...all} id="transfer" aria-label="T" options={[{ value: 'tea', label: 'Tea' }]} onValueChange={(v: Room[]) => v} />
  <GlassStoryViewer {...all} id="story" people={[{ id: 'a', name: 'A', stories: [{ src: 'x', alt: '' }] }]} />
</div>
export const Wrong = () => <>
  {/* @ts-expect-error */}
  <GlassNumberKeypad value={5} />
  {/* @ts-expect-error */}
  <GlassDurationPicker units={['weeks']} />
  {/* @ts-expect-error */}
  <GlassJoystick directions={5} />
  {/* @ts-expect-error */}
  <GlassHeatmap rows={['a']} columns={['b']} data={[['1']]} />
  {/* @ts-expect-error */}
  <GlassFlowDiagram data={[{ from: 1, to: 'b' }]} />
  {/* @ts-expect-error */}
  <GlassRadialMenu items={[]} />
  {/* @ts-expect-error */}
  <GlassShoppingCart items={[{ id: 'a', title: 'x', price: '24.00' }]} />
  {/* @ts-expect-error */}
  <GlassTransferList<Room> options={[{ value: 'milk', label: 'x' }]} />
  {/* @ts-expect-error */}
  <GlassConfetti />
  {/* @ts-expect-error */}
  <GlassStoryViewer people={[{ id: 1, name: 'x', stories: [] }]} />
  {/* @ts-expect-error */}
  <GlassHeatmap rows={rows} columns={['b']} data={[[1]]} />
</>
