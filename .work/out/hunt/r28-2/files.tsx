import { useState } from 'react'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFooter, GlassFooterEnd, GlassFooterLink } from '@/components/liquid-glass/glass-footer'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = window as any
const text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const map = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 600 400"><path fill="#ece4d6" d="M0 0h600v400H0z"/><path fill="#4ba3c7" d="M0 180h600v60H0z"/><text x="280" y="110" font-size="9">Pier 3</text></svg>')}`
const ALL: GlassQuickLookFile[] = [
  { name: 'Harbour map.svg', size: 248000, src: map, thumbnail: map },
  { name: 'Map, close.plan', size: 88000, content: <div className="grid size-full place-items-center p-4"><GlassMagnifier className="aspect-[3/2] w-full max-w-md"><img src={map} alt="The harbour" /></GlassMagnifier></div> },
  { name: 'Marks.stat', size: 1200, content: <div className="p-5"><GlassScatterPlot aria-label="Marks" data={[1, 2, 3, 4, 5].map((n) => ({ n, m: (n * 7) % 5, name: `No ${n}` }))} x="n" y="m" label="name" height={220} /></div> },
  { name: 'Hours.heat', size: 900, content: <div className="p-5"><GlassHeatmap aria-label="Hours" rows={['Mon', 'Tue']} columns={['9', '10', '11']} data={[[1, 2, 3], [4, 5, 6]]} /></div> },
  { name: 'Card.flip', size: 100, content: <div className="grid size-full place-items-center p-5"><GlassFlipCard aria-label="Word" className="h-44 w-64 p-5" front={<p>Saudade</p>} back={<p>A longing</p>} /></div> },
  { name: 'Letter to the harbour office about the third pier.md', size: 640, src: text('# To the office\n\nWe would like to keep the boat.\n\n' + 'And more of it. '.repeat(400)) },
  { name: 'Costs.csv', size: 124, src: text('What,Lari\nTrain,72\n') },
]
const List = ({ files, setFiles, find }: { files: GlassQuickLookFile[]; setFiles: (f: GlassQuickLookFile[]) => void; find?: string }) => {
  const shown = files.filter((f) => f.name.toLowerCase().includes((find ?? '').toLowerCase()))
  const [ask, setAsk] = useState<GlassQuickLookFile | null>(null), [rename, setRename] = useState<string | null>(null)
  return (<>
    <GlassQuickLook files={shown} actions={(file) => <>
      <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="lg" variant="bare">Rename</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassInput aria-label="Name" className="w-full" value={rename ?? file.name} onValueChange={setRename} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const n = rename ?? file.name; setFiles(files.map((f) => f === file ? { ...f, name: n } : f)); setRename(null) }}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => setAsk(file as any)}><Glyph name="trash" /></GlassSoftButton></>}>
      {shown.length ? <GlassItemGroup aria-label="Files" className="w-full">{shown.map((f, i) => <GlassItem key={f.name} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup> : <p>Nothing of that name</p>}
      <GlassDialog alert open={!!ask} onOpenChange={(o) => { if (!o) setAsk(null) }}><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassDialogDescription>{ask?.name}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const f = ask!; setFiles(files.filter((x) => x !== f)); toast(`${f.name} deleted`, { action: { label: 'Undo', onAction: () => setFiles(files) } }) }}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </GlassQuickLook></>)
}
export const Files = () => {
  const [files, setFiles] = useState(ALL), [find, setFind] = useState(''), [tab, setTab] = useState<'all' | 'mine'>('all')
  w.files = files.map((f) => f.name)
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 pb-10">
        <GlassPageHeader title="Harbour" description={`${files.length} files`} actions={<GlassSheet side="right"><GlassSheetTrigger asChild><GlassSoftButton size="lg">Sent with it</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sent with it</GlassSheetTitle><GlassSheetBody><List files={files} setFiles={setFiles} /></GlassSheetBody></GlassSheetContent></GlassSheet>} />
        <div className="flex flex-wrap gap-3"><GlassInput aria-label="Find" placeholder="Find" value={find} onValueChange={setFind} className="w-60" /><GlassTabs aria-label="Whose" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} /></div>
        <List files={tab === 'all' ? files : files.slice(0, 2)} setFiles={setFiles} find={find} />
      </main>
      <GlassFooter className="mt-auto"><GlassFooterEnd>© 2026 Harbour <GlassFooterLink href="#t">Terms</GlassFooterLink></GlassFooterEnd></GlassFooter>
      <GlassToaster side="bottom" />
    </div>
  )
}
