import { useRef, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const LONG = 'I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that anything had moved, and the kitchen had the right number of plates.'
const ALL = Array.from({ length: 14 }, (_, i) => ({ id: `q${i}`, name: ['Ana Beridze', 'Mateo Silva', 'Hana Mori', 'Kwame Mensah', 'Ingrid Dahl'][i % 5] + ' ' + i, text: i % 3 === 0 ? LONG : i % 3 === 1 ? 'We were open again by noon.' : 'It says what it will cost, and then it costs that. The garden is quiet and the breakfast is late, as it should be.', about: ['quiet', 'breakfast', 'garden'][i % 3], likes: i * 3 }))
/** What guests said: a cloud of their words over a wall of letters; hearts, more of them, one taken away and back, the same heart in a dialog. */
export function Wall() {
  const [tab, setTab] = useState<'wall' | 'words'>('wall'); const [only, setOnly] = useState<string[]>([]); const [n, setN] = useState(7); const [gone, setGone] = useState<string[]>([])
  const [liked, setLiked] = useState<string[]>([])
  const like = async (id: string, on: boolean) => { log('like', id, on); setLiked((l) => (on ? [...l, id] : l.filter((x) => x !== id))); await wait(300); if (id === 'q1') { setLiked((l) => l.filter((x) => x !== id)); throw new Error('no') } }
  const left = ALL.slice(0, n).filter((q) => !gone.includes(q.id) && (!only.length || only.includes(q.about)))
  const heart = (q: (typeof ALL)[number], v: 'soft' | 'glass' = 'soft') => <GlassLikeButton variant={v} size="sm" label={`Like ${q.name}`} count={q.likes + (liked.includes(q.id) ? 1 : 0)} pressed={liked.includes(q.id)} onPressedChange={(on) => like(q.id, on)} onPressError={() => log('refused')} />
  const words = Object.entries(left.reduce((m, q) => { for (const w of q.text.toLowerCase().replace(/[^a-z ]/g, '').split(' ')) if (w.length > 4) m[w] = (m[w] ?? 0) + 1; return m }, {} as Record<string, number>)).map(([label, value]) => ({ label, value }))
  return <div className="flex w-full max-w-4xl flex-col gap-4 p-3"><GlassToaster /><GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'wall', label: 'Letters' }, { value: 'words', label: 'Words' }]} />
    <GlassChipGroup aria-label="About">{['quiet', 'breakfast', 'garden'].map((w) => <GlassChip key={w} pressed={only.includes(w)} onPressedChange={(on) => setOnly((o) => (on ? [...o, w] : o.filter((x) => x !== w)))}>{w}</GlassChip>)}</GlassChipGroup>
    <div hidden={tab !== 'words'}><GlassWordCloud aria-label="Their words" data={words} height={220} onActiveChange={(i) => log('word', i === null ? null : words[i]?.label)} /></div>
    <div hidden={tab !== 'wall'}><GlassMasonryGrid role="list">{left.map((q) => <GlassTestimonial key={q.id} role="listitem" data-q={q.id} variant="plate" lines={3} name={q.name} trailing={<span className="flex gap-1">{heart(q)}<GlassPopconfirm size="sm" title="Take it away?" onConfirm={async () => { await wait(200); setGone((g) => [...g, q.id]); toast('Taken away', { action: { label: 'Undo', onAction: () => setGone((g) => g.filter((x) => x !== q.id)) } }) }}>Remove</GlassPopconfirm><GlassDialog><GlassDialogTrigger size="sm">Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{q.name}</GlassDialogTitle><p>{q.text}</p>{heart(q)}</GlassDialogContent></GlassDialog></span>}>{q.text}</GlassTestimonial>)}</GlassMasonryGrid></div>
    {n < ALL.length && <GlassButton onClick={() => setN(ALL.length)}>More</GlassButton>}</div>
}
/** The same people going by, a heart on each. */
export function Row() {
  return <div className="w-full max-w-3xl p-3"><GlassMarquee aria-label="What they say" draggable speed={30} contentClassName="gap-4 items-stretch">{ALL.slice(0, 4).map((q) => <GlassTestimonial key={q.id} variant="plate" className="w-64" lines={3} name={q.name} href="#there" trailing={<GlassLikeButton variant="soft" size="sm" label={`Like ${q.name}`} defaultPressed={q.id === 'q2'} count={q.likes} onPressedChange={(on) => log('like', q.id, on)} />}>{q.text}</GlassTestimonial>)}</GlassMarquee><p>after</p></div>
}
