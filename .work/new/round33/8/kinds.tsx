import { useState } from 'react'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassEmojiPanel, GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const KINDS = ['Files', 'People', 'Weather', 'Travel', 'Food', 'Money', 'Sport', 'Music', 'Home', 'Work']
const icons = (k: number) => Array.from({ length: k * 24 }, (_, i) => ({ name: `sign-${i}`, icon: <svg viewBox="0 0 24 24"><text x="12" y="17" textAnchor="middle" fontSize="12" fill="currentColor">{i}</text></svg>, group: KINDS[Math.floor(i / 24)] }))
const EIGHT = icons(8), SEVEN = icons(7)
const Icons = ({ of, one }: any) => { const [v, set] = useState<string | null>(one); return <><GlassIconPanel icons={of} value={v} onValueChange={set} /><output>{v}</output></> }
const Emojis = () => { const [v, set] = useState(''); return <><GlassEmojiPanel onEmojiSelect={(e: any) => set(e.emoji ?? JSON.stringify(e))} /><output>{v}</output></> }
export const Sidebar = () => <main className="flex"><aside className="w-60"><Emojis /></aside></main>
export const Bar = () => <main className="flex"><aside className="w-60"><Icons of={EIGHT} one="sign-170" /></aside></main>
export const Wide = () => <main className="flex"><aside className="w-96"><Emojis /></aside></main>
export const Turn = () => { const [w, set] = useState(384); return <main><button data-w="" onClick={() => set((w) => (w === 384 ? 240 : 384))}>Side</button><div style={{ width: w }}><Icons of={SEVEN} one="sign-100" /></div></main> }
export const Dia = () => <main className="p-4"><GlassDialog><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Folder</GlassDialogTitle><Emojis /></GlassDialogContent></GlassDialog></main>
export const Pick = () => { const [v, set] = useState(''); return <main className="p-4"><GlassEmojiPicker aria-label="Emoji" onEmojiSelect={(e: any) => set(e.emoji ?? JSON.stringify(e))} /><output>{v}</output></main> }
const MANY = [...KINDS, 'Health', 'School', 'Garden', 'Animals']
const LONG = Array.from({ length: 14 * 24 }, (_, i) => ({ name: `sign-${i}`, icon: <svg viewBox="0 0 24 24"><text x="12" y="17" textAnchor="middle" fontSize="12" fill="currentColor">{i}</text></svg>, group: MANY[Math.floor(i / 24)] }))
export const Fourteen = () => <main className="flex"><aside className="w-96"><Icons of={LONG} one={null} /></aside></main>
