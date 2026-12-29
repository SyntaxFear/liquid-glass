import { useState } from 'react'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const I = () => <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
const tone = (s: number) => { const n = s * 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer); const w = (o: number, t: string) => [...t].forEach((c, i) => (b[o + i] = c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) b[44 + i] = 128 + 20 * Math.sin(i / (3 + (i >> 11) % 5)) ; return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
export function Mail() {
  const [items, setItems] = useState(() => Array.from({ length: 400 }, (_, i) => ({ id: i, from: ['Ana Beridze', 'Karl Voss', 'Mina Sato'][i % 3] + ' ' + i, text: 'About the walk' + (i % 4 ? '' : ' and the huts, and who brings the map, and who has the keys of the car') })))
  const remove = (id: number) => { setItems((a) => a.filter((x) => x.id !== id)); toast('Deleted ' + id) }
  const [cs, setCs] = useState([{ id: '1', author: 'Ana Beridze', time: '2026-12-01T10:00:00Z', body: 'Shall we go on Friday?' }, { id: '2', parentId: '1', author: 'Karl Voss', time: '2026-12-01T11:00:00Z', body: 'Yes!', mine: true }] as any[])
  return <div className="min-h-screen bg-white p-4 text-black dark:bg-neutral-950 dark:text-white"><div className="flex flex-col gap-3">
    <GlassVirtualList aria-label="Letters" items={items} itemKey={(x) => x.id} className="h-[520px]">{(x) => <GlassContextMenu><GlassContextMenuTrigger asChild><div><GlassItem media={<GlassAvatar name={x.from} />} title={x.from} description={x.text} href={'#' + x.id} swipeActions={[{ label: 'Delete', icon: <I />, tone: 'red', onSelect: () => remove(x.id) }, { label: 'Pin', icon: <I />, onSelect: () => { toast('Pinned ' + x.id) }, removes: false }]} /></div></GlassContextMenuTrigger><GlassContextMenuContent aria-label={x.from}><GlassMenuItem onSelect={() => remove(x.id)}>Throw away</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>}</GlassVirtualList>
    <GlassSheet><GlassSheetTrigger>Talk</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Talk</GlassSheetTitle><GlassSheetBody><GlassCommentThread aria-label="Comments" comments={toCommentTree(cs)} onSend={(body, to) => setCs((a) => [...a, { id: String(a.length + 1), parentId: to?.id, author: 'Karl Voss', time: new Date().toISOString(), body, mine: true }])} onEdit={(c, body) => setCs((a) => a.map((x) => x.id === c.id ? { ...x, body } : x))} onRemove={(c) => setCs((a) => a.filter((x) => x.id !== c.id))} onLike={() => {}} /></GlassSheetBody></GlassSheetContent></GlassSheet>
  </div><GlassToaster /></div>
}
export function Work() {
  const [n, setN] = useState(false)
  const [sent, setSent] = useState('')
  const [src] = useState(() => [tone(8), tone(8)])
  return <div className="min-h-screen bg-white p-4 text-black dark:bg-neutral-950 dark:text-white"><div className="mx-auto flex max-w-4xl flex-col gap-6">
    <div className="flex flex-wrap items-start gap-3"><GlassAudioPlayer src={src[0]} label="Voice note" /><GlassPlaylist tracks={[{ id: 'a', title: 'Night Tram', src: src[1], duration: 8 }]} title="Evenings" /><GlassGauge label="Load" value={64} /></div>
    <GlassTreeTable aria-label="Budget" columns={[{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent', align: 'end' }, { accessor: 'on', header: 'Kept', cell: (r: any) => <Switch checked size="sm" /> }, { accessor: 'go', header: '', cell: (r: any) => <GlassSoftButton size="sm" onClick={() => setSent('go ' + r.name)}>Go</GlassSoftButton> }] as any} data={[{ id: 't', name: 'Travel', spent: 1080, children: [{ id: 'tr', name: 'Trains', spent: 284 }] }, { id: 'f', name: 'Food', spent: 20 }] as any} defaultExpanded={['t']} selectable />
    <GlassAccordion><GlassAccordionItem value="p"><GlassAccordionTrigger>Plans</GlassAccordionTrigger><GlassAccordionContent><GlassPricingTable periods={[{ value: 'm', label: 'Monthly', unit: 'a month' }, { value: 'y', label: 'Yearly', unit: 'a month' }]} plans={[{ value: 'solo', title: 'Solo', price: 0, features: ['1 seat'] }, { value: 'team', title: 'Team', price: { m: 15, y: 12 }, highlighted: true, features: ['10 seats'] }]} onChoose={(p, q) => setSent(p + ' ' + q)} /></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="v"><GlassAccordionTrigger>Vote</GlassAccordionTrigger><GlassAccordionContent><GlassPoll question="Where to?" options={[{ value: 'a', label: 'Mestia', votes: 4 }, { value: 'b', label: 'Ushguli', votes: 9 }] as any} /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    <GlassDialog open={n} onOpenChange={setN}><GlassDialogTrigger>Columns</GlassDialogTrigger><GlassDialogContent className="w-[min(44rem,calc(100%-2rem))]"><GlassDialogTitle>Columns</GlassDialogTitle><form method="dialog" onSubmit={(e) => setSent(new FormData(e.currentTarget).getAll('cols').join())}><GlassTransferList name="cols" aria-label="Columns" options={['Name', 'City', 'Total', 'Due'].map((l) => ({ value: l.toLowerCase(), label: l }))} defaultValue={['due']} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
    <output id="sent">{sent}</output>
  </div><GlassToaster /></div>
}
