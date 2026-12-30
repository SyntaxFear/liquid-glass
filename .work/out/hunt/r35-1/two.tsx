import { useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const log = (x: string) => void ((window as any).log ??= []).push(x)
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitänsmütze'
export function Quick() {
  const files = [
    { name: 'a.txt', size: 10, src: 'data:text/plain,hello', description: <a href="#desc">In the box</a> },
    { name: LONG + '.floor', size: 0, src: '', content: <div className="grid gap-2 p-4"><Switch label="Sw" onChange={(c) => log('sw' + c)} /><input aria-label="field" defaultValue="abc" /><a href="#in">in</a></div> },
    { name: 'c.zip', src: '' },
  ]
  return <main className="p-8"><GlassQuickLook files={files} onIndexChange={(i) => log('i' + i)} onOpenChange={(o) => log('o' + o)} actions={(f, i) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="More">…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => log('m' + i)}>Rename</GlassMenuItem><GlassMenuItem>Delete</GlassMenuItem></GlassMenuContent></GlassMenu>}>
    <div id="q" className="flex gap-1">{files.map((f, i) => <GlassQuickLookItem key={i} index={i} />)}</div>
    <GlassItemGroup className="mt-4">{files.map((f, i) => <GlassItem key={i} asChild title={f.name} actions={<GlassSoftButton size="sm" onClick={() => log('act' + i)}>Act</GlassSoftButton>}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup>
  </GlassQuickLook></main>
}
const orders = Array.from({ length: 300 }, (_, i) => ({ id: i, name: i === 1 ? LONG + LONG : `Order ${i + 1}` }))
export function VList() {
  const [on, set] = useState<Record<number, boolean>>({})
  return <main className="p-4 grid gap-4">
    <div id="v1" className="flex h-80 flex-col gap-4 overflow-y-auto"><GlassVirtualList aria-label="Orders" items={orders} itemKey={(o) => o.id} rowProps={(o) => ({ 'data-row': o.id })}>{(o) => <GlassItem title={o.name} description={<a href={'#d' + o.id}>link</a>} meta={0} onClick={() => log('row' + o.id)} actions={<Switch label={'s' + o.id} checked={!!on[o.id]} onChange={(c) => { log('s' + o.id + c); set((w) => ({ ...w, [o.id]: c })) }} />} />}</GlassVirtualList><p>after</p></div>
    <div id="v2" className="flex h-60 gap-4"><p>Side</p><GlassVirtualList aria-label="B" items={orders} className="h-full flex-1">{(o) => <div className="px-3 py-2">{o.name}</div>}</GlassVirtualList></div>
    <div id="v3" className="flex h-60 flex-col"><p>Head</p><GlassVirtualList aria-label="C" items={orders} className="min-h-0 flex-1">{(o) => <div className="px-3 py-2">{o.name}</div>}</GlassVirtualList></div>
    <GlassVirtualList aria-label="E" items={[] as any[]} className="h-60" empty={<GlassEmptyState size="sm" className="m-auto" title="None" actions={<GlassSoftButton onClick={() => log('new')}>New</GlassSoftButton>} />}>{() => null}</GlassVirtualList>
    <GlassVirtualList aria-label="F" items={[] as any[]} empty={null}>{() => null}</GlassVirtualList>
  </main>
}
const Fill = () => <>{Array.from({ length: 30 }, (_, i) => <p key={i} className="py-2">Line {i} of the page <a href={'#l' + i}>go</a></p>)}</>
export function H1() { return <main className="px-4"><GlassPageHeader title={<a href="#t">{LONG}</a>} description={LONG + LONG} back={<GlassPageHeaderBack href="#back">{LONG}</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" onClick={() => log('share')}>Share</GlassSoftButton><Switch label="Sw" onChange={(c) => log('sw' + c)} /></>}><GlassTabs aria-label="T" options={[{ value: 'a', label: 'All' }, { value: 'b', label: 'New' }]} defaultValue="a" /></GlassPageHeader><Fill /></main> }
export function H2() { return <main className="p-4"><div id="box" className="flex h-96 flex-col gap-4 overflow-y-auto"><GlassPageHeader title="Svaneti" description="Six days" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => log('back')}>Trips</button></GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Share</GlassSoftButton>} /><Fill /></div></main> }
export function H3() { return <main className="p-4"><GlassPageHeader title="" description={null} back={null} actions={false}>{0}</GlassPageHeader><GlassPageHeader title="Only a name" actions={<GlassButton size="lg">Go</GlassButton>} sticky={false} /><Fill /></main> }
export function H4() { return <main className="px-4 text-center"><GlassPageHeader title="Svaneti" description="Six days on foot, from Mestia to Ushguli." /><Fill /></main> }
