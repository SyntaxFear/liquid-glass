import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...v: any[]) => void w.log.push(v)
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="#fff"/></svg>`)}`
const people = [{ id: 'n', name: 'Nino', stories: [{ id: '1', src: pic('#c85'), alt: 'one' }, { id: '2', src: pic('#58c'), alt: 'two' }] }, { id: 'm', name: 'Mateo', stories: [{ id: '3', src: pic('#5a6'), alt: 'three' }] }]
const tile = ({ x, y }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="${(x + y) % 2 ? '#dfe9dc' : '#cfe0ea'}" d="M0 0h256v256H0z"/></svg>`)}`
const Book = ({ word = 'Book' }) => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>{word}</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{word} a table</GlassDialogTitle><GlassInput aria-label="Your name" className="w-full" /><GlassSelect aria-label="When" options={[{ value: 'a', label: 'Noon' }, { value: 'b', label: 'Night' }]} /><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
const Report = ({ children }: any) => { const [o, set] = useState(false); return <><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set(true)}>Report</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Report a story</GlassDialogTitle><GlassSelect aria-label="Why" options={[{ value: 'a', label: 'Spam' }, { value: 'b', label: 'Rude' }]} /><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>{children}</> }
const S = (o: any) => <main className="p-4"><GlassStoryViewer people={people as any} duration={2} onSeen={(s: any) => say('seen', s.id)} onOpenChange={(v: boolean, d: any) => say('open', v, d?.reason)} {...o} /></main>
export const StoryDialog = () => <S actions={<Book word="Reply" />} />
export const StoryReport = () => <S actions={<Report />} />
export const StoryPop = () => <S actions={<GlassPopover><GlassPopoverTrigger>Reply</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Say it</GlassPopoverTitle><GlassSoftButton>Heart</GlassSoftButton></GlassPopoverContent></GlassPopover>} />
const places = (detail: any) => [{ id: 'a', lat: 41.7, lng: 44.8, label: 'Dry Bridge', detail }, { id: 'b', lat: 41.72, lng: 44.75, label: 'Vake', detail: 'Open' }]
const M = ({ detail }: any) => <main className="p-4"><GlassMap aria-label="Shops" className="h-96" tiles={tile} places={places(detail)} onSelectedChange={(v) => say('sel', v)} /><GlassButton>after</GlassButton></main>
export const MapDialog = () => <M detail={<Book />} />
export const MapSelect = () => <M detail={<GlassSelect aria-label="Seats" options={[{ value: '1', label: 'One' }, { value: '2', label: 'Two' }]} />} />
export const MapMenu = () => <M detail={<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('way')}>Show the way</GlassMenuItem></GlassMenuContent></GlassMenu>} />
export const MapPop = () => <M detail={<GlassPopover><GlassPopoverTrigger>Hours</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Hours</GlassPopoverTitle><GlassSoftButton>Fine</GlassSoftButton></GlassPopoverContent></GlassPopover>} />
const doc = (pages: number): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number: number) => ({ getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }), render: ({ canvas }: any) => { const g = canvas.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); return { promise: Promise.resolve(), cancel: () => {} } }, getTextContent: async () => ({ items: [{ str: `Sheet ${number} harbour`, transform: [20, 0, 0, 20, 40, 535], width: 160, fontName: 'a', hasEOL: true, dir: 'ltr' }], styles: { a: { ascent: 0.9 } } }), getAnnotations: async () => [] }),
  getPageIndex: async (ref: any) => ref.num - 1,
}) as any
const load = async () => doc(5)
export const Pdf = () => <main className="p-4"><GlassPdfViewer src="a" load={load} aria-label="Guide" onPageChange={(n) => say('page', n)} onZoomChange={(z) => say('zoom', z)} actions={<Share />} /><GlassButton>after</GlassButton></main>
const Share = () => { const [o, set] = useState(false); return <><GlassToolbarButton label="Share" icon={<b>S</b>} onSelect={() => set(true)} /><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Share it</GlassDialogTitle><GlassInput aria-label="Mail" className="w-full" /><GlassDialogClose>Not now</GlassDialogClose></GlassDialogContent></GlassDialog></> }

const Ask = () => { const [o, set] = useState(false); return <><GlassSoftButton onClick={() => set(true)}>Reply</GlassSoftButton><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Report a story</GlassDialogTitle><GlassInput aria-label="What is wrong" className="w-full" /><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></> }
export const StoryOwn = () => <S actions={<Ask />} />
/** The dialog stands beside the viewer, as a page's own does. */
export const StoryBeside = () => { const [of, set] = useState<string | null>(null); return <><S actions={(p: any, s: any) => <GlassSoftButton onClick={() => { set(s.id); say('report', s.id) }}>Reply</GlassSoftButton>} /><GlassDialog open={!!of} onOpenChange={(o) => !o && set(null)}><GlassDialogContent><GlassDialogTitle>Report a story</GlassDialogTitle><GlassInput aria-label="What is wrong" className="w-full" /></GlassDialogContent></GlassDialog></> }
