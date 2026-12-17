import { Suspense, startTransition, use, useDeferredValue, useOptimistic, useState, useTransition } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionList } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const W: any = window, no = new URLSearchParams(location.search).has('no'), wait = (n: number) => new Promise((r) => setTimeout(r, n))
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
/** React's own way: useOptimistic, the answer in a transition. */
export function Opt() {
  const [real, set] = useState<any>({ on: false, tab: 'a', kind: 'a', stars: 2, vol: 30, page: 1, sort: o }), [d, hope] = useOptimistic(real, (s: any, x: any) => ({ ...s, ...x }))
  const s = (k: string) => (v: any) => startTransition(async () => { hope({ [k]: v }); await wait(600); if (!no) startTransition(() => set((r: any) => ({ ...r, [k]: v }))) })
  W.real = real; W.seen = d
  return <div className="grid max-w-xl gap-4 p-6"><Switch label="on" checked={d.on} onChange={s('on')} /><GlassTabs aria-label="tab" options={o} value={d.tab} onValueChange={s('tab')} /><GlassSelect label="kind" options={o} value={d.kind} onValueChange={s('kind')} /><GlassRating aria-label="stars" value={d.stars} onValueChange={s('stars')} /><RangeSlider label="vol" value={d.vol} onChange={s('vol')} /><GlassPagination pages={9} page={d.page} onPageChange={s('page')} /><GlassSortableList aria-label="sort" items={d.sort} onItemsChange={s('sort')} /></div>
}
const cache = new Map<string, Promise<string>>(), get = (k: string) => cache.get(k) ?? (cache.set(k, wait(900).then(() => 'Data of ' + k)), cache.get(k)!)
const Data = ({ k }: { k: string }) => <p data-data>{use(get(k))}</p>
/** Tabs in a transition over content that suspends; a search that is deferred; content that is fetched as it opens. */
export function Susp() {
  const [tab, setTab] = useState('a'), [busy, start] = useTransition(), [q, setQ] = useState(''), late = useDeferredValue(q)
  return <div className="grid max-w-xl gap-4 p-6"><GlassTabs aria-label="tab" options={o} value={tab} onValueChange={(v) => start(() => setTab(v))} /><i data-busy>{String(busy)}</i><Suspense fallback={<p data-wait>…</p>}><Data k={tab} /></Suspense>
    <GlassInput aria-label="q" value={q} onValueChange={setQ} /><Suspense fallback={<p>first</p>}><div data-q><Data k={'q' + late} /></div></Suspense>
    <GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><Suspense fallback={<p>Loading</p>}><Data k="dialog" /><GlassInput aria-label="inside" /></Suspense><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassPopover><GlassPopoverTrigger>popover</GlassPopoverTrigger><GlassPopoverContent aria-label="pp"><Suspense fallback={<p>Loading</p>}><Data k="popover" /><div className="h-60 w-72">tall</div></Suspense></GlassPopoverContent></GlassPopover>
    <Suspense fallback={<p>whole dialog</p>}><GlassDialog><GlassDialogTrigger>bare dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Bare</GlassDialogTitle><Data k="bare" /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></Suspense>
    <GlassAccordion><GlassAccordionList><GlassAccordionItem value="x"><GlassAccordionTrigger>acc</GlassAccordionTrigger><GlassAccordionContent><Suspense fallback={<p>Loading</p>}><Data k="acc" /><div className="h-40">tall</div></Suspense></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></div>
}
