import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle, GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger, createDrawerController } from '@/components/liquid-glass/glass-share-sheet'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
const w = window as any; w.said = []
const say = (s: string) => void w.said.push(s)
const people = ['Ana Beridze', 'Kwame Mensah', 'Li Wei', 'Marta Ruiz', 'Sam Oduya', 'Yuki Mori', 'Lena Fischer']
export const Share = () => {
  const [mail, setMail] = useState(false)
  return (
    <div className="p-10">
      <GlassShareSheet>
        <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
        <GlassShareSheetContent title="Harbour walk" url="/walks/harbour">
          <GlassShareSheetRow label="People">
            {people.map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => say(n)} />)}
          </GlassShareSheetRow>
          <GlassShareSheetRow label="Apps">
            <GlassShareSheetTarget label="Mail" icon={<i>m</i>} color="#1e6ef4" href="mailto:a@b.c" />
            <GlassShareSheetTarget label="Web" icon={<i>w</i>} color="#1e6ef4" href="https://example.invalid/x" />
            <GlassShareSheetTarget label="Fast" onSelect={() => { say('fast'); return Promise.resolve() }} />
            <GlassShareSheetMore />
          </GlassShareSheetRow>
          <GlassShareSheetActions>
            <GlassShareSheetCopy />
            <GlassShareSheetAction label="Invite" onSelect={() => setMail(true)} />
          </GlassShareSheetActions>
        </GlassShareSheetContent>
      </GlassShareSheet>
      <GlassDialog open={mail} onOpenChange={setMail}>
        <GlassDialogContent>
          <GlassDialogTitle>Invite</GlassDialogTitle>
          <GlassInput aria-label="Mail address" />
          <div><GlassDialogClose>Done</GlassDialogClose></div>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
/** From a menu's row, by the controller, one sheet for a list. */
const c = createDrawerController()
export const FromMenu = () => {
  const [what, setWhat] = useState('One')
  return (
    <div className="p-10">
      {['One', 'Two'].map((n) => (
        <GlassMenu key={n}><GlassMenuTrigger>{`More ${n}`}</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { setWhat(n); c.open() }}>Share</GlassMenuItem></GlassMenuContent></GlassMenu>
      ))}
      <GlassShareSheet controller={c}>
        <GlassShareSheetContent title={what} url={`/${what}`}>
          <GlassShareSheetActions><GlassShareSheetCopy onCopied={say} /><GlassShareSheetAction label="Print" onSelect={() => say('print ' + what)} /></GlassShareSheetActions>
        </GlassShareSheetContent>
      </GlassShareSheet>
    </div>
  )
}
const t = (s: string) => `data:text/plain,${s}`
export const Look = () => {
  const [files, set] = useState(['a', 'b', 'c', 'd'].map((n) => ({ name: `${n}.txt`, src: t('words of ' + n), size: 12 })))
  return (
    <div className="p-10">
      <GlassQuickLook files={files} onIndexChange={(i) => say('i' + i)} actions={(f, i) => (
        <>
          <GlassSoftButton size="lg" variant="bare" onClick={() => { say('del ' + f.name); set((all) => all.filter((_, j) => j !== i)) }}>Delete</GlassSoftButton>
          <GlassMenu><GlassMenuTrigger size="sm">More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('ren')}>Rename</GlassMenuItem><GlassMenuItem>Other</GlassMenuItem></GlassMenuContent></GlassMenu>
        </>
      )}>
        <GlassItemGroup>
          {files.map((f, i) => <GlassItem key={f.name} asChild title={f.name}><GlassQuickLookItem index={i} /></GlassItem>)}
        </GlassItemGroup>
      </GlassQuickLook>
    </div>
  )
}
export const LookHeld = () => {
  const [i, set] = useState(0)
  const files = ['a', 'b', 'c', 'd', 'e'].map((n) => ({ name: `${n}.txt`, src: t('words of ' + n), size: 12 }))
  return <GlassQuickLook files={files} index={i} onIndexChange={(n) => { say('i' + n); setTimeout(() => set(n), 120) }}>{files.map((f, j) => <GlassQuickLookItem key={f.name} index={j} />)}</GlassQuickLook>
}
export const Lock = () => {
  const [locked, set] = useState(false)
  const [n, setN] = useState('')
  w.lock = () => set(true)
  return (
    <div className="p-10">
      <GlassInput aria-label="Name" value={n} onValueChange={(v: any) => setN(v ?? '')} />
      <GlassButton onClick={() => set(true)}>Lock</GlassButton>
      <GlassDialog><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassDialogDescription>Words</GlassDialogDescription><GlassInput aria-label="Inner" /><div><GlassDialogClose>Done</GlassDialogClose></div></GlassDialogContent></GlassDialog>
      <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Rename</GlassMenuItem></GlassMenuContent></GlassMenu>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { say('l' + l); set(l) }}>
        <GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup>
      </GlassLockScreen>
    </div>
  )
}
export const Spots = () => (
  <div className="p-6">
    <GlassHotspots aria-label="Parts" className="max-w-xl">
      <div className="aspect-video w-full bg-sky-700" />
      <GlassHotspot x={20} y={30} label="Sail" onOpenChange={(o) => say('sail' + o)}><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton.</GlassPopoverDescription><GlassPopoverClose>Close it</GlassPopoverClose></GlassHotspot>
      <GlassHotspot x={70} y={30} label="Mast"><GlassPopoverTitle>Mast</GlassPopoverTitle><form onSubmit={(e) => { e.preventDefault(); say('sent') }}><GlassInput aria-label="Note" /><GlassButton type="submit" size="sm">Send</GlassButton></form></GlassHotspot>
      <GlassHotspot x={50} y={80} label="Next room" onClick={() => say('next')} />
    </GlassHotspots>
  </div>
)
