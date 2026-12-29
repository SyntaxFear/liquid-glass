import { useEffect, useState } from 'react'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { quiet } from './a'
const w = globalThis as any
const say = (x: unknown) => { (w.said ??= []).push(x) }
const LONG = Array.from({ length: 300 }, (_, i) => `const line${i} = ${i}`).join('\n')
export const Code = () => { const [t, set] = useState(LONG); w.text = set; return <GlassCodeEditor aria-label="Code" lang="ts" value={t} onValueChange={set} /> }
const ICONS = Array.from({ length: 400 }, (_, i) => ({ name: `shape-${i}`, icon: <svg viewBox="0 0 24 24"><circle cx={12} cy={12} r={3 + (i % 7)} /></svg>, group: `Group ${Math.floor(i / 40)}` }))
const Fold = ({ children }: any) => <GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>Open it</GlassAccordionTrigger><GlassAccordionContent>{children}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
export const FoldIcons = () => <Fold><GlassIconPanel icons={ICONS} defaultValue="shape-250" /></Fold>
export const FoldCode = () => <Fold><GlassCodeEditor aria-label="Code" lang="ts" defaultValue={LONG} /></Fold>
export const FoldList = () => <Fold><GlassPlaylist tracks={Array.from({ length: 40 }, (_, i) => ({ id: `s${i}`, title: `Song ${i}`, src: quiet(20, i), duration: 20 }))} defaultValue="s30" /></Fold>
export const FoldScatter = () => <Fold><GlassScatterPlot aria-label="S" data={[{ a: 1, b: 2 }, { a: 3, b: 5 }]} x="a" y="b" /></Fold>
/** The addresses are signed anew each time the list is fetched. */
export const Signed = () => { const [n, set] = useState(0); w.refetch = () => set((x) => x + 1); return <GlassPlaylist tracks={['a', 'b', 'c'].map((id, i) => ({ id, title: `Song ${id}`, src: `/song-${id}.wav?sig=${n}`, duration: 20, peaks: [0.2, 0.6, 1, 0.4] }))} onValueChange={say} /> }
export const Links = () => <GlassBentoGrid columns={4}><a href="#1"><GlassBentoTile across={2} down={2} title="The house">x</GlassBentoTile></a><a href="#2"><GlassBentoTile title="Tonight">x</GlassBentoTile></a><a href="#3"><GlassBentoTile title="Rating">x</GlassBentoTile></a><a href="#4"><GlassBentoTile across={2} title="Bookings">x</GlassBentoTile></a></GlassBentoGrid>
export const Tiles = () => <GlassBentoGrid columns={4}><GlassBentoTile across={2} down={2} title="The house">x</GlassBentoTile><GlassBentoTile title="Tonight" className="hidden lg:flex">x</GlassBentoTile><GlassBentoTile title="Rating">x</GlassBentoTile><GlassBentoTile across={2} title="Bookings">x</GlassBentoTile></GlassBentoGrid>
const STEPS = ['a', 'b', 'c'].map((value) => ({ value, label: `Step ${value}`, description: 'So that we know.', action: <GlassSoftButton>{`Go ${value}`}</GlassSoftButton> }))
export const Loads = () => { const [v, set] = useState<string[]>(); w.load = set; return <GlassOnboardingChecklist title="Get ready" value={v} onValueChange={(x) => say(x.join())} steps={STEPS} /> }
export const LoadsEmpty = () => { const [v, set] = useState<string[]>([]); w.load = set; return <GlassOnboardingChecklist title="Get ready" value={v} onValueChange={(x) => say(x.join())} steps={STEPS} /> }
export const Spots = () => <GlassHotspots aria-label="Boat"><svg viewBox="0 0 600 300" className="block w-full"><rect width="600" height="300" fill="#9cc" /></svg>{[1, 2, 3].map((k) => <GlassHotspot key={k} x={25 * k} y={20} label={`Sail ${k}`} onOpenChange={(o) => say(`${k} ${o}`)}><GlassPopoverTitle>{`Title ${k}`}</GlassPopoverTitle><GlassPopoverDescription>Cotton.</GlassPopoverDescription><GlassPopoverClose /></GlassHotspot>)}</GlassHotspots>
export const Apps = () => <div className="h-[2000px]"><GlassAppSwitcher defaultValue="a3" onValueChange={say} apps={Array.from({ length: 30 }, (_, i) => ({ value: `a${i}`, label: `App ${i}` }))} /></div>
export const Speech = () => <div className="flex flex-col gap-4"><GlassWorldClock aria-label="Offices" home="Europe/Lisbon" at="2026-10-16T21:30Z" cities={[{ timeZone: 'Asia/Tokyo' }, { timeZone: 'Asia/Kolkata' }, { timeZone: 'Europe/Lisbon' }]} /><GlassBattery value={8.4} label="Phone" size="lg" /><GlassLeaderboard aria-label="Week" items={[{ id: 'a', name: 'Ana', score: 12345.5, change: 2 }, { id: 'b', name: 'Ben', score: null }]} /><GlassPricingTable currency="EUR" periods={[{ value: 'm', label: 'Monthly', unit: 'a month' }, { value: 'y', label: 'Yearly', unit: 'a year' }]} plans={[{ value: 'solo', title: 'Solo', price: { m: 9.99, y: 1249000 }, features: ['1 seat', { label: 'Help', included: false }] }, { value: 'team', title: 'Team', price: null, priceLabel: 'Ask us', href: '/c' }]} compare={[{ label: 'Seats', values: { solo: 0, team: true } }]} onChoose={() => {}} /><GlassScatterPlot aria-label="S" data={[{ a: 1000.5, b: 2 }, { a: 3000, b: 5 }]} x="a" y="b" /></div>
