import Treemap from '@/docs/demos/glass-treemap-basic'
import { GlassBarChart } from '@/components/liquid-glass/glass-chart'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const List = () => <GlassItemGroup className="mt-5"><GlassItem title="Rent" description="1 October" meta="€ 1,150" /><GlassItem title="Market" description="3 October" meta="€ 42" /><GlassItem title="Trains" description="4 October" meta="€ 18" /></GlassItemGroup>
export const Tree = () => <main className="p-2 text-neutral-900 dark:text-white"><Treemap /><List /></main>
const L = (label: string, value: number) => ({ label, value })
const three = [{ label: 'House', children: [L('Rent', 1150), L('Power', 140), L('Repairs', 95)] }, { label: 'Food', children: [L('Market', 420), L('Eating out', 210), L('Coffee', 64)] }, { label: 'Travel', children: [L('Trains', 180), L('A weekend in Batumi', 260), L('Bicycle', 45)] }]
export const Low = () => <main className="text-neutral-900 dark:text-white"><section className="rounded-3xl bg-sky-200 p-5"><GlassTreemap aria-label="Spent" data={three} height={240} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /><GlassCard className="mt-5 h-40 p-4">Next</GlassCard></section></main>
