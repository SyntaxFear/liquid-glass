import { useState } from 'react'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const ICONS = Array.from({ length: 80 }, (_, i) => ({ name: `sign-${i}`, icon: <svg viewBox="0 0 24 24"><text x="12" y="17" textAnchor="middle" fontSize="14" fill="currentColor">{i}</text></svg>, group: i < 40 ? 'Small' : 'Large' }))
const P = ({ one = 'sign-70' }) => { const [v, set] = useState<string | null>(one); return <><GlassIconPanel icons={ICONS} value={v} onValueChange={set} /><output>{v}</output></> }
export const Plain = () => <main className="p-4"><P /></main>
/** Settings of a folder, on a card of the page. */
export const Settings = () => <main className="p-4"><GlassPanel className="p-5"><P /></GlassPanel></main>
export const Sidebar = () => <main className="flex"><aside className="w-60"><P /></aside></main>
export const Pop = () => <main className="p-4"><GlassPopover><GlassPopoverTrigger>Folder</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>Icon</GlassPopoverTitle><P /></GlassPopoverContent></GlassPopover></main>
export const Emoji = () => { const [v, set] = useState(''); return <main className="p-4"><div className="w-60"><GlassEmojiPanel onEmojiSelect={(e: any) => set(JSON.stringify(e))} /></div><output>{v}</output></main> }
export const Picker = () => <main className="p-4"><GlassIconPicker aria-label="Icon" icons={ICONS} defaultValue="sign-70" /></main>
