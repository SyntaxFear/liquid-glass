import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const say = (...a: any[]) => void (w.said = [...(w.said ?? []), a])
const wait = (ms = 200) => new Promise<void>((r) => setTimeout(r, ms))
/** A feed: the parent keeps it all, the server answers with the whole post. */
const db: any = { 1: { id: 1, likes: 999, liked: false }, 2: { id: 2, likes: 12, liked: true }, 3: { id: 3, likes: 0, liked: false } }
export function Feed() {
  const [posts, set] = useState<any[]>(() => Object.values(db).map((p: any) => ({ ...p }))); const [n, setN] = useState(0); const [short, cut] = useState(false)
  const load = async () => { await wait(); set(Object.values(db).map((p: any) => ({ ...p }))); setN((x) => x + 1) }
  return <><GlassToaster /><button onClick={load}>Refresh {n}</button><button onClick={() => cut(!short)}>Liked only</button><div className="grid gap-3 sm:grid-cols-3">{posts.filter((p) => !short || p.liked).map((p) => <GlassCard key={p.id} data-post={p.id} className="p-4"><p>Post {p.id}</p>
    <GlassLikeButton variant="soft" label={`Like post ${p.id}`} count={p.likes} defaultPressed={p.liked} onPressedChange={async (liked) => { say(p.id, liked); await wait(); if (p.id === 3) throw new Error('no'); db[p.id].liked = liked; db[p.id].likes += liked ? 1 : -1 }} onPressError={() => toast({ title: 'Not saved' })} />
    <GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${p.id}`} defaultPressed={false} onPressedChange={(f) => say('f', p.id, f)} /></GlassCard>)}</div></>
}
/** The parent keeps both, and writes at once. */
export function Post() {
  const [liked, setLiked] = useState(false); const [n, setN] = useState(41); const [f, setF] = useState(false); const [followers, setFollowers] = useState(1299)
  return <GlassPanel className="flex gap-3 p-4"><GlassLikeButton pressed={liked} count={n} onPressedChange={(x) => { setLiked(x); setN(n + (x ? 1 : -1)); return wait() }} /><GlassFollowButton pressed={f} label="Folgen" pressedLabel="Gefolgt" undoLabel="Nicht mehr folgen" onPressedChange={(x) => { setF(x); setFollowers(followers + (x ? 1 : -1)) }} /><p data-n>{n} {String(liked)} {followers}</p></GlassPanel>
}
/** Files: hold to delete each; hold one to open a dialog; hold in a dialog to leave. */
export function Files() {
  const [all, set] = useState(['a.txt', 'b.txt', 'c.txt']); const [ask, setAsk] = useState(false); const [off, setOff] = useState(false)
  return <><GlassToaster /><GlassPanel className="p-4">{all.map((f) => <div key={f} className="flex items-center justify-between py-1">{f}<GlassHoldButton variant="soft" size="sm" pendingLabel="Deleting" aria-label={`Hold to delete ${f}`} duration={500} onConfirm={async () => { say('del', f); await wait(); set((a) => a.filter((x) => x !== f)); toast({ title: f + ' deleted' }) }}>Hold to delete</GlassHoldButton></div>)}</GlassPanel>
    <GlassHoldButton duration={400} resetAfter={300} onConfirm={() => { say('ask'); setAsk(true) }}>Hold to ask</GlassHoldButton><GlassHoldButton duration={400} disabled={off} errorLabel="Nicht gelöscht" onConfirm={async () => { say('fail'); await wait(); throw new Error('x') }}>Halten zum Löschen</GlassHoldButton><button onClick={() => setOff(!off)}>off</button>
    <GlassDialog open={ask} onOpenChange={(o) => { say('dialog', o); setAsk(o) }}><GlassDialogContent><GlassDialogTitle>Really?</GlassDialogTitle><GlassButton onClick={() => setAsk(false)}>No</GlassButton><GlassHoldButton variant="soft" duration={400} onConfirm={async () => { await wait(); setAsk(false); toast({ title: 'Done' }) }}>Hold to leave</GlassHoldButton></GlassDialogContent></GlassDialog></>
}
/** A small editor. */
export function Editor() {
  const [font, set] = useState<string | null>(null); const [title, setTitle] = useState('Hello')
  return <GlassCard className="w-80 max-w-full p-4"><GlassFontPicker aria-label="Font" fonts={['Georgia', { family: 'Inter', css: 'var(--font-sans)', category: 'Sans' }, { family: 'Courier New', category: 'Mono' }, { family: 'Symbol', symbols: true, category: 'Signs' }]} suggested={['Courier New']} suggestedLabel="Im Dokument" value={font} onValueChange={(f) => { say('font', f); set(f) }} loadFont={async (f) => { say('load', f); await wait(); if (f === 'Georgia') throw new Error('net') }} className="w-full" /><GlassInput aria-label="Title" value={title} onValueChange={(v: string) => setTitle(v)} /><p data-text style={{ fontFamily: font ?? undefined }}>{title}</p></GlassCard>
}
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const ICONS = ['sun', 'cloud-rain', 'arrow-left', 'ArrowRightIcon', 'home', 'star', 'heart', 'folder', 'mail', 'key'].map((name, i) => ({ name, icon: G(`M4 ${4 + i}h16M12 ${2 + i}v${20 - i}`), group: i < 5 ? 'One' : 'Two' })).concat(Array.from({ length: 80 }, (_, i) => ({ name: `shape-${i}`, icon: G(`M${i % 20} 2v20M2 ${i % 22}h20`), group: `Kind ${i % 5}` })))
/** Folders: a new one in a sheet, needs an icon; one in the list changes it. */
export function Folders() {
  const [all, set] = useState([{ n: 'Bills', i: 'sun' as string | null }, { n: 'Trips', i: 'shape-70' as string | null }])
  return <><GlassToaster /><ul>{all.map((f, k) => <li key={k} className="flex items-center gap-2 p-1" data-folder={f.i ?? ''}><GlassIconPicker aria-label={`Icon of ${f.n}`} icons={ICONS} value={f.i} onValueChange={(i) => { say('icon', i); set((a) => a.map((x, m) => (m === k ? { ...x, i } : x))) }} />{f.n}</li>)}</ul>
    <GlassSheet><GlassSheetTrigger>New folder</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New folder</GlassSheetTitle><form className="grid gap-3" onSubmit={async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)) as any; say('sent', d); await wait(); set((a) => [...a, { n: d.name, i: d.icon }]); toast({ title: 'Made' }) }}><GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker required icons={ICONS} labels={{ search: 'Symbol suchen' } as any} /><GlassFieldError /></GlassField><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Neu" /></GlassField><GlassButton type="submit">Create</GlassButton></form></GlassSheetContent></GlassSheet>
    <GlassIconPicker asChild icons={ICONS} defaultValue="star"><GlassButton>Change icon</GlassButton></GlassIconPicker></>
}
