import { useState } from 'react'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
const w = (typeof window === 'undefined' ? {} : window) as any
w.calls ??= []
const say = (n: string) => () => void w.calls.push(n)
const NEWS = ['Inès Moreau', 'Hollis Grant', 'The backup'].map((title, i) => ({ id: String(i), title, description: 'The contract is signed, and more words.', time: Date.now() - i * 3600e3, onSelect: say(title) }))
/** The bell, as its page has it. */
export const Bell = () => <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={NEWS} /></main>
export const BellLinks = () => <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={NEWS.map(({ onSelect, ...n }) => ({ ...n, href: '#' + n.id }))} /></main>
const Pop = ({ children }: any) => <main className="p-4"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>People</GlassPopoverTitle>{children}</GlassPopoverContent></GlassPopover></main>
export const Items = () => <Pop><GlassItemGroup>{NEWS.map((n) => <GlassItem key={n.id} media={<GlassAvatar name={n.title} aria-hidden />} title={n.title} description={n.description} meta="now" onClick={n.onSelect} />)}</GlassItemGroup></Pop>
export const List = () => <Pop><GlassVirtualList items={NEWS} className="h-48 w-full">{(n) => <GlassItem title={n.title} description={n.description} onClick={n.onSelect} />}</GlassVirtualList></Pop>
export const Leaders = () => <Pop><GlassLeaderboard items={NEWS.map((n, i) => ({ id: n.id, name: n.title, description: 'Harbour', score: 9 - i, onSelect: n.onSelect }))} /></Pop>
