import { useEffect, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const A = { country: 'US', line1: '548 Market Street', line2: '', city: 'San Francisco', region: 'CA', postalCode: '94104' }
/** Save pressed too early, then "the same as shipping". */
export function Copy() { const [v, setV] = useState<Partial<GlassAddress>>({ country: 'US' }); const [n, setN] = useState(0); return <main className="max-w-lg p-4"><GlassForm onSubmit={async () => { setN((n) => n + 1) }}><GlassAddressInput legend="Address" name="a" required value={v} onValueChange={setV} /><GlassSoftButton onClick={() => setV(A)}>Copy</GlassSoftButton><GlassFormSubmit>Save</GlassFormSubmit></GlassForm><p id="n">{n}</p><p id="v">{JSON.stringify(v)}</p></main> }
const all = Array.from({ length: 5000 }, (_, i) => `Guest ${i}`)
const Search = ({ top = false }) => { const [q, setQ] = useState(''); const [list] = useState(createVirtualListController); useEffect(() => { if (top) list.scrollTo(0, { align: 'start' }) }, [q]); return <main className="p-4"><input aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} /><GlassSoftButton onClick={() => list.scrollTo(3000)}>Down</GlassSoftButton><GlassVirtualList aria-label="Guests" controller={list} items={all.filter((g) => g.includes(q))} itemKey={(g) => g} className="h-96 w-80">{(g) => <GlassItem title={g} />}</GlassVirtualList></main> }
export function Found() { return <Search /> }
export function FoundTop() { return <Search top /> }
