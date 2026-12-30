import { useState } from 'react'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const Hold = () => { const [n, set] = useState(0); return <main className="mx-auto max-w-xl space-y-4 p-4"><GlassPanel className="p-5"><h2 className="font-semibold">Danger</h2><p className="mb-4 text-sm">All your projects go.</p>
 <div className="flex flex-wrap gap-3"><GlassHoldButton variant="soft" pendingLabel="Deleting" successLabel="Deleted" resetAfter={500} duration={600} onConfirm={() => (set((x) => x + 1), wait(200))}>Hold to delete</GlassHoldButton><button>Cancel</button></div></GlassPanel>
 <GlassHoldButton size="lg" tone="green" className="w-full" duration={600} resetAfter={500} onConfirm={() => set((x) => x + 1)}>Hold to pay $48.00</GlassHoldButton><p data-n>{n}</p></main> }
const tips = Array.from({ length: 12 }, (_, i) => ({ t: 'Tip ' + (i + 1), x: 'Pack the tent last. '.repeat(1 + (i % 3)) }))
export const Stack = () => { const [i, set] = useState<number | null>(0); return <main className="p-4"><GlassCardStack aria-label="Tips" className="mx-auto max-w-72" onValueChange={set}>{tips.map(({ t, x }) => <article key={t} className="flex h-44 flex-col gap-2"><h3 className="font-semibold">{t}</h3><p className="text-sm">{x}</p></article>)}</GlassCardStack><p data-i>{String(i)}</p></main> }
const guests = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: ['Ana', 'Kwame', 'Yuki', 'Mateo'][i % 4] + ' ' + i }))
export const List = () => { const [q, set] = useState(''); const [c, setC] = useState<number | null>(null); const [l] = useState(createVirtualListController); const items = guests.filter((g) => g.name.toLowerCase().includes(q)); return <main className="mx-auto max-w-md space-y-4 p-4"><GlassInput aria-label="Search" value={q} onValueChange={(v: string) => set(v.toLowerCase())} /><GlassVirtualList aria-label="Guests" items={items} itemKey={(g) => g.id} controller={l} className="h-96" empty="Nobody by that name">{(g) => <GlassItem media={<GlassAvatar name={g.name} size="sm" aria-hidden />} title={g.name} selected={c === g.id} onClick={() => setC(g.id)} />}</GlassVirtualList><button onClick={() => l.scrollTo(4999)}>Last</button><p data-c>{String(c)}</p></main> }
const cols = ['Name', 'City', 'Total', 'Date', 'Status', 'Phone', 'Mail', 'Notes'].map((v) => ({ value: v.toLowerCase(), label: v }))
export const Move = () => { const [v, set] = useState(['city']); return <main className="mx-auto max-w-2xl p-4"><h1 className="mb-4 text-xl font-semibold">Columns</h1><GlassTransferList aria-label="Columns of the report" options={cols} value={v} onValueChange={set} filterable /><p data-v>{v.join()}</p></main> }
