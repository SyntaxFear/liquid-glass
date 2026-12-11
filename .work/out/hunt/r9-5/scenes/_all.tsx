// @ts-nocheck
import { HugeiconsIcon } from '@hugeicons/react'
import { PinIcon, SentIcon, StarIcon, InboxIcon, Mail01Icon, PlusSignIcon } from '@hugeicons/core-free-icons'
import * as React from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { GlassToolbar, GlassToolbarButton, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassMenubar, GlassMenubarMenu, GlassMenubarTrigger, GlassMenubarContent } from '@/components/liquid-glass/glass-menubar'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassSidebar, GlassSidebarProvider, GlassSidebarContent, GlassSidebarGroup, GlassSidebarMenu, GlassSidebarMenuItem, GlassSidebarMenuButton } from '@/components/liquid-glass/glass-sidebar'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
const GlassStepper = () => null
const I = (i, p) => <HugeiconsIcon icon={i} {...p} />
const O = ['Lisbon', 'Porto', 'Tbilisi', 'Kobe'].map((x) => ({ value: x.toLowerCase(), label: x }))
const Sheet = ({ cols, w, items }) => <div data-sheet style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},${w}px)`, gap: '14px 20px', alignItems: 'start' }}>{items.map(([n, el]) => <div key={n} data-cell={n} style={{ padding: '4px 2px' }}><div data-cap style={{ font: '10px sans-serif', color: '#e0e', marginBottom: 6 }}>{n}</div>{el}</div>)}</div>
const wf = 'w-full'
// mode: full | empty
const FIELDS = (full, x = {}) => [
  ['Input', <GlassInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['InputGroup', <GlassInputGroup className={wf} {...x}><GlassInputGroupText>https</GlassInputGroupText><GlassInputGroupInput placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} /></GlassInputGroup>],
  ['Textarea', <GlassTextarea {...x} rows={1} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['Select', <GlassSelect {...x} label="Town" placeholder="Placeholder" options={O} defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['NativeSelect', <GlassNativeSelect {...x} placeholder="Placeholder" options={O} defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['Combobox', <GlassCombobox {...x} options={O} placeholder="Placeholder" defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['MultiSelect', <GlassMultiSelect {...x} options={O} placeholder="Placeholder" defaultValue={full ? ['lisbon', 'porto'] : []} className={wf} />],
  ['TagsInput', <GlassTagsInput {...x} placeholder="Placeholder" defaultValue={full ? ['lisbon', 'porto'] : []} className={wf} />],
  ['NumberInput', <GlassNumberInput {...x} defaultValue={full ? 12 : undefined} placeholder="0" className={wf} />],
  ['PasswordInput', <GlassPasswordInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['PhoneInput', <GlassPhoneInput {...x} defaultCountry="GE" defaultValue={full ? '+995555123456' : undefined} className={wf} />],
  ['OTP', <GlassOtpInput {...x} length={5} defaultValue={full ? '48219' : undefined} />],
  ['DatePicker', <GlassDatePicker {...x} defaultValue={full ? '2026-10-12' : undefined} className={wf} />],
  ['DateRange', <GlassDateRangePicker {...x} defaultValue={full ? ['2026-10-06', '2026-10-12'] : undefined} className={wf} />],
  ['TimePicker', <GlassTimePicker {...x} defaultValue={full ? '14:30' : undefined} className={wf} />],
  ['ColorPicker', <GlassColorPicker {...x} defaultValue="#6155f5" className={wf} />],
  ['Search', <GlassSearch label="Search" placeholder="Placeholder" layers={[]} className={wf} />],
  ['SignaturePad', <GlassSignaturePad {...x} aria-label="Sig" className="w-full h-28" />],
  ['FileUpload', <GlassFileUpload {...x} hint="PDF up to 2 MB" className={wf} />],
  ['RichText', <GlassRichTextEditor {...x} aria-label="Plan" placeholder="Placeholder" />],
  ['Prompt', <GlassPromptInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} />],
]
const inField = (list, p, err) => list.map(([n, el]) => [n, <GlassField {...p}><GlassFieldLabel>{n}</GlassFieldLabel>{el}{err && <GlassFieldError match>Not this one.</GlassFieldError>}</GlassField>])
const BLUE = 'bg-[#0088ff] text-white dark:bg-[#0091ff]'
const never = () => new Promise(() => {})
const BUTTONS = (size, x = {}) => [
  ['Button', <GlassButton size={size} {...x}>Continue</GlassButton>],
  ['Button tinted', <GlassButton size={size} material="tinted" className={BLUE} {...x}>Continue</GlassButton>],
  ['ActionButton', <GlassActionButton size={size} onAction={never} pendingLabel="Sending" {...x}>Continue</GlassActionButton>],
  ['ButtonGroup', <GlassButtonGroup size={size} aria-label="a"><GlassButtonGroupItem {...x}>Continue</GlassButtonGroupItem><GlassButtonGroupItem {...x}>Back</GlassButtonGroupItem></GlassButtonGroup>],
  ['SplitButton', <GlassSplitButton size={size} aria-label="s" onAction={never} pendingLabel="Sending" actions={[{ value: 'a', label: 'Continue' }, { value: 'b', label: 'B' }]} {...x} />],
  ['Toggle', <GlassToggle size={size} {...x}>Continue</GlassToggle>],
  ['ToggleGroup', <GlassToggleGroup size={size} aria-label="t" {...x}><GlassToggleGroupItem value="a">Continue</GlassToggleGroupItem><GlassToggleGroupItem value="b">Back</GlassToggleGroupItem></GlassToggleGroup>],
  ['CopyButton', <GlassCopyButton size={size} value="x" label="Continue" {...x} />],
  ['Toolbar', <GlassToolbar size={size} aria-label="tb" {...x}><GlassToolbarButton label="Continue">Continue</GlassToolbarButton><GlassToolbarButton label="Back">Back</GlassToolbarButton></GlassToolbar>],
  ['Menubar', <GlassMenubar size={size} aria-label="mb"><GlassMenubarMenu><GlassMenubarTrigger {...x}>Continue</GlassMenubarTrigger><GlassMenubarContent>x</GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>Back</GlassMenubarTrigger><GlassMenubarContent>x</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>],
  ['Tabs', <Tabs size={size} {...x} />],
  ['Pagination', <GlassPagination size={size} pages={5} defaultPage={2} {...x} />],
  ['Soft', <GlassSoftButton size={size} {...x}>Continue</GlassSoftButton>],
  ['Soft solid', <GlassSoftButton size={size} variant="solid" {...x}>Continue</GlassSoftButton>],
  ['Soft bare', <GlassSoftButton size={size} variant="bare" {...x}>Continue</GlassSoftButton>],
  ['Soft destructive', <GlassSoftButton size={size} variant="destructive" {...x}>Continue</GlassSoftButton>],
  ['Chip button', <GlassChip size={size} onClick={() => {}} {...x}>Continue</GlassChip>],
  ['Chip picked', <GlassChip size={size} defaultPressed {...x}>Continue</GlassChip>],
]
const Tabs = ({ size, disabled }) => { const [v, s] = React.useState('a'); return <GlassTabs size={size} aria-label="t" value={v} onValueChange={s} options={[{ value: 'a', label: 'Continue', disabled }, { value: 'b', label: 'Back', disabled }]} /> }
const ICONS = (size, x = {}) => [
  ['Button', <GlassButton size={size} aria-label="p" {...x}>{I(PinIcon)}</GlassButton>],
  ['ButtonGroup', <GlassButtonGroup size={size} aria-label="a"><GlassButtonGroupItem aria-label="p" {...x}>{I(PinIcon)}</GlassButtonGroupItem><GlassButtonGroupItem aria-label="s" {...x}>{I(StarIcon)}</GlassButtonGroupItem></GlassButtonGroup>],
  ['Toggle', <GlassToggle size={size} aria-label="p" icon={I(PinIcon)} {...x} />],
  ['ToggleGroup', <GlassToggleGroup size={size} aria-label="t" {...x}><GlassToggleGroupItem value="a" aria-label="p" icon={I(PinIcon)} /><GlassToggleGroupItem value="b" aria-label="s" icon={I(StarIcon)} /></GlassToggleGroup>],
  ['CopyButton', <GlassCopyButton size={size} iconOnly value="x" label="c" {...x} />],
  ['VoiceInput', <GlassVoiceInput size={size} {...x} />],
  ['FAB', <GlassFloatingActionButton label="New" icon={I(PlusSignIcon)} {...x} className="static!" />],
  ['Toolbar', <GlassToolbar size={size} aria-label="tb" {...x}><GlassToolbarButton label="p" icon={I(PinIcon)} /><GlassToolbarToggle label="s" icon={I(StarIcon)} /></GlassToolbar>],
  ['Soft', <GlassSoftButton size={size} iconOnly aria-label="p" {...x}>{I(PinIcon)}</GlassSoftButton>],
  ['Soft bare', <GlassSoftButton size={size} variant="bare" iconOnly aria-label="p" {...x}>{I(PinIcon)}</GlassSoftButton>],
  ['Voice soft', <GlassVoiceInput variant="soft" size={size} {...x} />],
  ['Copy soft', <GlassCopyButton variant="soft" size={size} iconOnly value="x" label="c" {...x} />],
]
const opts = [{ value: 'a', label: 'Inbox', icon: I(InboxIcon) }, { value: 'b', label: 'Mail', icon: I(Mail01Icon) }, { value: 'c', label: 'Off', icon: I(SentIcon), disabled: true }]
const CONTROLS = (x = {}) => [
  ['Checkbox', <Checkbox label="Remember" checked {...x} />],
  ['Checkbox off', <Checkbox label="Remember" checked={false} {...x} />],
  ['Radio', <RadioGroup label="Plan" value="a" options={[{ value: 'a', label: 'Free' }, { value: 'b', label: 'Pro' }]} {...x} />],
  ['Switch', <Switch label="Notify" checked {...x} />],
  ['Slider', <RangeSlider label="Bright" value={40} {...x} />],
  ['Knob', <GlassKnob aria-label="k" defaultValue={40} {...x} />],
  ['Rating', <GlassRating aria-label="r" defaultValue={3} {...x} />],
  ['Slide', <GlassSlideToConfirm {...x}>Slide</GlassSlideToConfirm>],
  ['ChoiceCard', <GlassChoiceCardGroup aria-label="c" defaultValue="a" {...x}><GlassChoiceCard value="a" title="Standard" description="Friday" /><GlassChoiceCard value="b" title="Express" description="Today" /></GlassChoiceCardGroup>],
  ['Listbox', <GlassListbox aria-label="l" options={opts} defaultValue="a" className="w-full" {...x} />],
  ['Tree', <GlassTreeView aria-label="t" items={opts} defaultValue="a" className="w-full" {...x} />],
  ['EditableText', <GlassEditableText label="Name" defaultValue="Yuki Tanaka" {...x} />],
]
const rows3 = [{ value: 'a', label: 'Inbox', icon: I(InboxIcon), trailing: 3 }, { value: 'b', label: 'Mail', icon: I(Mail01Icon) }, { value: 'c', label: 'Off', icon: I(SentIcon), disabled: true }]
const SB = () => <GlassSidebar aria-label="s" className="w-full"><GlassSidebarContent><GlassSidebarGroup><GlassSidebarMenu>{rows3.map((r, i) => <GlassSidebarMenuItem key={r.value}><GlassSidebarMenuButton current={!i}>{r.icon}{r.label}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
const Go = ({ children }) => { const r = React.useRef(null); React.useEffect(() => { const t = setTimeout(() => r.current.querySelector('button:not([disabled])')?.click(), 400); return () => clearTimeout(t) }, []); return <div ref={r}>{children}</div> }
const CHOSEN = [
  ['Toggle', <GlassToggle defaultPressed>Continue</GlassToggle>], ['Toggle icon', <GlassToggle defaultPressed aria-label="p" icon={I(PinIcon)} />],
  ['ToggleGroup', <GlassToggleGroup aria-label="t" defaultValue="a"><GlassToggleGroupItem value="a">Continue</GlassToggleGroupItem><GlassToggleGroupItem value="b">Back</GlassToggleGroupItem></GlassToggleGroup>],
  ['Toolbar', <GlassToolbar aria-label="tb"><GlassToolbarToggle label="Continue" defaultPressed>Continue</GlassToolbarToggle><GlassToolbarToggle label="s" icon={I(StarIcon)} defaultPressed /></GlassToolbar>],
  ['Tabs', <Tabs size="md" />], ['Chip', <GlassChip defaultPressed>Continue</GlassChip>], ['Button tinted', <GlassButton material="tinted" className={BLUE}>Continue</GlassButton>], ['Soft solid', <GlassSoftButton variant="solid">Continue</GlassSoftButton>],
  ['Listbox', <GlassListbox aria-label="l" options={rows3} defaultValue="a" className="w-full" />], ['Listbox multi', <GlassListbox multiple aria-label="l" options={rows3} defaultValue={['a', 'b']} className="w-full" />],
  ['Tree', <GlassTreeView aria-label="t" items={rows3} defaultValue="a" className="w-full" />], ['Sidebar', <GlassSidebarProvider><SB /></GlassSidebarProvider>],
  ['Items', <GlassItemGroup aria-label="i">{rows3.map((r, i) => <GlassItem key={r.value} media={r.icon} title={r.label} selected={!i} onSelect={() => {}} />)}</GlassItemGroup>],
  ['Choice', <GlassChoiceCardGroup aria-label="c" defaultValue="a"><GlassChoiceCard value="a" title="Inbox" description="Friday" /></GlassChoiceCardGroup>],
  ['Calendar', <GlassCalendar defaultValue="2026-10-12" today="2026-10-14" />],
  ['Slider', <RangeSlider label="Bright" value={40} />], ['Switch', <Switch label="On" checked />], ['Progress', <Progress label="Up" value={40} />], ['Checkbox', <Checkbox label="On" checked />],
  ['ProgressCircle', <GlassProgressCircle value={40} aria-label="p" />], ['Stepper', <GlassStepper defaultValue="b" steps={[]} />],
]
const BUSY = [
  ['Action', <Go><GlassActionButton onAction={never} pendingLabel="Sending">Send</GlassActionButton></Go>],
  ['Split', <Go><GlassSplitButton aria-label="s" onAction={never} pendingLabel="Sending" actions={[{ value: 'a', label: 'Send' }, { value: 'b', label: 'B' }]} /></Go>],
  ['Form', <Go><GlassForm onSubmit={never}><GlassFormSubmit pendingLabel="Sending">Send</GlassFormSubmit></GlassForm></Go>],
  ['Copy', <Go><GlassCopyButton value={never} label="Send" /></Go>],
  ['Alert info', <GlassAlert tone="blue" title="Title" >Words here</GlassAlert>], ['Alert red', <GlassAlert tone="red" title="Title">Words here</GlassAlert>],
  ['Spinner', <GlassSpinner />], ['Skeleton', <GlassSkeleton className="h-10" />], ['Empty', <GlassEmptyState title="Nothing" description="Words here" />], ['Empty sm', <GlassEmptyState size="sm" title="Nothing" description="Words here" />],
  ['Listbox empty', <GlassListbox aria-label="l" options={[]} className="w-full" />], ['Tree empty', <GlassTreeView aria-label="t" items={[]} className="w-full" />], ['Sortable empty', <GlassSortableList aria-label="s" items={[]} className="w-full" />],
]
const S = (cols, w, items) => () => <Sheet cols={cols} w={w} items={items} />
export default {
  'f-sm': S(4, 270, FIELDS(true, { size: 'sm' })), 'f-lg': S(4, 270, FIELDS(true, { size: 'lg' })), 'f-ro': S(4, 270, FIELDS(true, { readOnly: true })),
  'f-full': S(4, 270, FIELDS(true)), 'f-empty': S(4, 270, FIELDS(false)),
  'f-dis': S(4, 270, inField(FIELDS(true), { disabled: true })), 'f-disprop': S(4, 270, FIELDS(true, { disabled: true })), 'f-dise': S(4, 270, FIELDS(false, { disabled: true })),
  'f-inv': S(4, 270, inField(FIELDS(true), { invalid: true }, true)),
  'b-sm': S(6, 190, BUTTONS('sm')), 'b-md': S(6, 190, BUTTONS('md')), 'b-lg': S(6, 200, BUTTONS('lg')), 'b-dis': S(6, 190, BUTTONS('md', { disabled: true })),
  'i-sm': S(6, 120, ICONS('sm')), 'i-md': S(6, 120, ICONS('md')), 'i-lg': S(6, 130, ICONS('lg')), 'i-dis': S(6, 120, ICONS('md', { disabled: true })),
  'c-on': S(4, 250, CONTROLS()), 'c-dis': S(4, 250, CONTROLS({ disabled: true })),
  chosen: S(4, 270, CHOSEN.slice(0, -1)), busy: S(4, 270, BUSY),
  'p-md': () => <GlassPanel className="p-5"><Sheet cols={6} w={150} items={ICONS('md').concat(BUTTONS('md').slice(12))} /></GlassPanel>,
}
