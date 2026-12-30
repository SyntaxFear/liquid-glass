import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const L = (label: string, value: number) => ({ label, value })
const DATA: any = {
  docs: [{ label: 'House', children: [L('Rent', 1150), L('Power', 140), L('Repairs', 95), L('Water', 38)] }, { label: 'Food', children: [L('Market', 420), L('Eating out', 210), L('Coffee', 64)] }, { label: 'Travel', children: [L('Trains', 180), L('A weekend in Batumi', 260), L('Bicycle', 45)] }, { label: 'Rest', children: [L('Books', 52), L('Cinema', 36), L('Gifts', 88)] }],
  three: [{ label: 'House', children: [L('Rent', 1150), L('Power', 140), L('Repairs', 95)] }, { label: 'Food', children: [L('Market', 420), L('Eating out', 210), L('Coffee', 64)] }, { label: 'Travel', children: [L('Trains', 180), L('A weekend in Batumi', 260), L('Bicycle', 45)] }],
  flat: [L('Photos', 48), L('Apps', 31), L('System', 22), L('Mail', 9), L('Music', 7), L('Other', 3)],
}
const q = new URLSearchParams(location.search)
const [set, h, w] = (window as any).name.split(' ')
export const One = () => <main style={{ width: +w || undefined }} className="text-neutral-900 dark:text-white"><GlassTreemap aria-label="Spent" data={DATA[set || 'docs']} height={+h || 320} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /><GlassPanel className="mt-5 h-40 p-4">Next</GlassPanel></main>
