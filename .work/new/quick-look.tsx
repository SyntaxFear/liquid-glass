import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile, type GlassQuickLookProps } from '@/components/liquid-glass/glass-quick-look'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const told = (open: boolean, d: { reason: string }) => say(open ? 'open' : 'close', d.reason)
const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><path fill="${c}" d="M0 0h300v200H0z"/></svg>`)}`
const text = (t: string) => `data:text/plain,${encodeURIComponent(t)}`
const three: GlassQuickLookFile[] = [
  { name: 'Red.svg', size: 1200, src: svg('red') },
  { name: 'Words.txt', size: 40, src: text('one two') },
  { name: 'Code.ts', size: 40, src: text('const a = 1') },
]
const Items = ({ n }: { n: number }) => (
  <div className="flex flex-wrap gap-2">
    {Array.from({ length: n }, (_, i) => (
      <GlassQuickLookItem key={i} index={i} />
    ))}
  </div>
)
const Set = ({ files, ...rest }: GlassQuickLookProps) => (
  <GlassQuickLook files={files} onOpenChange={told} onIndexChange={(i) => say('index', i)} {...rest}>
    <Items n={files.length} />
  </GlassQuickLook>
)

export const Basic = () => <Set files={three} />
export const One = () => <Set files={three.slice(0, 1)} />
export const Empty = () => (
  <GlassQuickLook files={[]}>
    <p>Nothing here</p>
    <Items n={1} />
  </GlassQuickLook>
)
export const Kinds = () => (
  <Set
    files={[
      { name: 'Big.log.txt', src: '/files/big.txt' },
      { name: 'Gone.txt', src: '/files/gone.txt' },
      { name: 'Binary.txt', src: '/files/binary.txt' },
      { name: 'Broken.png', src: '/files/broken.png' },
      { name: 'Evil.pdf', src: 'java\nscript:window.evil=1' },
      { name: 'Evil.zip', src: 'javascript:window.evil=1' },
      { name: 'Page.html', src: text('<script>window.evil=1</script><b>bold</b>') },
      { name: 'Report.docx', size: 0, src: '/files/report.docx' },
      { name: 'Nowhere.jpg' },
      { name: 'Paper.pdf', src: '/files/paper.pdf' },
      { name: 'Film.mp4', src: '/files/film.mp4' },
      { name: 'Wide.ts', src: text(`const a = '${'x'.repeat(400)}'`) },
      { name: 'Own.xyz', content: <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Inside</GlassPopoverTitle><button>In it</button></GlassPopoverContent></GlassPopover> },
      { name: 'Field.xyz', content: <input aria-label="Field" defaultValue="abc" /> },
    ]}
  />
)
const Made = () => {
  const [files] = useState(() => [
    new File(['plain words'], 'notes.txt', { type: 'text/plain' }),
    new File(['<script>parent.evil=1</script>'], 'evil.pdf', { type: 'text/html' }),
    new File([new Uint8Array([0xff, 0xfe, 0x68, 0, 0x69, 0])], 'wide.txt'),
    new File([new Uint8Array([0x63, 0x61, 0x66, 0xe9])], 'old.txt'),
    new File(['x'.repeat(99_999) + 'é' + 'y'.repeat(500)], 'cut.txt'),
    new File(['<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>'], 'mark.svg', { type: 'image/svg+xml' }),
    new File([''], 'nothing.txt'),
  ])
  return <Set files={files} />
}
export const Files = () => {
  const [on, setOn] = useState(false)
  return on ? <Made /> : <button onClick={() => setOn(true)}>Make</button>
}
export const Yours = () => {
  const [index, setIndex] = useState(1)
  return <Set files={three} index={index} onIndexChange={(i) => (say('index', i), i !== 0 && setIndex(i))} />
}
export const Open = () => <Set files={three} defaultOpen defaultIndex={2} />
export const Refusing = () => <Set files={three} open={false} />
export const Late = () => {
  const [open, setOpen] = useState(false)
  return <Set files={three} open={open} onOpenChange={(next) => void setTimeout(setOpen, 80, next)} />
}
export const Changing = () => {
  const [files, setFiles] = useState(three)
  w().files = (how: string) => setFiles((now) => (how === 'before' ? [{ name: 'New.txt', src: text('new') }, ...now] : how === 'address' ? [{ name: 'New.txt', src: text('new') }, ...now.map((one) => ({ ...one, src: `${one.src}#1` }))] : how === 'anew' ? now.map((one) => ({ ...one })) : how === 'none' ? [] : now.filter((one) => one.name !== how)))
  return <Set files={files} />
}
export const InForm = () => (
  <form onSubmit={(e) => (e.preventDefault(), say('submit'))}>
    <Set files={three} />
  </form>
)
export const InDialog = () => (
  <GlassDialog>
    <GlassDialogTrigger>Dialog</GlassDialogTrigger>
    <GlassDialogContent>
      <GlassDialogTitle>Outer</GlassDialogTitle>
      <Set files={three} />
    </GlassDialogContent>
  </GlassDialog>
)
export const Put = () => (
  <GlassQuickLook files={three} onOpenChange={told}>
    <GlassQuickLookItem index={0} asChild>
      <button ref={(el) => void (w().child = el?.textContent)} onClick={() => say('mine')}>Look</button>
    </GlassQuickLookItem>
    <GlassQuickLookItem index={1} ref={(el) => void (w().item = el?.textContent)} onClick={(e) => (say('held'), e.preventDefault())}>
      Held
    </GlassQuickLookItem>
    <GlassQuickLookItem index={2} disabled>
      Off
    </GlassQuickLookItem>
    <GlassQuickLookItem index={9}>Nobody</GlassQuickLookItem>
    <GlassItemGroup className="w-72">
      <GlassItem asChild title="Row">
        <GlassQuickLookItem index={1} />
      </GlassItem>
    </GlassItemGroup>
  </GlassQuickLook>
)
export const Long = () => (
  <Set
    files={[
      { name: `${'A very long name of a file, '.repeat(6)}the end.pdf`, description: 'words and '.repeat(20), src: '/x.pdf' },
      { name: 'Donaudampfschifffahrtsgesellschaftskapitaen.svg', src: svg('green') },
      { name: 'ملاحظات الرحلة إلى باتومي.txt', src: text('مرحبا') },
      { name: '👩‍👩‍👧.zip' },
    ]}
    actions={<button>Mine</button>}
  />
)
export const Words = () => (
  <Set
    files={[
      { name: 'Arabic.txt', src: text('ثم إلى Batumi.\n\nThen home.') },
      { name: 'Sound.mp3', src: '/files/gone.mp3' },
      { name: 'Film.mkv', src: '/files/film.mkv', thumbnail: '/files/broken.png' },
      { name: 'Good.svg', size: 2_480_000, src: svg('red') },
    ]}
    actions={<><button className="size-10">A</button><button className="size-10">B</button></>}
  />
)
export const Many = () => <Set files={Array.from({ length: 200 }, (_, i) => ({ name: `File ${i}.txt`, src: text(`${i}`) }))} />
