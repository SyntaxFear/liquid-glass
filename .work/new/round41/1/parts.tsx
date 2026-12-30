import { useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetTarget, GlassShareSheetRow } from '@/components/liquid-glass/glass-share-sheet'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const flows = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Savings', value: 1150 }]
export const ws = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }]
export const tabs = [{ value: 'trip', label: 'Trip to Lisbon' }, { value: 'map', label: 'Map' }, { value: 'photos', label: 'Photos' }]
export const seats = ['A', 'B', 'C'].map((l) => ({ label: l, seats: [1, 2, null, 3, 4, 5].map((n) => (n ? `${l}${n}` : null)) }))
export const ic = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
export const pics = Array.from({ length: 12 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><path fill="hsl(${i * 30} 50% 60%)" d="M100 100h200v200H100z"/><text x="180" y="220" font-size="60">${i}</text></svg>`)}`)
export const goods = [{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'book', title: 'Field notebook', price: 6.8, quantity: 3 }]
// f: fills its place, h: hugs its content
export const all: any = {
  'f header': (p: any) => <GlassPageHeader title="Svaneti" description="Six days on foot" back={<GlassPageHeaderBack href="#x">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} {...p} />,
  'f headerplain': (p: any) => <GlassPageHeader sticky={false} title="Guides" actions={<GlassSoftButton size="lg">Add</GlassSoftButton>} {...p} />,
  'f sankey': (p: any) => <GlassSankeyChart aria-label="s" data={flows} {...p} />,
  'h switcher': (p: any) => <GlassWorkspaceSwitcher workspaces={ws} {...p} />,
  'h switchplain': (p: any) => <GlassWorkspaceSwitcher variant="plain" workspaces={ws} {...p} />,
  'h switchcompact': (p: any) => <GlassWorkspaceSwitcher compact workspaces={ws} {...p} />,
  'f tabs': (p: any) => <GlassBrowserTabs aria-label="t" defaultItems={tabs} {...p} />,
  'f meter': (p: any) => <GlassStorageMeter label="Phone" max={128e9} data={[{ label: 'Photos', value: 46e9 }, { label: 'Apps', value: 22e9 }]} {...p} />,
  'f calls': (p: any) => <GlassCallControls status="Calling" {...p}><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallAction kind="leave" /></GlassCallControls>,
  'h callone': (p: any) => <GlassCallControl kind="microphone" {...p} />,
  'h callact': (p: any) => <GlassCallAction kind="leave" {...p} />,
  'h clock': (p: any) => <GlassAnalogClock label="Lisbon" {...p} />,
  'h clockbare': (p: any) => <GlassAnalogClock variant="bare" size="md" {...p} />,
  'f seats': (p: any) => <GlassSeatPicker aria-label="s" stage="Screen" rows={seats} {...p} />,
  'f tilt': (p: any) => <GlassTiltCard {...p}><div className="h-24">Night</div></GlassTiltCard>,
  'f tiltbare': (p: any) => <GlassTiltCard variant="bare" {...p}><div className="h-24">Night</div></GlassTiltCard>,
  'f layer': (p: any) => <GlassTiltCard><GlassTiltLayer depth={30} {...p}><div className="h-12">L</div></GlassTiltLayer></GlassTiltCard>,
  'f masonry': (p: any) => <GlassMasonryGrid columnWidth={100} {...p}>{[40, 70, 50, 30].map((h, i) => <div key={i} style={{ height: h }} className="bg-red-300">t</div>)}</GlassMasonryGrid>,
  'h radial': (p: any) => <GlassRadialMenu label="Add" items={['Photo', 'Note', 'Place'].map((label) => ({ label, icon: ic }))} {...p} />,
  'f viewer': (p: any) => <GlassViewer360 alt="A chair" images={pics} {...p} />,
  'h keypad': (p: any) => <GlassNumberKeypad {...p} />,
  'f cart': (p: any) => <GlassShoppingCart items={goods} onCheckout={() => {}} {...p} />,
  'f cartbare': (p: any) => <GlassShoppingCart variant="bare" items={goods} onQuantityChange={() => {}} onRemove={() => {}} {...p} />,
  'f reffill': (p: any) => <div {...p}><div className="h-24 bg-green-300">Ref</div></div>,
  'h refhug': (p: any) => <button {...p}><span className="block h-12 w-40">Ref</span></button>,
}
const boxes: any = {
  block: ['div', 'relative'], row: ['div', 'relative flex items-center gap-3'], col: ['div', 'relative flex flex-col gap-3'], colstart: ['div', 'relative flex flex-col items-start'], grid: ['div', 'relative grid grid-cols-2 gap-3'],
  ulpad: ['ul', 'relative [&>*]:p-3 [&>*]:rounded-lg'], ulspace: ['ul', 'relative space-y-4 divide-y divide-black/20'], prose: ['div', 'relative prose'], center: ['div', 'relative text-center'], stars: ['div', 'relative flex flex-wrap *:mt-2 *:w-full sm:*:w-auto'],
}
export const All = () => {
  const [[c, w], set] = useState(['', 'block']); (window as any).cls = (c: string, w: string) => set([c, w])
  const [T, box] = boxes[w]
  return <main className="p-4">{Object.entries(all).map(([k, F]: any) => <div key={k + c + w} data-k={k} className="relative mb-6 min-h-10"><T data-box="" className={box}><F className={c} data-c="" /><span data-beside="">Beside</span></T></div>)}</main>
}
const F1 = () => <div className="md:absolute md:static md:fixed max-md:mx-4 lg:mx-8 md:mx-4 md:inset-x-4 sm:hidden max-md:hidden hidden sm:block sm:flex md:w-1/2 mx-4 md:mx-0 fixed inset-x-4 md:right-4 md:top-4 inset-x-0 mx-auto max-w-sm absolute inset-0 left-1/2 -translate-x-1/2 bottom-4 md:w-auto md:w-80 w-full mx-auto max-w-md m-4 ms-auto -mx-4 sm:mx-6 my-8 w-fit md:bottom-4 md:left-auto md:w-96 md:max-w-none justify-self-center self-center w-60 md:col-span-2 left-4 right-4 md:relative" />
