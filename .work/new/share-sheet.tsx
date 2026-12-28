import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const Dot = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="8" />
  </svg>
)
const Two = ({ more = false }) => (
  <>
    <GlassShareSheetRow label="People">
      <GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={() => say('ana')} />
      <GlassShareSheetTarget label="Kwame Mensah" shape="circle" onSelect={() => say('kwame')} />
      <GlassShareSheetTarget label="Off" icon={<Dot />} disabled onSelect={() => say('off')} />
      <GlassShareSheetTarget label="Notes" icon={<Dot />} onSelect={() => say('notes')} />
      {more && <GlassShareSheetMore />}
    </GlassShareSheetRow>
    <GlassShareSheetActions>
      <GlassShareSheetCopy onCopied={(t) => say('copied', t)} />
      <GlassShareSheetAction label="Print" icon={<Dot />} onSelect={() => say('print')} />
      <GlassShareSheetAction label="Off row" icon={<Dot />} disabled onSelect={() => say('offrow')} />
    </GlassShareSheetActions>
  </>
)
const told = (open: boolean, d: { reason: string }) => say(open ? 'open' : 'close', d.reason)

export const Basic = () => (
  <GlassShareSheet onOpenChange={told}>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Harbour walk" url="/walks/harbour">
      <Two />
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Many = () => (
  <GlassShareSheet>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Harbour walk" url="https://www.tide.app/walks/harbour/">
      <GlassShareSheetRow label="People">
        {Array.from({ length: 200 }, (_, i) => (
          <GlassShareSheetTarget key={i} label={`Person ${i}`} shape="circle" {...(i ? {} : { id: 'first', 'data-mine': 'yes', ref: (el: HTMLElement | null) => void (el && (w().first = el)) })} />
        ))}
      </GlassShareSheetRow>
      <GlassShareSheetActions>
        {Array.from({ length: 30 }, (_, i) => (
          <GlassShareSheetAction key={i} label={`Do ${i}`} />
        ))}
      </GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Empty = () => (
  <GlassShareSheet>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Nothing to do with it">
      <GlassShareSheetRow label="People">{[]}</GlassShareSheetRow>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Long = () => (
  <GlassShareSheet>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent
      title={'Everything there is to know about the harbour, its boats and its people. '.repeat(4)}
      url={`https://example.test/${'averylongaddress'.repeat(20)}`}
      preview={<Dot />}
    >
      <GlassShareSheetRow label="People">
        <GlassShareSheetTarget label="Donaudampfschifffahrtsgesellschaftskapitän Maximilian" shape="circle" />
        <GlassShareSheetTarget label="🦊" />
        <GlassShareSheetTarget label="محمد عبد الرحمن الهاشمي" shape="circle" />
        <GlassShareSheetTarget label="No picture" icon={<Dot />} />
      </GlassShareSheetRow>
      <GlassShareSheetActions>
        <GlassShareSheetAction label={'A very long thing to do with it '.repeat(5)} description={'And more about that. '.repeat(8)} />
      </GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Open = () => (
  <GlassShareSheet defaultOpen>
    <GlassShareSheetContent title="Harbour walk">
      <Two more />
    </GlassShareSheetContent>
  </GlassShareSheet>
)
const later = (name: string) => () => new Promise<void>((done, fail) => (say(name), (w().done = done), (w().fail = () => fail(new Error('no')))))
export const Sends = () => (
  <GlassShareSheet onOpenChange={told}>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Menu" url="https://tide.app/menu">
      <GlassShareSheetRow label="People">
        <GlassShareSheetTarget label="Ana" shape="circle" onSelect={later('ana')} />
        <GlassShareSheetTarget label="Omar" shape="circle" onSelect={later('omar')} />
        <GlassShareSheetTarget label="Stays" icon={<Dot />} onSelect={(e) => (e.preventDefault(), say('stays'))} />
      </GlassShareSheetRow>
      <GlassShareSheetActions>
        <GlassShareSheetCopy />
        <GlassShareSheetAction label="Export" onSelect={later('export')} />
      </GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Links = () => (
  <GlassShareSheet>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Menu">
      <GlassShareSheetRow label="Apps">
        <GlassShareSheetTarget label="Site" icon={<Dot />} color="#168529" href="https://elsewhere.test/share" onSelect={() => say('site')} />
        <GlassShareSheetTarget label="Mail" icon={<Dot />} href="mailto:a@b.test" onSelect={(e) => (e.preventDefault(), say('mail'))} />
        <GlassShareSheetTarget label="Off link" href="https://elsewhere.test/off" disabled onSelect={() => say('offlink')} />
      </GlassShareSheetRow>
      <GlassShareSheetActions>
        <GlassShareSheetAction label="Page" href="#page" />
      </GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const Refusing = () => {
  const [open, setOpen] = useState(false)
  return (
    <GlassShareSheet open={open} onOpenChange={(next, d) => (told(next, d), next || w().yes ? setOpen(next) : d.cancel())}>
      <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
      <GlassShareSheetContent title="Menu">
        <Two />
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
export const RefusingLater = () => {
  const [open, setOpen] = useState(false)
  return (
    <GlassShareSheet open={open} onOpenChange={(next, d) => (next || w().yes ? setOpen(next) : d.cancel())}>
      <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
      <GlassShareSheetContent title="Menu">
        <GlassShareSheetRow label="People">
          <GlassShareSheetTarget label="Ana" shape="circle" onSelect={later('ana')} />
        </GlassShareSheetRow>
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
export const Late = () => {
  const [open, setOpen] = useState(false)
  return (
    <GlassShareSheet open={open} onOpenChange={(next) => void setTimeout(() => setOpen(next), 80)}>
      <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
      <GlassShareSheetContent title="Menu">
        <Two />
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
export const InForm = () => (
  <form onSubmit={(e) => (e.preventDefault(), say('submit'))}>
    <input aria-label="q" name="q" />
    <Basic />
  </form>
)
const file = typeof File === 'undefined' ? undefined : new File(['a'], 'a.txt', { type: 'text/plain' })
const files = file && [file]
export const Native = () => (
  <GlassShareSheet onOpenChange={told}>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Menu" text="Three courses" url="/menu">
      <Two more />
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const NativeFiles = () => (
  <GlassShareSheet>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Menu" files={files}>
      <Two more />
    </GlassShareSheetContent>
  </GlassShareSheet>
)
export const InDialog = () => (
  <GlassDialog>
    <GlassDialogTrigger>Dialog</GlassDialogTrigger>
    <GlassDialogContent>
      <GlassDialogTitle>Outer</GlassDialogTitle>
      <Basic />
    </GlassDialogContent>
  </GlassDialog>
)
export const Again = () => {
  const [n, set] = useState(0)
  w().again = () => set((x) => x + 1)
  return (
    <GlassShareSheet>
      <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
      <GlassShareSheetContent title={`Menu ${n}`} image="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
        <GlassShareSheetRow label="People">
          {(n % 2 ? ['Ana', 'Mei'] : ['Mei', 'Ana', 'Omar']).map((name) => (
            <GlassShareSheetTarget key={name} label={name} icon={<Dot />} onSelect={later(name)} />
          ))}
        </GlassShareSheetRow>
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
