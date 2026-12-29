import { useEffect, useState } from 'react'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import L1 from '@/docs/demos/glass-like-button-basic'
import L2 from '@/docs/demos/glass-like-button-comments'
import L3 from '@/docs/demos/glass-like-button-icons'
import F1 from '@/docs/demos/glass-follow-button-basic'
import F2 from '@/docs/demos/glass-follow-button-people'
import F3 from '@/docs/demos/glass-follow-button-words'
import P1 from '@/docs/demos/glass-page-header-basic'
import P2 from '@/docs/demos/glass-page-header-plain'
import T1 from '@/docs/demos/glass-font-picker-basic'
import T2 from '@/docs/demos/glass-font-picker-fetched'

type Post = { id: string; text: string; likes: number; liked: boolean }
const first: Post[] = [{ id: 'a', text: 'Kazbek at six in the morning', likes: 999, liked: false }, { id: 'b', text: 'The harbour of Batumi', likes: 0, liked: false }, { id: 'c', text: 'Bread from the tone', likes: 41, liked: true }]
const read = (): Post[] => JSON.parse(localStorage.getItem('posts') ?? 'null') ?? first
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const Feed = () => {
  const [posts, set] = useState<Post[]>([]); const [all, setAll] = useState(true)
  const load = () => wait(200).then(() => set(read()))
  useEffect(() => { load() }, [])
  const save = async (id: string, on: boolean) => { await wait(300); localStorage.setItem('posts', JSON.stringify(read().map((p) => (p.id === id ? { ...p, liked: on, likes: p.likes + (on === p.liked ? 0 : on ? 1 : -1) } : p)))); await load() }
  return <div className="mx-auto max-w-xl pb-[900px]">
    <GlassPageHeader title="Photos from the mountains" description="What friends took this week" back={<GlassPageHeaderBack href="#home">Home</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" variant="quiet" iconOnly aria-label="Search">S</GlassSoftButton><GlassDropdownMenu><GlassDropdownMenuTrigger asChild><GlassSoftButton size="lg" variant="quiet" iconOnly aria-label="More">…</GlassSoftButton></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Share</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></>}>
      <GlassTabs aria-label="Show" value={all ? 'all' : 'liked'} onValueChange={(v) => setAll(v === 'all')} options={[{ value: 'all', label: 'All' }, { value: 'liked', label: 'Liked' }]} />
    </GlassPageHeader>
    <div className="flex flex-col gap-4">{posts.filter((p) => all || p.liked).map((p) => <GlassCard key={p.id} className="p-5"><div data-post={p.id}><p className="mb-24">{p.text}</p><div className="flex items-center gap-3"><GlassLikeButton count={p.likes} defaultPressed={p.liked} onPressedChange={(on) => save(p.id, on)} /><GlassLikeButton variant="soft" showLabel label="Save" tone="yellow" /><GlassFollowButton name="Ana" /></div></div></GlassCard>)}</div><footer>Foot</footer></div>
}
export const Demos = () => <div className="flex flex-col items-center gap-8"><L1 /><L2 /><L3 /><F1 /><F2 /><F3 /></div>
export const Heads = () => <div className="flex flex-col gap-8"><P2 /><T1 /><T2 /></div>
export const Head1 = () => <P1 />
export const Editor = () => {
  const [font, setFont] = useState<string | null>(() => localStorage.getItem('font') ?? 'Georgia')
  return <div className="mx-auto flex max-w-xl flex-col gap-5"><GlassPageHeader title="Letter" description="Draft" actions={<GlassButton size="sm">Print</GlassButton>} />
    <GlassFontPicker aria-label="Font" value={font} onValueChange={(f) => { setFont(f); localStorage.setItem('font', f ?? '') }} suggested={['Georgia', 'Arial']} />
    <GlassFontPicker aria-label="Own" fonts={['Inter', { family: 'Playfair Display', category: 'Serif' }, { family: 'Lobster', category: 'Display' }]} loadFont={(f) => { (window as any).asked = [...((window as any).asked ?? []), f] }} defaultValue="Lobster" size="lg" />
    <p id="text" style={{ fontFamily: font ?? undefined }} className="text-xl">Dear Nino, the mountains are white again.</p></div>
}
