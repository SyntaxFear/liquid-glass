'use client'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
const ICONS = ['sun', 'moon', 'star', 'cloud-rain', 'SnowFlakeIcon'].map((name) => ({ name, icon: <b>{name[0]}</b> }))
// A list of folders, each with its icon; a till; what people say, by day.
export const Desk = () => {
  const [rows, setRows] = useState([{ id: 1, name: 'Letters', icon: 'sun' as string | null }, { id: 2, name: 'Bills', icon: null }, { id: 3, name: 'Plans', icon: 'gone-one' }])
  const [paid, setPaid] = useState<[string, number][]>([]), [now, setNow] = useState<number | null>(null), [day, setDay] = useState('Mon')
  const words: any = { Mon: [['soup', 9], ['bread', 9], ['queue', 3]], Tue: [], Wed: [['soup', 2], ['cake', 30], ['a very long wait at the door', 8], ['queue', 14]] }
  return <div className="mx-auto max-w-4xl space-y-6 p-4"><GlassItemGroup className="max-w-md">{rows.map((r) => <GlassItem key={r.id} title={r.name} media={<GlassIconPicker size="sm" aria-label={`Icon of ${r.name}`} icons={ICONS} value={r.icon} onValueChange={(icon) => { log(`${r.name} ${icon}`); setRows((a) => a.map((x) => (x.id === r.id ? { ...x, icon } : x))) }} />} />)}</GlassItemGroup>
    <div className="grid gap-6 md:grid-cols-2"><div className="space-y-3"><GlassCalculator value={now} onValueChange={(v) => { log('see ' + v); setNow(v) }} onResult={(v) => log('sum ' + v)} /><GlassButton disabled={!now} onClick={() => { setPaid((a) => [...a, [`Meal ${a.length + 1}`, now!]]); setNow(null) }}>Put it on the bill</GlassButton></div><GlassReceipt title="Canteen" currency="EUR" items={paid.map(([title, price], i) => ({ id: `${i}`, title, price }))} payments={paid.length > 1 ? [{ label: 'Cash', amount: 50 }, { label: 'Back', amount: 50 - paid.reduce((a, b) => a + b[1], 0) }] : []}>Enjoy it.</GlassReceipt></div>
    <GlassTabs aria-label="Day" value={day} onValueChange={setDay} options={['Mon', 'Tue', 'Wed'].map((v) => ({ value: v, label: v }))} /><GlassWordCloud aria-label="Said" data={words[day].map(([label, value]: any) => ({ label, value }))} onActiveChange={(i) => log('at ' + i)} /></div>
}
