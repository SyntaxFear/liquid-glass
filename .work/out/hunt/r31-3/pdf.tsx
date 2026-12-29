import { useEffect, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogClose, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...a: unknown[]) => void w.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const count = (_: string) => {}
const q = () => new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
const pic = (c: string, t = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 160" width="720" height="1280"><path fill="${c}" d="M0 0h90v160H0z"/><text x="30" y="80" font-size="20">${t}</text></svg>`)}`
const homes: GlassStoryPerson[] = [
  { id: 'mill', name: 'The mill', stories: [1, 2, 3].map((n) => ({ id: `mill${n}`, src: pic('#8bc', `M${n}`), alt: `Mill, room ${n}`, caption: `Room ${n}` })) },
  { id: 'barn', name: 'The barn', stories: [1, 2].map((n) => ({ id: `barn${n}`, src: pic('#cb8', `B${n}`), alt: `Barn, room ${n}` })) },
]
/** Houses to let: each card opens its own rooms, with a button that asks about it. */
export const Homes = () => {
  const [who, setWho] = useState<string>()
  const [open, setOpen] = useState(false)
  return <main className="p-6"><GlassToaster />{homes.map((h) => <GlassButton key={h.id} onClick={() => { setWho(h.id); setOpen(true) }}>{`See ${h.name}`}</GlassButton>)}
    <GlassStoryViewer row={false} people={homes} person={who} onPersonChange={(id) => { say('person', id); setWho(id) }} open={open} onOpenChange={setOpen} onSeen={(s) => say('seen', s.id!)} duration={1.2}
      actions={(p, s) => <GlassButton onClick={() => { toast(`Asked about ${p.name}, ${s.id}`) }}>Ask</GlassButton>} /></main>
}
/** My own stories: one can be deleted, by a menu's question or at once. */
export const Mine = () => {
  const [people, setPeople] = useState<GlassStoryPerson[]>([{ id: 'me', name: 'You', stories: homes[0].stories }, homes[1]])
  w.setPeople = setPeople
  return <main className="p-6"><GlassStoryViewer people={people} onOpenChange={(o, d) => say('open', o, d.reason)} onSeen={(s) => say('seen', s.id!)} duration={q().has('slow') ? 60 : 1.2}
    actions={(p, s) => p.id === 'me' && <GlassButton onClick={() => { say('delete', s.id!); setPeople((all) => all.map((one) => one.id === 'me' ? { ...one, stories: one.stories.filter((x) => x.id !== s.id) } : one)) }}>Delete</GlassButton>} /></main>
}
/** A document that is made here: as many sheets as one likes, of any size, and it says what is asked of it. */
const paper = (pages: number, { size = () => [420, 595], text = (n: number) => [`Sheet ${n}`, 'The harbour and the café'], wait = 0 }: { size?: (n: number) => number[]; text?: (n: number) => string[]; wait?: number } = {}): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => {
    const [w, h] = size(number)
    return {
      getViewport: ({ scale }) => ({ width: w * scale, height: h * scale, transform: [scale, 0, 0, -scale, 0, h * scale] }),
      render: ({ canvas, viewport }: { canvas: HTMLCanvasElement; viewport: { width: number } }) => {
        let stop = (_: Error) => {}
        const promise = new Promise((done, fail) => {
          stop = fail
          setTimeout(() => {
            const g = canvas.getContext('2d')!
            g.fillStyle = '#fff'
            g.fillRect(0, 0, canvas.width, canvas.height)
            g.scale(viewport.width / w, viewport.width / w)
            g.fillStyle = '#1c1d20'
            g.font = '20px sans-serif'
            text(number).forEach((line, i) => g.fillText(line, 40, 60 + i * 30))
            count('drawn')
            done(null)
          }, wait)
        })
        return { promise, cancel: () => (count('cancelled'), stop(Object.assign(new Error('cancelled'), { name: 'RenderingCancelledException' }))) }
      },
      getTextContent: async () => (count('read'), { items: text(number).map((str, i) => ({ str, transform: [20, 0, 0, 20, 40, h - 60 - i * 30], width: str.length * 11, fontName: 'a', hasEOL: true, dir: /[֐-ࣿ]/.test(str) ? 'rtl' : 'ltr' })), styles: { a: { ascent: 0.9 } } }),
      getAnnotations: async () => [
        { subtype: 'Link', rect: [40, h - 66, 140, h - 40], dest: [{ num: pages }, { name: 'XYZ' }, 0, 300, null] },
        { subtype: 'Link', rect: [40, h - 96, 140, h - 70], url: 'https://example.com/' },
        { subtype: 'Link', rect: [40, 0, 140, 20], url: 'javascript:alert(1)' },
      ],
    }
  },
  getPageIndex: async (ref) => ref.num - 1,
  loadingTask: { destroy: () => void count('destroyed') },
})

const docs: Record<string, GlassPdfDocument> = { lease: paper(4), slides: paper(3, { size: () => [595, 200] }), bill: paper(1), long: paper(40) }
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 120)); return docs[src as string] }
/** A lease to be read to its end before it can be accepted. */
export const Lease = () => {
  const src = q().get('src') ?? 'lease'
  const [read, setRead] = useState(false)
  return <main className="p-4"><GlassDialog><GlassDialogTrigger>Read the lease</GlassDialogTrigger><GlassDialogContent className="w-150"><GlassDialogTitle>The lease</GlassDialogTitle>
    <GlassPdfViewer src={src} load={load} aria-label="Lease" className="h-96" onLoad={(d) => { say('pages', d.numPages); if (d.numPages === 1) setRead(true) }} onPageChange={(p) => { say('p', p); if (p === docs[src].numPages) setRead(true) }} />
    <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" disabled={!read}>Accept</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></main>
}
/** Papers of an office: chosen from a list, the place in each kept. */
export const Papers = () => {
  const [src, setSrc] = useState('long')
  const [places, setPlaces] = useState<Record<string, number>>({ long: 12 })
  w.places = places
  return <main className="flex flex-wrap gap-4 p-4"><div className="flex gap-2">{Object.keys(docs).map((d) => <GlassChip key={d} pressed={d === src} onPressedChange={() => setSrc(d)}>{d}</GlassChip>)}</div>
    <GlassPdfViewer src={src} load={load} aria-label={src} page={places[src] ?? 1} onPageChange={(p) => { say(src, p); setPlaces((all) => ({ ...all, [src]: p })) }} className="h-[32rem] w-full max-w-2xl" actions={<GlassToolbarButton onClick={() => say('save')}>Save</GlassToolbarButton>} /></main>
}
const o = (label: string, children?: GlassCascaderOption[]): GlassCascaderOption => ({ value: label.toLowerCase(), label, children })
const kinds = [o('Clothes', [o('Women', [o('Coats'), o('Dresses')]), o('Men', [o('Coats'), o('Shirts')])]), o('Home', [o('Kitchen', [o('Pans'), o('Knives')]), o('Garden')]), o('Books')]
/** To sell something: the kind, required; then the next thing after it is sent. */
export const Sell = () => {
  const [sent, setSent] = useState('')
  return <main className="mx-auto max-w-sm p-4"><form className="flex flex-col gap-4" onReset={() => say('reset')} onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setSent(JSON.stringify([...f])); e.currentTarget.reset() }}>
    <GlassField name="what"><GlassFieldLabel>What is it</GlassFieldLabel><GlassInput required className="w-full" /></GlassField>
    <GlassField name="kind"><GlassFieldLabel>Kind</GlassFieldLabel><GlassCascader required options={kinds} search="Find a kind" className="w-full" /><GlassInputError match="valueMissing">Choose a kind</GlassInputError></GlassField>
    <GlassButton type="submit">Offer it</GlassButton></form><p data-sent="">{sent}</p></main>
}
/** Things of a list are edited beside it, one after the other. */
export const Edit = () => {
  const [things, setThings] = useState([{ n: 'Coat', kind: ['clothes', 'men', 'coats'] as string[] | null }, { n: 'Pan', kind: ['home', 'kitchen', 'pans'] }, { n: 'Novel', kind: null }])
  const [at, setAt] = useState(0)
  const [filter, setFilter] = useState<string[] | null>(null)
  w.things = things
  return <main className="flex flex-col gap-4 p-4"><GlassCascader aria-label="Show" anyLevel options={kinds} value={filter} onValueChange={setFilter} placeholder="All kinds" size="sm" className="w-56" />
    <ul>{things.map((t, i) => (!filter || filter.every((f, k) => t.kind?.[k] === f)) && <li key={t.n}><GlassSoftButton onClick={() => setAt(i)}>{t.n}</GlassSoftButton></li>)}</ul>
    <GlassCascader aria-label="Kind" options={kinds} value={things[at].kind} onValueChange={(kind, way) => { say('kind', kind, way.map((x) => x.label)); setThings(things.map((t, i) => (i === at ? { ...t, kind } : t))) }} /></main>
}
/** What a search over all papers found: each hit is a paper and a page of it. */
export const Hits = () => {
  const [hit, setHit] = useState({ src: 'lease', page: 2 })
  return <main className="p-4">{[['lease', 2], ['long', 20], ['slides', 3]].map(([src, page]) => <GlassButton key={src} onClick={() => setHit({ src: src as string, page: page as number })}>{`${src}, page ${page}`}</GlassButton>)}
    <GlassPdfViewer src={hit.src} load={load} aria-label="Paper" page={hit.page} onPageChange={(page) => { say(hit.src, page); setHit((h) => ({ ...h, page })) }} className="h-[32rem] w-full max-w-2xl" /></main>
}
