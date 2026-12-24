import { useState } from 'react'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import * as Pop from '@/components/liquid-glass/glass-popover'
import * as Dd from '@/components/liquid-glass/glass-dropdown-menu'
import * as Me from '@/components/liquid-glass/glass-menu'
import * as Di from '@/components/liquid-glass/glass-dialog'
import * as Sh from '@/components/liquid-glass/glass-sheet'
import * as Hc from '@/components/liquid-glass/glass-hover-card'
import * as Tt from '@/components/liquid-glass/glass-tooltip'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"><path fill="red" d="M0 0h80v60H0z"/></svg>')
const kinds: Record<string, (p: any) => any> = {
  popover: (p) => <Pop.GlassPopover {...p}><Pop.GlassPopoverTrigger data-t="">T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent><Pop.GlassPopoverTitle>Hi</Pop.GlassPopoverTitle><button data-inside="">x</button></Pop.GlassPopoverContent></Pop.GlassPopover>,
  dropdown: (p) => <Dd.GlassDropdownMenu {...p}><Dd.GlassDropdownMenuTrigger data-t="">T</Dd.GlassDropdownMenuTrigger><Dd.GlassDropdownMenuContent><Dd.GlassDropdownMenuItem>One</Dd.GlassDropdownMenuItem><Dd.GlassDropdownMenuItem>Two</Dd.GlassDropdownMenuItem></Dd.GlassDropdownMenuContent></Dd.GlassDropdownMenu>,
  menu: (p) => <Me.GlassMenu {...p}><Me.GlassMenuTrigger data-t="">T</Me.GlassMenuTrigger><Me.GlassMenuContent><Me.GlassMenuItem>One</Me.GlassMenuItem></Me.GlassMenuContent></Me.GlassMenu>,
  dialog: (p) => <Di.GlassDialog {...p}><Di.GlassDialogTrigger data-t="">T</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>D</Di.GlassDialogTitle></Di.GlassDialogContent></Di.GlassDialog>,
  alert: (p) => <Di.GlassDialog alert {...p}><Di.GlassDialogTrigger data-t="">T</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>D</Di.GlassDialogTitle></Di.GlassDialogContent></Di.GlassDialog>,
  sheet: (p) => <Sh.GlassSheet {...p}><Sh.GlassSheetTrigger data-t="">T</Sh.GlassSheetTrigger><Sh.GlassSheetContent><Sh.GlassSheetTitle>D</Sh.GlassSheetTitle></Sh.GlassSheetContent></Sh.GlassSheet>,
  hover: (p) => <Hc.GlassHoverCard delay={0} {...p}><Hc.GlassHoverCardTrigger href="#a" data-t="">T</Hc.GlassHoverCardTrigger><Hc.GlassHoverCardContent>card</Hc.GlassHoverCardContent></Hc.GlassHoverCard>,
  tooltip: (p) => <Tt.GlassTooltip {...p}><Tt.GlassTooltipTrigger data-t="">T</Tt.GlassTooltipTrigger><Tt.GlassTooltipContent>tip</Tt.GlassTooltipContent></Tt.GlassTooltip>,
  lightbox: (p) => <GlassLightbox {...p}><GlassLightboxImage data-t="" src={pic} alt="r" className="size-20" /></GlassLightbox>,
  command: (p) => <GlassCommandDialog items={[{ value: 'a', label: 'A' }]} {...p}><GlassButton data-t="" onClick={() => p.set?.(true)}>T</GlassButton></GlassCommandDialog>,
  time: (p) => <GlassTimePicker {...p} />,
  date: (p) => <GlassDatePicker {...p} />,
  range: (p) => <GlassDateRangePicker {...p} />,
  color: (p) => <GlassColorPicker {...p} />,
  emoji: (p) => <GlassEmojiPicker onEmojiSelect={() => {}} {...p} />,
  confirm: (p) => <GlassPopconfirm title="Sure?" onConfirm={() => {}} {...p}>T</GlassPopconfirm>,
}
const counts: Record<string, any> = {}
for (const k of Object.keys(kinds)) {
  const K = kinds[k]
  counts['u-' + k] = () => <K onOpenChange={(o: boolean) => say('u', o)} />
  counts['d-' + k] = () => <K defaultOpen onOpenChange={(o: boolean) => say('d', o)} />
  counts['c-' + k] = () => { const [o, s] = useState(false); w.set = s; return <K open={o} set={s} onOpenChange={(x: boolean) => { say('c', x); s(x) }} /> }
  // in a pane that closes from outside
  counts['iu-' + k] = () => { const [o, s] = useState(false); w.set = s; return <Di.GlassDialog open={o} onOpenChange={(x) => { say('outer', x); s(x) }}><Di.GlassDialogContent><Di.GlassDialogTitle>Outer</Di.GlassDialogTitle><K onOpenChange={(x: boolean) => say('in', x)} /></Di.GlassDialogContent></Di.GlassDialog> }
  counts['ic-' + k] = () => { const [o, s] = useState(false); const [i, si] = useState(false); w.set = s; return <Di.GlassDialog open={o} onOpenChange={(x) => { say('outer', x); s(x) }}><Di.GlassDialogContent><Di.GlassDialogTitle>Outer</Di.GlassDialogTitle><K open={i} set={si} onOpenChange={(x: boolean) => { say('in', x); si(x) }} /></Di.GlassDialogContent></Di.GlassDialog> }
}
export const kindNames = Object.keys(kinds)
const many = Array.from({ length: 40 }, (_, i) => ({ value: 'v' + i, label: 'Option ' + i }))
const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
export default {
  xemoji: () => <GlassEmojiPicker onEmojiSelect={() => {}} />,
  xconfirm: () => <GlassPopconfirm title="Sure?" onConfirm={() => {}}>Delete</GlassPopconfirm>,
  xrange: () => <GlassDateRangePicker />,
  xwindow: () => { const [o, s] = useState(false); return <><GlassButton onClick={() => s(!o)}>win</GlassButton><GlassFloatingWindow title="T" open={o} onOpenChange={s}>hello</GlassFloatingWindow></> },
  xtour: () => { const [o, s] = useState(false); return <><GlassButton id="tt" onClick={() => s(true)}>tour</GlassButton><GlassTour open={o} onOpenChange={s} steps={[{ target: '#tt', title: 'One' }]} /></> },
  xnative: () => <div className="w-full">{['', 'max-w-40', 'max-w-xs', 'max-w-[200px]', 'w-40', 'max-w-sm'].map((c) => <div key={c}><GlassNativeSelect data-c={c} aria-label={c} options={opts} className={c} /></div>)}</div>,
  ...counts,
  xfields: () => <div className="w-full">{['max-w-40', 'max-w-[200px]'].map((c) => <div key={c}><GlassInput data-f="" aria-label={'input ' + c} className={c} /><GlassTextarea data-f="" aria-label={'textarea ' + c} className={c} /><GlassSelect label={'s' + c} options={opts} className={c} /></div>)}</div>,
  xsort: () => <GlassSortableList aria-label="s" style={{ minWidth: 260 }} className="w-fit" defaultItems={[{ value: 'a', label: 'A' }, { value: 'b', label: 'Bbbb' }]} />,
  xtime: () => <GlassTimePicker locale="en-US" defaultValue="10:15" onValueChange={(v) => say('v', v)} />,
  xtimes: () => <GlassTimePicker locale="en-US" withSeconds onValueChange={(v) => say('v', v)} />,
  xtimee: () => <GlassTimePicker locale="en-US" onValueChange={(v) => say('v', v)} />,
  xtimec: () => { const [v, s] = useState<any>('10:15'); return <GlassTimePicker locale="en-US" value={v} onValueChange={(x) => { say('v', x); s(x) }} /> },
  xtimem: () => <GlassTimePicker locale="en-US" min="09:00" max="18:00" onValueChange={(v) => say('v', v)} />,
  xtimeko: () => <GlassTimePicker locale="ko" onValueChange={(v) => say('v', v)} />,
  xtimeka: () => <GlassTimePicker locale="ka" onValueChange={(v) => say('v', v)} />,
  xreel: () => <GlassDateReel mode="time" locale="en-US" defaultValue="10:15" onValueChange={(v: any) => say('v', v)} />,
  xcombo: () => <GlassCombobox aria-label="c" allowCustom onValueChange={(v) => say('v', v)} loadOptions={(t: string) => new Promise((r) => setTimeout(() => r([{ value: 'tb', label: 'Tbilisi' }].filter((o) => o.label.toLowerCase().includes(t.toLowerCase()))), 900))} />,
  xcombof: () => <GlassCombobox aria-label="c" allowCustom onValueChange={(v) => say('v', v)} loadOptions={() => new Promise((_, no) => setTimeout(() => no(new Error('x')), 700))} />,
  xtable: () => { const [r, s] = useState(() => Array.from({ length: 12 }, (_, i) => ({ id: 'r' + i, name: 'Row ' + i }))); w.rows = s; return <GlassDataTable aria-label="t" data={r} filterable rowId={(x: any) => x.id} columns={[{ accessor: 'name', header: 'Name' }] as any} /> },
} as Record<string, any>
