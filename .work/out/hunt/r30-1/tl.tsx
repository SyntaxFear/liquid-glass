import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const q = (k: string) => new URLSearchParams(location.search).get(k)
export const List = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassTransferList aria-label="T" className={q('h') ?? 'h-96'} filterable size={(q('size') as any) ?? 'md'} options={['Projector', 'Board', 'Camera', 'Coffee', 'Tea', 'Water', 'Fruit', 'Paper'].map((label) => ({ value: label, label }))} defaultValue={q('none') ? [] : ['Coffee']} /></GlassDialogContent></GlassDialog>
const M = () => <GlassMenu><GlassMenuTrigger>Go</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu>
export const Bare = () => <main className="p-6"><M /></main>
export const OnPanel = () => <main className="p-6"><GlassPanel className="w-[568px] p-4"><div className="h-36" /><M /></GlassPanel></main>
export const OnItem = () => <main className="p-6"><GlassItemGroup className="w-[568px]"><GlassItem title="One" swipeActions={[{ label: 'Remove', icon: <b>x</b>, onSelect: () => {} }]} /><GlassItem title="Two" /></GlassItemGroup></main>
