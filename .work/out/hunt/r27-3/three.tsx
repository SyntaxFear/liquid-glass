import { useEffect, useState } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const R = { title: 'North & Pine', description: '12 Harbour Street\nPorto', details: [{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Date', value: '16 October 2026, 14:20' }], items: [{ id: '1', title: 'Enamel mug', description: 'Forest green', price: 24, quantity: 2 }, { id: '2', title: 'Coffee beans', price: 7.35, quantity: 0.5 }, { id: '3', title: 'Returned: tea towel', price: -9.9 }, { id: '4', title: 'Sticker', price: 0 }], adjustments: [{ label: 'Delivery', amount: 'Free' }, { label: 'Member, 10% off', amount: -4.18 }, { label: 'VAT', amount: 3.1 }], payments: [{ label: 'Gift card', amount: 20 }, { label: 'Visa 4242', amount: 20.7 }], code: 'https://np.example/r/20417', children: 'Thank you.' } as const
export const Bill = () => <div className="flex flex-wrap items-start gap-4"><GlassReceipt {...R} /><GlassReceipt {...R} currency="EUR" locale="de" details={[]} /><GlassPanel className="p-5"><GlassReceipt {...R} variant="bare" /></GlassPanel></div>
export const BillLater = () => { const [r, set] = useState<any>({ title: '…', items: [] }); useEffect(() => { const t = setTimeout(() => set(R), 500); return () => clearTimeout(t) }, []); return <GlassReceipt {...r} className="w-full max-w-sm" /> }
export const Down = () => {
  const [log, setLog] = useState<string[]>([]), [show, setShow] = useState(true); const add = (s: string) => setLog((l) => [...l, s])
  const work = (ms: number, fail?: boolean) => async ({ signal, progress }: any) => { for (let i = 1; i <= 10; i++) { await new Promise((r) => setTimeout(r, ms / 10)); if (signal.aborted) { add('aborted'); throw new Error('stop') } progress(i / 10); if (fail && i === 5) throw new Error('bad') } return new Blob(['hi'], { type: 'text/plain' }) }
  return <div className="flex flex-col items-start gap-4">
    <div className="flex items-center gap-3"><GlassButton>Share</GlassButton><GlassDownloadButton id="a" onDownload={work(1500)} filename="a.txt" onDownloaded={() => add('done')} /><GlassDownloadButton id="b" onDownload={work(800, true)} onDownloadError={(e: any) => add('error ' + e.message)} /></div>
    <GlassPanel className="flex w-80 items-center justify-between p-3"><span>Map.pdf</span><GlassTooltip><GlassTooltipTrigger asChild><GlassDownloadButton id="c" variant="soft" size="sm" iconOnly label="Download Map.pdf" href="./data.txt?x=1" filename="Map.txt" resetAfter={1500} onDownloaded={() => add('c')} onDownloadError={() => add('c error')} /></GlassTooltipTrigger><GlassTooltipContent>Download</GlassTooltipContent></GlassTooltip></GlassPanel>
    {show && <GlassDownloadButton id="d" className="w-full" size="lg" material="tinted" tint="#1e6ef4" label="Export" onDownload={work(3000)} />}
    <button id="hide" onClick={() => setShow(false)}>hide</button><output>{log.join('|')}</output></div>
}
const T = (n: number): GlassBrowserTab[] => Array.from({ length: n }, (_, i) => ({ value: 't' + i, label: ['Trip notes', 'Budget', 'Photos of the summer in Lisbon', 'Map', 'Packing', 'Letters'][i % 6] + (i > 5 ? ' ' + i : '') }))
export const Editor = () => {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(T(3)), [tab, setTab] = useState<string | null>('t0'), [n, setN] = useState(10), [text, setText] = useState<Record<string, string>>({}), [ask] = useState(() => createConfirm())
  return <div className="flex max-w-2xl flex-col gap-3"><GlassTabs aria-label="old" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
    <GlassBrowserTabs aria-label="Open files" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const v = 't' + n; setN(n + 1); setTabs((a) => [...a, { value: v, label: 'Untitled' }]); setTab(v) }} onClose={(i) => (i.unsaved ? ask() : true)}>
      {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="mt-3"><GlassTextarea aria-label={'Text of ' + t.label} value={text[t.value] ?? ''} onChange={(e: any) => { const v = e.target.value; setText((x) => ({ ...x, [t.value]: v })); setTabs((a) => a.map((o) => o.value === t.value ? { ...o, unsaved: !!v, label: v.split('\n')[0] || t.label } : o)) }} /></GlassBrowserTabsPanel>)}
    </GlassBrowserTabs>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close it?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <output id="o">{tabs.map((t) => t.value).join()} / {tab}</output></div>
}
export const Many = () => <GlassBrowserTabs aria-label="Many" defaultItems={T(14)} defaultValue="t7" onAdd={() => {}} />
