'use client'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useQueryState, parseAsInteger } from 'nuqs'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const o = [{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]
export function List() {
  const q = useSearchParams(), router = useRouter(), path = usePathname(), [find, setFind] = useQueryState('find', { defaultValue: '' }), [nat, setNat] = useQueryState('nat', { defaultValue: '' }), [vol, setVol] = useQueryState('vol', parseAsInteger.withDefault(30))
  const set = (k: string, v: string) => { const n = new URLSearchParams(q); n.set(k, v); router.push(path + '?' + n) }
  return <div className="flex flex-col gap-4"><input aria-label="nat" className="border" value={nat} onChange={(e) => setNat(e.target.value)} /><GlassInput aria-label="find" value={find} onValueChange={(v) => setFind(v)} /><GlassTabs aria-label="t" options={o} value={q.get('tab') ?? 'all'} onValueChange={(v) => set('tab', v as string)} /><div className="w-80"><RangeSlider label="vol" value={vol} onChange={setVol} /></div><GlassPagination pages={9} page={Number(q.get('page') ?? 1)} getHref={(p) => `${path}?page=${p}`} onPageChange={(p, d) => { d.event?.preventDefault(); set('page', String(p)) }} /></div>
}
