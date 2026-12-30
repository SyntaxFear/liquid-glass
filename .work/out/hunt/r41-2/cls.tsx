import { useState, type ReactNode } from 'react'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'

const I = <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h16M12 4v16" /></svg>
const icons = 'sun moon star tree fish car bus cup cake key pen map bell lock'.split(' ').map((name) => ({ name, icon: I }))
const days = Array.from({ length: 20 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 200 + i, high: 210 + i, low: 190 + i, close: 204 + i - (i % 3) * 4 }))
const people = [{ id: 'a', name: 'Ana Beridze', score: 980, change: 2 }, { id: 'b', name: 'Mina Sato', score: 402, me: true }, { id: 'c', name: 'Tom Hill', score: 300 }, { id: 'd', name: 'Ada', score: 30 }]
const words = [{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41 }, { label: 'garden', value: 27 }]
type C = { className?: string }
export const PARTS: Record<string, [kind: string, (p: C) => ReactNode]> = {
  confetti: ['hug', (p) => <GlassConfetti {...p}><button className="h-10 w-28">Won</button></GlassConfetti>],
  dock: ['hug', (p) => <GlassDock aria-label="Apps" {...p}><GlassDockItem label="Mail" icon={I} /><GlassDockItem label="Notes" icon={I} /><GlassDockSeparator /><GlassDockItem label="Help" icon={I} /></GlassDock>],
  tree: ['fill', (p) => <GlassTreeTable aria-label="Budget" columns={[{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent' }]} data={[{ id: 't', name: 'Travel', spent: 1, children: [{ id: 'x', name: 'Trains', spent: 2 }] }]} {...p} />],
  treebare: ['fill', (p) => <GlassTreeTable variant="bare" aria-label="Budget" columns={[{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent' }]} data={[{ id: 't', name: 'Travel', spent: 1 }]} {...p} />],
  spot: ['div', (p) => <GlassSpotlightCard {...p}><p>Everywhere it is</p></GlassSpotlightCard>],
  spotglass: ['div', (p) => <GlassSpotlightCard variant="glass" {...p}><p>Everywhere it is</p></GlassSpotlightCard>],
  spotgroup: ['div', (p) => <GlassSpotlightGroup {...p}><p>Everywhere it is</p></GlassSpotlightGroup>],
  zone: ['field', (p) => <GlassTimeZonePicker aria-label="Zone" defaultValue="Asia/Tbilisi" {...p} />],
  candle: ['fill', (p) => <GlassCandlestickChart aria-label="Coffee" data={days} x="day" {...p} />],
  draw: ['fill', (p) => <GlassDrawingCanvas aria-label="Sketch" {...p} />],
  board: ['fill', (p) => <GlassLeaderboard aria-label="Week" items={people} {...p} />],
  boardpod: ['fill', (p) => <GlassLeaderboard podium variant="bare" aria-label="Week" items={people} {...p} />],
  result: ['fill', (p) => <GlassResultPage title="Paid" {...p}>On its way</GlassResultPage>],
  resultmd: ['fill', (p) => <GlassResultPage size="md" title="Paid" actions={<GlassResultPageAction>Go</GlassResultPageAction>} {...p}>On its way</GlassResultPage>],
  ract: ['hug', (p) => <GlassResultPageAction {...p}>To my trips</GlassResultPageAction>],
  cloud: ['fill', (p) => <GlassWordCloud aria-label="Words" data={words} {...p} />],
  follow: ['hug', (p) => <GlassFollowButton {...p} />],
  followsoft: ['hug', (p) => <GlassFollowButton variant="soft" {...p} />],
  followicon: ['hug', (p) => <GlassFollowButton iconOnly {...p} />],
  followsofticon: ['hug', (p) => <GlassFollowButton variant="soft" iconOnly {...p} />],
  wheel: ['hug', (p) => <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} intro={false} {...p} />],
  wheels: ['hug', (p) => <GlassWheelPicker aria-label="Cook" intro={false} {...p}><GlassWheel aria-label="Hours" unit="h" options={[1, 2, 3]} /><GlassWheel aria-label="Min" unit="min" options={[1, 2, 3]} /></GlassWheelPicker>],
  country: ['field', (p) => <GlassCountryPicker aria-label="Country" defaultValue="GE" {...p} />],
  icon: ['hug', (p) => <GlassIconPicker aria-label="Icon" icons={icons} {...p} />],
  iconpanel: ['pane', (p) => <GlassIconPanel aria-label="Icon" icons={icons} {...p} />],
  island: ['fill', (p) => <GlassDynamicIsland activities={[{ id: 't', label: 'Timer', leading: I, trailing: '4:32', content: 'x' }]} {...p} />],
}
// what a plain element of that kind would be
const REF: Record<string, string> = { hug: 'inline-flex', fill: '', div: '', field: 'w-72', pane: 'w-78' }
const PLACES: Record<string, (n: ReactNode) => ReactNode> = {
  block: (n) => <div className="relative">{n}</div>,
  row: (n) => <div className="relative flex gap-3">{n}<span>beside</span></div>,
  rowdiv: (n) => <div className="relative flex gap-3"><div className="relative min-w-0 flex-1">{n}</div><span>beside</span></div>,
  col: (n) => <div className="relative flex flex-col gap-3">{n}<span>below</span></div>,
  colc: (n) => <div className="relative flex flex-col items-center gap-3">{n}<span>below</span></div>,
  grid: (n) => <div className="relative grid grid-cols-2 gap-3">{n}<span>beside</span></div>,
  td: (n) => <table className="relative w-full"><tbody><tr><td className="p-2">{n}</td><td>beside</td></tr></tbody></table>,
  space: (n) => <div className="relative space-y-4"><p>One</p>{n}<p>Two</p></div>,
  divide: (n) => <div className="relative divide-y"><p>One</p>{n}<p>Two</p></div>,
  star: (n) => <div className="relative *:w-full *:mt-4 *:px-0"><p>One</p>{n}<p>Two</p></div>,
  kids: (n) => <div className="relative flex flex-col [&>*]:max-w-md [&>*]:mx-auto"><p>One</p>{n}<p>Two</p></div>,
  prose: (n) => <article className="prose relative"><p>One</p>{n}<p>Two</p></article>,
  center: (n) => <div className="relative grid place-items-center">{n}</div>,
  tall: (n) => <div className="relative h-[700px]">{n}</div>,
}
// literals, so that Tailwind writes them
export const CLASSES = ['', 'mx-4', 'mx-4 md:mx-0', 'mx-0 md:mx-8', 'md:mx-8', '-mx-4 md:mx-0', '-mx-4', 'ml-4', 'mx-auto', 'mx-auto max-w-md', 'mx-4 max-w-md md:mx-auto', 'mx-4 md:mx-auto md:max-w-2xl', 'my-6', 'mt-8 md:mt-0', 'md:absolute md:top-4 md:right-4', 'absolute top-4 right-4 md:static', 'absolute inset-x-4 top-4 md:static', 'md:absolute md:inset-x-8 md:top-4', 'fixed inset-x-4 bottom-4 md:static', 'fixed inset-x-4 bottom-4 md:static md:w-80', 'fixed inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:w-96', 'fixed inset-x-0 bottom-0 mx-auto', 'fixed inset-x-4 bottom-4 mx-auto max-w-md', 'absolute inset-x-0 mx-auto w-fit', 'absolute left-1/2 -translate-x-1/2', 'absolute left-1/2 top-1/2 -translate-1/2', 'absolute inset-0', 'absolute inset-0 m-auto', 'md:w-1/2', 'w-full md:w-1/2', 'w-full md:w-auto', 'w-full md:w-fit', 'w-1/2', 'sm:hidden', 'max-md:hidden', 'hidden', 'hidden md:block', 'hidden md:flex', 'sticky top-4', 'md:sticky md:top-4', 'relative z-10', 'static', 'flex-1', 'md:flex-1', 'w-full max-w-md', 'max-w-full', 'md:max-w-sm', 'self-center', 'md:self-end', 'justify-self-end', 'col-span-2', 'md:col-span-2', 'float-right', 'float-left mr-4', 'block', 'flex', 'inline-block', 'ms-auto', 'md:ms-auto', 'me-4', 'm-4', 'md:m-6', 'mx-[5%]', 'mx-px', 'w-[calc(100%-2rem)] mx-auto', 'min-w-full', 'md:min-w-96']
export function One() {
  const [s, set] = useState({ c: '', place: 'block' })
  ;(window as any).put = set
  ;(window as any).CLASSES = CLASSES; (window as any).PLACES = Object.keys(PLACES)
  return <div data-all="" className="-m-4">{Object.entries(PARTS).map(([k, [kind, P]]) => <div key={k}>
    <div data-k={k} data-kind={kind}>{PLACES[s.place](<P className={s.c} />)}</div>
    <div data-r={k}>{PLACES[s.place](kind === 'hug' ? <button data-ref="" className={s.c}><span className="inline-block h-10 w-28">ref</span></button> : kind === 'field' ? <input data-ref="" className={`[:where(&)]:w-72 [:where(&)]:max-w-full h-10 ${s.c}`} /> : <div data-ref="" className={`${kind === 'pane' ? '[:where(&)]:w-78 [:where(&)]:max-w-full' : ''} ${s.c}`}><span className="inline-block h-10 w-28">ref</span></div>)}</div>
  </div>)}</div>
}
