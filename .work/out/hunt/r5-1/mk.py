import re
s=open('../r4-8/scenes/sheet.tsx').read()
i=s.index('export const R = {'); 
head=s[:i]; reg=s[i:s.index('\n}\n',i)+3]
guard=re.search(r'^class Guard.*$',s,re.M).group(0)
have=set(re.findall(r"\b(Glass\w+)\b",s[:s.index('const {')] if 'const {' in s else s[:i]))
extra='''
import { GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassField, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend, GlassFieldHint, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassAreaChart } from '@/components/liquid-glass/glass-chart'
import { GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'
'''
for line in list(extra.strip().split('\n')): pass
R2='''
const TOC = [{ id: 'a', label: 'Getting there' }, { id: 'b', label: 'Where to sleep', level: 3 }, { id: 'c', label: 'What to eat, by the hour' }] as any
Object.assign(R as any, {
  ChipGroup: (p) => <GlassChipGroup aria-label="Cg" {...p}>{['By the water', 'With a garden', 'Pets welcome', 'Quiet', 'Near a station'].map((x) => <GlassChip key={x} defaultPressed={x === 'Quiet'}>{x}</GlassChip>)}</GlassChipGroup>,
  Toc: (p) => <GlassTableOfContents items={TOC} hash={false} {...p} />,
  TocPill: (p) => <GlassTableOfContents items={TOC} variant="pill" hash={false} {...p} />,
  ActionBar: (p) => <GlassActionBar count={3} onClear={() => {}} {...p}><GlassToolbarButton label="Archive" icon={i} /><GlassToolbarButton label="Delete" icon={i} /></GlassActionBar>,
  Field: (p) => <GlassField {...p}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /><GlassFieldHint>As in your passport</GlassFieldHint></GlassField>,
  FieldH: (p) => <GlassField orientation="horizontal" {...p}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField>,
  Fieldset: (p) => <GlassFieldset {...p}><GlassFieldsetLegend>Trip</GlassFieldsetLegend><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField></GlassFieldset>,
  Form: (p) => <GlassForm onSubmit={() => {}} {...p}><GlassField name="n"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>,
  Carousel: (p) => <GlassCarousel aria-label="Ca" {...p}><GlassCarouselSlides>{[1, 2, 3, 4].map((n) => <GlassCarouselItem key={n}><div className="h-32 rounded-2xl bg-sky-500">{n}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>,
  Fab: (p) => <GlassFloatingActionButton label="Add" className={'absolute ' + (p.className ?? '')} actions={[{ label: 'Note', icon: i, onSelect: () => {} }]} />,
  AreaChart: (p) => <GlassAreaChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Lisbon' }]} {...p} />,
  StepperV: (p) => <GlassStepper orientation="vertical" steps={steps} defaultValue="payment" aria-label="Cv" {...p} />,
  ToolbarV: (p) => <GlassToolbar orientation="vertical" aria-label="Tv" {...p}><GlassToolbarButton label="Bold" icon={i} /><GlassToolbarButton label="Italic" icon={i} /></GlassToolbar>,
  ListboxGlass: (p) => <GlassListbox variant="glass" aria-label="Lb" options={O} defaultValue="a" {...p} />,
  SortableH: (p) => <GlassSortableList orientation="horizontal" aria-label="St" defaultItems={O} {...p} />,
  EventMonth: (p) => <GlassEventCalendar defaultView="month" defaultEvents={ev} defaultDate="2026-10-13" today="2026-10-13" {...p} />,
  CompareV: (p) => <GlassCompareSlider orientation="vertical" before={<Img />} after={<Img src={PIC2} />} {...p} />,
  AvatarPic: (p) => <GlassAvatar name="Ana" src={PIC} {...p} />,
  ItemPanel: (p) => <GlassItem variant="panel" media={i} title="Offline maps" description="Lisbon, 40 MB" {...p} />,
  DateTime: (p) => <GlassDatePicker withTime aria-label="Dt" defaultValue="2026-10-16T09:30" {...p} />,
  TimeSec: (p) => <GlassTimePicker withSeconds aria-label="Ts" defaultValue="09:30:00" {...p} />,
  InputGroupArea: (p) => <GlassInputGroup {...p}><GlassInputGroupTextarea aria-label="Ga" /></GlassInputGroup>,
  TextareaRows: (p) => <GlassTextarea rows={5} aria-label="T5" {...p} />,
  VoiceSoft: (p) => <GlassVoiceInput variant="soft" onSend={() => {}} {...p} />,
  Image: (p) => <div style={{ height: 150 }}><GlassImage src={PIC} alt="Bay" {...p} /></div>,
  ListboxGroups: (p) => <GlassListbox aria-label="Lg" options={[{ label: 'North', options: O }]} {...p} />,
})
class Hold extends React.Component<any> { state = { e: null as any }; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <pre data-xerr>{String(this.state.e.message).slice(0, 200)}</pre> : this.props.children } }
const Sib = () => <span data-sib className="h-10 w-28 shrink-0 bg-red-500">sib</span>
const C: any = {
  block: (x) => <div data-xbox style={{ width: 600 }}>{x}</div>,
  narrow: (x) => <div data-xbox style={{ width: 220 }}>{x}</div>,
  row: (x) => <div data-xbox className="flex" style={{ width: 480 }}>{x}<Sib /></div>,
  rowTop: (x) => <div data-xbox className="flex items-start gap-3" style={{ width: 480 }}>{x}<Sib /></div>,
  rowNarrow: (x) => <div data-xbox className="flex items-center gap-3" style={{ width: 280 }}>{x}<Sib /></div>,
  rowText: (x) => <div data-xbox className="flex items-center gap-3" style={{ width: 480 }}><p data-sib className="text-sm">A line of words beside it, which can wrap where it has to</p>{x}</div>,
  col: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 600 }}>{x}</div>,
  colTop: (x) => <div data-xbox className="flex flex-col items-start gap-3" style={{ width: 600 }}>{x}</div>,
  colMid: (x) => <div data-xbox className="flex flex-col items-center gap-3" style={{ width: 300 }}>{x}</div>,
  colTall: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 400, height: 300 }}>{x}<Sib /></div>,
  colEnd: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 400 }}>{x}<Sib /></div>,
  grid2: (x) => <div data-xbox className="grid grid-cols-2 gap-3" style={{ width: 600 }}>{x}<Sib /></div>,
  gridMid: (x) => <div data-xbox className="grid place-items-center" style={{ width: 600 }}>{x}</div>,
  gridAuto: (x) => <div data-xbox className="grid grid-cols-[auto_1fr] items-center gap-3" style={{ width: 480 }}><span data-sib>Label</span>{x}</div>,
  fit: (x) => <div style={{ width: 600 }}><div data-xbox className="w-fit">{x}</div></div>,
  abs: (x) => <div className="relative" style={{ width: 600, height: 320 }}><div data-xbox className="absolute top-2 left-2">{x}</div></div>,
  td: (x) => <table data-xbox style={{ width: 600 }}><tbody><tr><td>One</td><td>{x}</td></tr></tbody></table>,
  dlg: (x) => <div data-xbox className="flex max-h-[600px] flex-col gap-3 rounded-[38px] p-5.5" style={{ width: 320 }}>{x}</div>,
  pair358: (x) => <div data-xbox className="flex gap-3" style={{ width: 358 }}>{x}{React.cloneElement(x, { className: '' })}</div>,
  pair600: (x) => <div data-xbox className="flex gap-3" style={{ width: 600 }}>{x}{React.cloneElement(x, { className: '' })}</div>,
  label358: (x) => <div data-xbox className="flex items-center justify-between gap-4" style={{ width: 358 }}><span data-sib className="text-sm">Dates of your stay</span>{x}</div>,
  label560: (x) => <div data-xbox className="flex items-center justify-between gap-4" style={{ width: 560 }}><span data-sib className="text-sm"><b className="block">Dates of your stay</b>The night you come and the one after which you leave</span>{x}</div>,
  gridEnd: (x) => <div data-xbox className="grid grid-cols-[1fr_auto] items-center gap-3" style={{ width: 480 }}><span data-sib>Label</span>{x}</div>,
  gridThree: (x) => <div data-xbox className="grid grid-cols-3 gap-3" style={{ width: 600 }}>{x}<Sib /><Sib /></div>,
  wrap: (x) => <div data-xbox className="flex flex-wrap gap-3" style={{ width: 358 }}>{x}<Sib /></div>,
  inl: (x) => <div data-xbox style={{ width: 600 }}><div className="inline-flex gap-3">{x}<Sib /></div></div>,
  btn: (x) => <div data-xbox className="flex w-full items-end gap-2" style={{ width: 358 }}>{x}<GlassButton>Send</GlassButton></div>,
  mx: (x) => <div data-xbox className="mx-auto max-w-xs p-4">{x}</div>,
}
const RealIn = {
  dialog: (x, k) => <GlassDialog defaultOpen><GlassDialogContent className={k}><GlassDialogTitle>Edit</GlassDialogTitle><div data-xbox className="contents-off flex min-w-0 flex-col gap-3">{x}</div><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  dialogBare: (x, k) => <GlassDialog defaultOpen><GlassDialogContent className={k}><GlassDialogTitle>Edit</GlassDialogTitle>{x}</GlassDialogContent></GlassDialog>,
  sheet: (x, k) => <GlassSheet defaultOpen><GlassSheetContent side="right" className={k}><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{x}</GlassSheetBody></GlassSheetContent></GlassSheet>,
  popover: (x, k) => <GlassPopover defaultOpen><GlassPopoverTrigger>T</GlassPopoverTrigger><GlassPopoverContent className={k}>{x}</GlassPopoverContent></GlassPopover>,
} as any
PSRC
const PC: any = { ...P, Alert: (r, c) => <GlassDialog defaultOpen alert {...r}><GlassDialogContent {...c}><GlassDialogTitle>Archive this board?</GlassDialogTitle><GlassDialogDescription>It leaves the sidebar.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Archive</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  SheetRight: (r, c) => P.Sheet({ side: 'right' }, c), SheetLeftC: (r, c) => P.Sheet({}, { ...c, side: 'left' }), SheetRightC: (r, c) => P.Sheet({}, { ...c, side: 'right' }), SheetTop: (r, c) => P.Sheet({ side: 'top' }, c) }
class PopC extends React.Component<any> { render() { return PC[this.props.id]({}, { className: this.props.k }) } }
export default function Main() {
  const [st, set] = React.useState<any>({ c: 'block', k: '', ids: [] })
  ;(window as any).show = (s) => set(s); (window as any).ids = Object.keys(R)
  if (st.real) { const X = (R as any)[st.id]; return <div key={st.real + st.id} className="grid h-screen place-items-center bg-stage"><Hold>{RealIn[st.real](<X className="zz" />, st.k)}</Hold></div> }
  if (st.pop) return <div key={st.pop + st.k} className="grid h-screen place-items-center bg-stage"><Hold><PopC id={st.pop} k={('zz ' + st.k).trim()} /></Hold></div>
  return <div className="bg-stage p-3">{st.ids.map((id) => <div key={st.c + st.k + id} data-xcell={id} className="mb-3 overflow-clip"><Hold>{C[st.c](React.createElement((R as any)[id], { className: ('zz ' + st.k).trim() }))}</Hold></div>)}</div>
}
// safelist CLASSES
'''
def dedupe(ext,head):
    out=[]
    names=set(re.findall(r'\b(Glass\w+)\b',' '.join(re.findall(r'^import .*$',head,re.M))))
    for l in ext.strip().split('\n'):
        m=re.match(r'import \{ (.*) \} from (.*)',l); n=[x for x in m.group(1).split(', ') if x not in names]
        if n: out.append('import { %s } from %s'%(', '.join(n),m.group(2)))
    return '\n'.join(out)
K=open('classes.txt').read()+open('pclasses.txt').read()
m=re.search(r'^const P = \{.*?^\}$',open('../r4-8/scenes/sheet.tsx').read(),re.M|re.S).group(0)
R2=R2.replace('PSRC',m)
open('scenes/mx.tsx','w').write(head.replace("import * as React","import * as React",1)+'\n'+reg+'\n'+R2.replace('CLASSES',K.replace('\n',' ')))
t=open('scenes/mx.tsx').read(); lines=t.split('\n'); 
idx=max(i for i,l in enumerate(lines[:140]) if l.startswith('import ')); lines[idx+1:idx+1]=dedupe(extra,head).split('\n')
open('scenes/mx.tsx','w').write('\n'.join(lines))
