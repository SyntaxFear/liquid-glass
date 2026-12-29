import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
const M = ({ children, sw }: any) => <GlassContextMenu><GlassContextMenuTrigger asChild>{children}</GlassContextMenuTrigger><GlassContextMenuContent aria-label="M"><GlassMenuItem onSelect={() => {}}>Throw away</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
export const Swipe = () => <GlassItemGroup aria-label="L">{[1, 2, 3].map((i) => <M key={i}><div><GlassItem title={'Row ' + i} href={'#' + i} swipeActions={[{ label: 'Delete', icon: <i>x</i>, onSelect: () => {} }]} /></div></M>)}</GlassItemGroup>
export const Plain = () => <GlassItemGroup aria-label="L">{[1, 2, 3].map((i) => <M key={i}><div><GlassItem title={'Row ' + i} href={'#' + i} /></div></M>)}</GlassItemGroup>
export const Link = () => <M><a href="#1" className="block p-6">Row 2</a></M>
