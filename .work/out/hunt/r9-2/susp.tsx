import { Activity, Suspense, startTransition, use, useState } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'

const W: any = window
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
const cache = new Map<number, Promise<string>>()
const get = (n: number) => { let p = cache.get(n); if (!p) cache.set(n, (p = new Promise((r) => setTimeout(() => r(`data ${n}`), n ? 900 : 0)))); return p }
const Data = ({ n }: { n: number }) => <p data-data>{use(get(n))}</p>

function Many({ n }: { n: number }) {
  const [v, setV] = useState(30), [sort, setSort] = useState(['x', 'y', 'z'])
  return (
    <div className="grid grid-cols-3 items-start gap-4">
      <Data n={n} />
      <GlassButton onClick={() => { W.clicked = (W.clicked ?? 0) + 1 }}>Press</GlassButton>
      <GlassTabs aria-label="tabs" options={o} defaultValue="b" {...({} as any)} />
      <GlassInput aria-label="input" defaultValue="hi" />
      <GlassTextarea aria-label="area" defaultValue="hi" />
      <GlassSelect label="select" options={o} defaultValue="b" />
      <GlassCombobox aria-label="combo" options={o} defaultValue="b" />
      <GlassNumberInput aria-label="num" defaultValue={4} />
      <GlassPhoneInput aria-label="phone" defaultValue="+12015550123" />
      <GlassPromptInput aria-label="prompt" onSend={() => {}} defaultValue="hey" />
      <Switch label="switch" checked /><Checkbox label="check" checked /><RadioGroup label="radio" options={o} value="b" /><RangeSlider label="range" value={v} onChange={setV} /><Progress value={40} label="progress" />
      <GlassKnob aria-label="knob" defaultValue={40} {...({} as any)} />
      <GlassAccordion defaultValue={['x']} variant="tiles"><GlassAccordionItem value="x"><GlassAccordionTrigger>One</GlassAccordionTrigger><GlassAccordionContent>Inside one</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="y"><GlassAccordionTrigger>Two</GlassAccordionTrigger><GlassAccordionContent>Inside two</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
      <GlassCollapsible defaultOpen><GlassCollapsibleTrigger>Fold</GlassCollapsibleTrigger><GlassCollapsibleContent>Folded words</GlassCollapsibleContent></GlassCollapsible>
      <GlassListbox aria-label="list" options={o} defaultValue="b" className="w-60" />
      <GlassPagination pages={9} defaultPage={3} />
      <GlassNumberTicker value={1234} />
      <GlassCard className="p-4">Card</GlassCard>
      <GlassScrollArea aria-label="sc" className="h-24 w-60" contentClassName="p-2">{Array.from({ length: 20 }, (_, i) => <p key={i}>Line {i}</p>)}</GlassScrollArea>
      <GlassMessageScroller aria-label="chat" className="h-40 w-72">{Array.from({ length: 12 }, (_, i) => <GlassMessage key={i} from={i % 2 ? 'me' : 'them'}>{`Message ${i}`}</GlassMessage>)}</GlassMessageScroller>
      <div className="col-span-2"><GlassRichTextEditor aria-label="rich" defaultValue="<p>text</p>" /></div>
    </div>
  )
}
const Back = ({ children }: any) => <div className="relative isolate min-h-screen bg-[#cfe6f5] p-4 dark:bg-[#12324a]"><span aria-hidden className="absolute top-20 left-40 -z-10 size-72 rounded-full bg-[#3f8f7a]" /><span aria-hidden className="absolute top-96 left-96 -z-10 size-72 bg-[#ffb03a]" />{children}</div>
/** The whole page is suspended again (another id, no transition), and comes back. */
export function Again() {
  const [n, setN] = useState(0)
  return <Back><button onClick={() => setN((x) => x + 1)}>Next</button> <button onClick={() => startTransition(() => setN((x) => x + 1))}>Softly</button><Suspense fallback={<p data-wait>Loading</p>}><Many n={n} /></Suspense></Back>
}
/** <Activity>: what Next.js 16 keeps of a page one has left (cacheComponents), and React's docs give for tabs. */
export function Kept() {
  const [on, setOn] = useState(true); W.hide = () => setOn(false); W.show = () => setOn(true)
  return <Back><button onClick={() => setOn((x) => !x)}>Turn</button><Activity mode={on ? 'visible' : 'hidden'}><Many n={0} /></Activity></Back>
}
/** What is open as the page goes. */
export function Opened() {
  const [on, setOn] = useState(true); W.hide = () => setOn(false); W.show = () => setOn(true)
  return (
    <Back>
      <button onClick={() => { W.other = (W.other ?? 0) + 1 }}>Other</button> <span>{on ? 'page one' : 'page two'}</span>
      <Activity mode={on ? 'visible' : 'hidden'}><div className="mt-20 flex flex-wrap gap-4">
        <GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><GlassButton onClick={() => setOn(false)}>leave</GlassButton><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
        <GlassSheet><GlassSheetTrigger>sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Hi</GlassSheetTitle><GlassButton onClick={() => setOn(false)}>leave</GlassButton></GlassSheetContent></GlassSheet>
        <GlassPopover><GlassPopoverTrigger>popover</GlassPopoverTrigger><GlassPopoverContent><GlassButton onClick={() => setOn(false)}>leave</GlassButton></GlassPopoverContent></GlassPopover>
        <GlassMenu><GlassMenuTrigger>menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setOn(false)}>leave</GlassMenuItem><GlassMenuItem>stay</GlassMenuItem></GlassMenuContent></GlassMenu>
        <GlassDropdownMenu><GlassDropdownMenuTrigger>dropdown</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => setOn(false)}>leave</GlassDropdownMenuItem><GlassDropdownMenuItem>stay</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
        <GlassSelect label="select" options={o} onValueChange={() => setOn(false)} />
      </div></Activity>
    </Back>
  )
}
/** A part that throws inside something open. */
function Bomb() { const [b, setB] = useState(false); if (b) throw new Error('boom'); return <GlassButton onClick={() => setB(true)}>explode</GlassButton> }
export function Errors() {
  return (
    <Back>
      <button onClick={() => { W.other = (W.other ?? 0) + 1 }}>Other</button>
      <ErrorBoundary fallbackRender={({ resetErrorBoundary }) => <GlassButton onClick={resetErrorBoundary}>try again</GlassButton>}>
        <GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><Bomb /></GlassDialogContent></GlassDialog>
        <GlassSheet><GlassSheetTrigger>sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Hi</GlassSheetTitle><Bomb /></GlassSheetContent></GlassSheet>
      </ErrorBoundary>
    </Back>
  )
}
