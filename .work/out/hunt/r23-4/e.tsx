import type { ReactNode } from 'react'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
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
import { GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { quiet } from './a'
const G = 'Geschwindigkeitsbegrenzungsschildaufstellungsgenehmigung', J = '日本語の長い文章がここに入りますので折り返しを確認してください', E = '👩‍👩‍👧‍👦 Ana', I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx={12} cy={12} r={8} /></svg>
const C: Record<string, ReactNode> = {
  icon: <GlassIconPanel icons={[{ name: 'a', icon: I, label: G, group: G }, { name: 'b', icon: I, label: J, group: J }]} defaultValue="a" labels={{ search: 'Symbole durchsuchen und finden' }} />,
  code: <GlassCodeEditor title={G + '.json'} lang="json" defaultValue={`{ "a": "${J}" }`} problems={[{ line: 1, message: G }, { line: 1200, message: J }]} />,
  clock: <GlassWorldClock cities={[{ timeZone: 'America/Argentina/Buenos_Aires', name: G }, { timeZone: 'Asia/Kathmandu', name: J }, { timeZone: 'Nowhere/None' }]} seconds onRemove={() => {}} />,
  battery: <><GlassBattery value={100} size="lg" label={G} /><GlassBattery value={7} size="md" charging label={J} /></>,
  scatter: <GlassScatterPlot aria-label="s" data={[{ a: 1e6, b: 0.001, n: G, g: G }, { a: -2e6, b: 0.004, n: J, g: J }, { a: 5, b: null, n: 'x', g: J }]} x="a" y="b" label="n" group="g" xLabel={G} yLabel={G} defaultActive={0} />,
  leader: <GlassLeaderboard podium items={[{ id: '1', name: G, score: 123456789.12, change: -12, me: true }, { id: '2', name: J, score: 0, description: G }, { id: '3', name: E, score: -5 }, { id: '4', name: G, score: -5, change: 0, description: J }, { id: '5', name: E, score: null }]} />,
  apps: <GlassAppSwitcher defaultOpen={false} apps={[{ value: 'a', label: G }, { value: 'b', label: J }, { value: 'c', label: E, color: 'red' }]} />,
  hold: <div className="flex flex-wrap gap-2"><GlassHoldButton icon={I} onConfirm={() => {}} pendingLabel="Wird unwiderruflich gelöscht">Zum endgültigen Löschen gedrückt halten</GlassHoldButton><GlassHoldButton variant="soft" className="w-full" onConfirm={() => {}}>{J}</GlassHoldButton></div>,
  bento: <GlassBentoGrid columns={4}><GlassBentoTile across={2} title={G} description={J}>x</GlassBentoTile><GlassBentoTile title={J}>{G}</GlassBentoTile><GlassBentoTile title={E} media={<div className="size-full bg-teal-400" />} /></GlassBentoGrid>,
  pricing: <GlassPricingTable currency="EUR" periods={[{ value: 'm', label: 'Monatliche Zahlung' }, { value: 'y', label: 'Jährliche Zahlung −20 %' }]} plans={[{ value: 'a', title: G, badge: 'Am häufigsten gewählt', highlighted: true, price: { m: 1249000.5, y: 0 }, originalPrice: 1500000, unit: 'pro Monat, jährlich abgerechnet', features: [G, J], actionLabel: 'Kostenpflichtig bestellen und bezahlen' }, { value: 'b', title: J, price: null, priceLabel: G, features: [{ label: J, included: false }] }]} compare={[{ label: G, values: { a: 0, b: G } }]} onChoose={() => {}} />,
  spot: <GlassHotspots aria-label="x"><svg viewBox="0 0 600 300" className="block w-full"><rect width="600" height="300" fill="#9cc" /></svg><GlassHotspot x={100} y={0} label={G} defaultOpen><GlassPopoverTitle>{G}</GlassPopoverTitle>{J}</GlassHotspot></GlassHotspots>,
  board: <GlassOnboardingChecklist title={G} onDismiss={() => {}} defaultValue={['b']} steps={[{ value: 'a', label: G, description: J, action: <GlassSoftButton>Freundinnen und Freunde einladen</GlassSoftButton> }, { value: 'b', label: J }]} className="w-full" />,
  list: <GlassPlaylist title={G} className="w-full" tracks={[{ id: 'a', title: G, artist: J, src: quiet(2), duration: 40000 }, { id: 'b', title: '', artist: G, src: quiet(2), duration: 0 }]} trackActions={() => [{ label: G, icon: I, onSelect: () => {} }]} />,
}
export const Boxes = () => <div className="flex flex-col gap-4">{Object.keys(C).map((k) => <section key={k} data-k={k} style={{ width: 'var(--w, 100%)' }}>{C[k]}</section>)}</div>
export const Pick = () => <GlassIconPicker aria-label="i" icons={[{ name: 'a', icon: I, label: G }]} />
