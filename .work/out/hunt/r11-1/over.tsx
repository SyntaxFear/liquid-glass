import { lazy, Suspense, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
const demos: any = import.meta.glob('../../src/docs/demos/*.tsx')
const at = () => new URLSearchParams(location.search).get('at') ?? ''
const cache: any = {}
const D = ({ id }: { id: string }) => { const C = (cache[id] ??= lazy(demos[`../../src/docs/demos/${id}.tsx`])); return <Suspense fallback="…"><div data-demo={id}><C /></div></Suspense> }
export function In() { const [o, d] = at().split(':'); const [open, set] = useState(true)
  if (o === 'sheet' || o === 'sheetfree' || o === 'bottom') return <div className="p-5"><p>Page</p><GlassSheet open={open} onOpenChange={set} side={o === 'bottom' ? 'bottom' : 'right'} modal={o !== 'sheetfree'}><GlassSheetContent><GlassSheetTitle>Pane</GlassSheetTitle><D id={d} /></GlassSheetContent></GlassSheet></div>
  return <div className="p-5"><p>Page</p><GlassDialog open={open} onOpenChange={set} modal={o !== 'free'}><GlassDialogContent><GlassDialogTitle>Pane</GlassDialogTitle><D id={d} /></GlassDialogContent></GlassDialog></div> }
const opts = [{ value: 'ana', label: 'Ana' }, { value: 'bo', label: 'Bo' }]
/** A sheet or a dialog opened from something that stays or goes. */
export function From() { const [how, kept] = at().split(':'); const [open, set] = useState(false); const [dlg, setDlg] = useState(false); const keep = kept ? { keepMounted: true } : {}
  const pane = how.includes('Sheet') ? <GlassSheet open={open} onOpenChange={set} side="right"><GlassSheetContent {...keep}><GlassSheetTitle>Pane</GlassSheetTitle><GlassSelect label="Coach" placeholder="Choose" options={opts} /></GlassSheetContent></GlassSheet> : <GlassDialog open={open} onOpenChange={set}><GlassDialogContent {...keep}><GlassDialogTitle>Pane</GlassDialogTitle><GlassSelect label="Coach" placeholder="Choose" options={opts} /></GlassDialogContent></GlassDialog>
  return <div className="p-5"><p>Page</p>{how.startsWith('pop') ? <GlassPopover><GlassPopoverTrigger>Start</GlassPopoverTrigger><GlassPopoverContent aria-label="x"><button onClick={() => set(true)}>Go</button>{kept === 'in' && pane}</GlassPopoverContent></GlassPopover> : how.startsWith('menu') ? <GlassMenu><GlassMenuTrigger>Start</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set(true)}>Go</GlassMenuItem></GlassMenuContent></GlassMenu> : how.startsWith('nest') ? <><button onClick={() => setDlg(true)}>Start</button><GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>First</GlassDialogTitle><button onClick={() => set(true)}>Go</button></GlassDialogContent></GlassDialog></> : null}{kept !== 'in' && pane}</div> }
/** A non-modal side pane beside a page that has a list of its own. */
export function Beside() { const sheet = at() === 'sheet'; const [open, set] = useState(true); return <div className="flex w-60 flex-col gap-4 p-5"><p>Page</p><GlassSelect label="Page's" placeholder="Choose" options={opts} />{sheet ? <GlassSheet open={open} onOpenChange={set} side="right" modal={false}><GlassSheetContent><GlassSheetTitle>Pane</GlassSheetTitle></GlassSheetContent></GlassSheet> : <GlassDialog open={open} onOpenChange={set} modal={false}><GlassDialogContent><GlassDialogTitle>Pane</GlassDialogTitle></GlassDialogContent></GlassDialog>}</div> }
/** All demos, for what is a popover and open at rest. */
export function All() { return <div>{at().split(',').map((d) => <D key={d} id={d} />)}</div> }
