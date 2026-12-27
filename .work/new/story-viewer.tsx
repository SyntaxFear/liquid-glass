import { useEffect, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassStoryViewer, type GlassStory, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const COLOURS = ['#c96f4a', '#2f6f8f', '#3f7a62', '#5b4a8a', '#b8860b']
const pic = (n: number, wide = false) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide ? 1600 : 720}" height="${wide ? 900 : 1280}" viewBox="0 0 90 160"><path fill="${COLOURS[n % 5]}" d="M-200 0h500v160H-200z"/><circle cx="45" cy="80" r="${20 + n}" fill="#fff"/></svg>`)}`
const story = (id: string, more: Partial<GlassStory> = {}): GlassStory => ({ id, src: pic([...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 5), alt: `Picture ${id}`, ...more })
const some = (id: string, count: number, more: Partial<GlassStory> = {}): GlassStoryPerson => ({ id, name: `Name ${id}`, stories: Array.from({ length: count }, (_, i) => story(`${id}${i + 1}`, more)) })
const three = [some('a', 3, { caption: 'Some words', when: '2h' }), some('b', 2), some('c', 1)]
const brief = [some('a', 2, { duration: 0.4 }), some('b', 1, { duration: 0.4 })]
const told = { onSeen: (s: GlassStory, p: GlassStoryPerson) => say(`${p.id}/${s.id}`), onOpenChange: (open: boolean, d: any) => say(open ? 'open' : `closed ${d.reason}`), onPersonChange: (id: string) => say(`person ${id}`) }

export const Basic = () => <GlassStoryViewer people={three} duration={30} {...told} />
export const Many = () => <GlassStoryViewer people={Array.from({ length: 200 }, (_, i) => ({ id: `n${i}`, name: `Name ${i}`, stories: Array.from({ length: i % 30 }, (_, k) => ({ id: `${k}`, src: three[0].stories[0].src, alt: '' })) }))} />
export const None = () => <div>Nobody<GlassStoryViewer people={[]} defaultOpen {...told} /></div>
export const Long = () => <GlassStoryViewer defaultOpen={false} duration={30} people={[{ id: 'x', name: 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz', stories: [story('l', { caption: 'Donaudampfschifffahrtsgesellschaftskapitänswitwe '.repeat(30), when: '20 minutes' })] }, { id: 'y', name: 'ნინო ბერიძე', stories: [story('m')] }, { id: 'z', name: 'ليلى', stories: [story('k', { caption: 'مساء الخير' })] }]} />
export const Wide = () => <GlassStoryViewer duration={30} people={[{ id: 'a', name: 'Ana', stories: [{ src: pic(1, true), alt: 'Wide' }] }]} defaultOpen />
export const Brief = () => <GlassStoryViewer people={brief} {...told} />
export const Open = () => <GlassStoryViewer people={three} duration={30} defaultOpen defaultPerson="b" {...told} />
/** Two were seen on another day. */
export const Seen = () => <GlassStoryViewer duration={30} people={[{ ...three[0], stories: three[0].stories.map((s, i) => ({ ...s, seen: i < 2 })) }, { ...three[1], stories: three[1].stories.map((s) => ({ ...s, seen: true })) }]} {...told} />
/** The page keeps what was seen, and says so at once. */
export const Keeps = () => { const [ids, set] = useState<string[]>([]); return <GlassStoryViewer duration={30} people={three.map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: ids.includes(s.id!) })) }))} onSeen={(s, p) => { told.onSeen(s, p); set((all) => [...all, s.id!]) }} onOpenChange={told.onOpenChange} /> }
export const Refusing = () => <GlassStoryViewer people={three} duration={30} person="a" onPersonChange={told.onPersonChange} open onOpenChange={told.onOpenChange} />
export const Stays = () => <GlassStoryViewer people={[some('a', 1, { duration: 0.3 })]} defaultOpen onOpenChange={(open, d) => { told.onOpenChange(open, d); if (!open) d.cancel() }} />
export const Late = () => { const [at, set] = useState('a'); return <GlassStoryViewer people={three} duration={30} person={at} defaultOpen onPersonChange={(id) => { say(`person ${id}`); setTimeout(set, 80, id) }} /> }
/** window.people(ids) */
export const Yours = () => { const [ids, set] = useState(['a', 'b', 'c']); w().people = set; return <GlassStoryViewer people={ids.map((id) => three.find((p) => p.id === id)!)} duration={30} defaultOpen defaultPerson="b" {...told} /> }
export const Broken = () => <GlassStoryViewer people={[{ id: 'a', name: 'Ana', stories: [{ src: 'data:image/png;base64,AAAA', alt: 'Nothing', duration: 0.6 }, story('fine')] }]} defaultOpen {...told} />
export const Reply = () => <GlassStoryViewer people={three} duration={0.6} defaultOpen {...told} actions={(p, s) => <form className="w-full" onSubmit={(e) => { e.preventDefault(); say(`sent ${s.id}`) }}><GlassInput size="lg" aria-label={`Answer ${p.name}`} className="w-full" /></form>} />
export const Menu = () => { const [on, set] = useState(false); w().menu = set; return <GlassStoryViewer people={three} duration={0.6} defaultOpen {...told} actions={<button aria-expanded={on} onClick={() => set(!on)}>More</button>} /> }
export const Own = () => <GlassStoryViewer people={three} id="own" data-x="1" className="w-60" defaultOpen labels={{ close: 'Schließen', next: 'Weiter', count: (a, b) => `${a} von ${b}` }} duration={30} />
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassStoryViewer people={three} duration={30} /></GlassDialogContent></GlassDialog>
export const Again = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, []); return <div data-draws={n}><GlassStoryViewer people={three.map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s })) }))} duration={0.8} defaultOpen {...told} /></div> }
export const Leaves = () => { const [there, set] = useState(true); w().leave = () => set(false); return there ? <GlassStoryViewer people={three} duration={0.5} defaultOpen {...told} /> : null }
export const Alone = () => { const [open, set] = useState(false); return <><button id="mine" onClick={() => set(true)}>Mine</button><GlassStoryViewer row={false} people={three} person="c" duration={30} open={open} onOpenChange={(o) => set(o)} /></> }
/** window.film: the address of a film without sound, that the test makes. */
export const Film = () => { const [src, set] = useState(''); w().film = set; return src ? <GlassStoryViewer defaultOpen people={[{ id: 'a', name: 'Ana', stories: [{ id: 'v', src: pic(1), video: src, alt: 'A film' }, story('after')] }]} duration={30} {...told} /> : <p>Film</p> }
export const Words = () => <GlassStoryViewer people={three} duration={30} defaultOpen {...told} actions={(p) => <><GlassInput size="lg" aria-label={`Answer ${p.name}`} className="w-full" /><button id="heart">Heart</button></>} />
/** window.gone(id): that story's day is over. */
export const Over = () => { const [off, set] = useState(''); w().gone = set; return <GlassStoryViewer people={three.map((p) => ({ ...p, stories: p.stories.filter((s) => s.id !== off) }))} duration={3} defaultOpen {...told} /> }
export const NoTime = () => <GlassStoryViewer people={three} duration={NaN} defaultOpen {...told} />
export const Zero = () => <GlassStoryViewer people={three} duration={0} defaultOpen {...told} />
export const Ever = () => <GlassStoryViewer people={three} duration={Infinity} defaultOpen {...told} />
export const Select = () => <GlassStoryViewer people={three} duration={30} defaultOpen {...told} actions={<GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuContent></GlassMenu>} />
