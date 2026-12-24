import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassCitations, GlassTraceSources, GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { Checkbox as TickBox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch as Flip } from '@/components/liquid-glass/controls/Switch'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassInput as NInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea as NTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPasswordInput as NPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput as NPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput as NOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput as NNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassCombobox as NCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect as NMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput as NTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassNativeSelect as NNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSelect as NSelect } from '@/components/liquid-glass/glass-select'
import { GlassDatePicker as NDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker as NDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker as NTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateReel as NDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassCalendar as NCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassColorPicker as NColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassRating as NRating } from '@/components/liquid-glass/glass-rating'
import { GlassRichTextEditor as NRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassPromptInput as NPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassSignaturePad as NSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassEditableText as NEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassListbox as NListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView as NTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassKnob as NKnob } from '@/components/liquid-glass/glass-knob'
import { GlassFileUpload as NFileUpload } from '@/components/liquid-glass/glass-file-upload'
import * as React from 'react'
import { useForm } from 'react-hook-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
export function err() {
  const [on, set] = React.useState(false), m = on ? 'Wrong' : undefined
  const { register, handleSubmit, formState: { errors } } = useForm<any>()
  const F = ({ id, children, ...p }: any) => <div data-c={id}><GlassField {...p}><GlassFieldLabel>{id}</GlassFieldLabel><GlassInput className="w-full" />{children}</GlassField></div>
  return <div className="grid max-w-md gap-6 p-6"><button onClick={() => set((x) => !x)}>go</button>
    {F({ id: 'static', invalid: on, children: <GlassFieldError match>Wrong</GlassFieldError> })}
    {F({ id: 'static no match', invalid: on, children: <GlassFieldError>Wrong</GlassFieldError> })}
    {F({ id: 'together', invalid: on, children: <GlassFieldError match>{m}</GlassFieldError> })}
    {F({ id: 'together no match', invalid: on, children: <GlassFieldError>{m}</GlassFieldError> })}
    {F({ id: 'mounted', invalid: on, children: on && <GlassFieldError match>{m}</GlassFieldError> })}
    {F({ id: 'match=on', invalid: on, children: <GlassFieldError match={on}>Wrong</GlassFieldError> })}
    {F({ id: 'match=on, no invalid', children: <GlassFieldError match={on}>Wrong</GlassFieldError> })}
    {F({ id: 'invalid at first', invalid: true, children: <GlassFieldError match>Wrong</GlassFieldError> })}
    <form noValidate onSubmit={handleSubmit(() => {})}><div data-c="rhf"><GlassField invalid={!!errors.a}><GlassFieldLabel>rhf</GlassFieldLabel><GlassInput {...register('a', { required: 'Needed' })} className="w-full" /><GlassFieldError match>{errors.a?.message as string}</GlassFieldError></GlassField></div><button>send</button></form>
  </div>
}
export function custom() { const [v, setV] = React.useState<string | null>(null); return <div className="p-6"><GlassCombobox aria-label="c" allowCustom options={[{ value: 'a', label: 'Alma' }]} value={v} onValueChange={setV} /></div> }
export function follow() {
  const [n, set] = React.useState(0), m = [undefined, 'This is needed', 'Ten digits', undefined][n % 4]
  const { register, handleSubmit, formState: { errors } } = useForm<any>({ mode: 'onChange' })
  const F = (id: string, inv: any, kid: any) => <div data-c={id}><GlassField invalid={inv}><GlassFieldLabel>{id}</GlassFieldLabel><GlassInput className="w-full" />{kid}</GlassField></div>
  return <div className="grid max-w-md gap-6 p-6"><button onClick={() => set((x) => x + 1)}>go</button>
    {F('match', !!m, <GlassFieldError match>{m}</GlassFieldError>)}
    {F('no match', !!m, <GlassFieldError>{m}</GlassFieldError>)}
    {F('mounted', !!m, m && <GlassFieldError match>{m}</GlassFieldError>)}
    {F('match=!!m', !!m, <GlassFieldError match={!!m}>{m}</GlassFieldError>)}
    {F('nodes', !!m, <GlassFieldError match={!!m}><b>{m}</b></GlassFieldError>)}
    <form noValidate onSubmit={handleSubmit(() => {})}><div data-c="rhf"><GlassField invalid={!!errors.a}><GlassFieldLabel>Tax number</GlassFieldLabel><GlassInput {...register('a', { required: 'This is needed', pattern: { value: /^\d{10}$/, message: 'Ten digits' } })} className="w-full" /><GlassFieldError>{errors.a?.message as string}</GlassFieldError></GlassField></div><button>send</button></form>
  </div>
}
class Safe extends React.Component<any,any>{state:any={};static getDerivedStateFromError(e:any){return{e}};render(){return this.state.e?<b data-crash>CRASH {String(this.state.e.message)}</b>:this.props.children}}
const NULLS: any = {
  Input: [NInput, 'ab'],
  Textarea: [NTextarea, 'ab'],
  PasswordInput: [NPasswordInput, 'ab'],
  PhoneInput: [NPhoneInput, '+905321234567'],
  OtpInput: [NOtpInput, '12'],
  NumberInput: [NNumberInput, 5],
  Combobox: [NCombobox, 'a'],
  MultiSelect: [NMultiSelect, ['a']],
  TagsInput: [NTagsInput, ['a']],
  NativeSelect: [NNativeSelect, 'a'],
  Select: [NSelect, 'a'],
  DatePicker: [NDatePicker, '2026-12-10'],
  DateRangePicker: [NDateRangePicker, ['2026-12-10','2026-12-12']],
  TimePicker: [NTimePicker, '10:00'],
  DateReel: [NDateReel, '2026-12-10T10:00'],
  Calendar: [NCalendar, '2026-12-10'],
  ColorPicker: [NColorPicker, '#ff0000'],
  Rating: [NRating, 3],
  RichTextEditor: [NRichTextEditor, '<p>a</p>'],
  PromptInput: [NPromptInput, 'ab'],
  SignaturePad: [NSignaturePad, {text:'A'}],
  EditableText: [NEditableText, 'ab'],
  Listbox: [NListbox, 'a'],
  TreeView: [NTreeView, 'a'],
  Knob: [NKnob, 5],
  FileUpload: [NFileUpload, []],
}
export function nulls() { const [n, set] = React.useState(0); return <div className="grid gap-3 p-4"><button onClick={() => set((x) => x + 1)}>go</button>{Object.entries(NULLS).map(([k, [X, v]]: any) => <div key={k} className="flex gap-4">{[[v, null, v], [null, v, null]].map((s, i) => <div key={i} data-c={k + ' ' + (i ? 'null>value>null' : 'value>null>value')}><Safe><X aria-label={k} options={[{ value: 'a', label: 'Alma' }]} items={[{ value: 'a', label: 'Alma' }]} value={s[n]} onValueChange={() => {}} /></Safe></div>)}</div>)}</div> }

const KIDS: any = { TraceSources: <GlassCitations sources={[{ title: 'One', url: 'https://a.com', site: 'a.com' }, { title: 'Two', url: 'https://b.com', site: 'b.com' }]}><GlassTraceSources /></GlassCitations>,
  Trace: <GlassTrace defaultOpen steps={[{ id: 'a', title: 'Searched', kind: 'search', duration: 2000, sources: [{ title: 'One', url: 'https://a.com', site: 'a.com' }] }]} />,
  Items: <GlassItemGroup aria-label="x"><GlassItem title="Ana" description="Two" href="#a" /><GlassItem title="Bo" description="Three" /></GlassItemGroup>, Timeline: <GlassTimeline aria-label="t" items={[{ id: '1', title: 'Began', time: '2026-12-01' }, { id: '2', title: 'Ended', time: '2026-12-09', body: 'Well' }]} />,
  Attachments: <GlassAttachmentGroup><GlassAttachment file={{ name: 'a.pdf', size: 3000 }} href="#" /><GlassAttachment file={{ name: 'b.pdf', size: 3000 }} /></GlassAttachmentGroup>, Chips: <GlassChipGroup aria-label="c"><GlassChip>One</GlassChip><GlassChip tone="green">Two</GlassChip></GlassChipGroup>,
  Breadcrumb: <GlassBreadcrumb><GlassBreadcrumbItem href="#">Docs</GlassBreadcrumbItem><GlassBreadcrumbItem href="#">Here</GlassBreadcrumbItem></GlassBreadcrumb>, Pagination: <GlassPagination pages={5} />, Facts: <GlassDescriptionList><GlassDescriptionItem label="City">Oslo</GlassDescriptionItem><GlassDescriptionItem label="Date">May</GlassDescriptionItem></GlassDescriptionList>,
  Stats: <GlassStatGroup aria-label="s"><GlassStat label="A" value={3} /><GlassStat label="B" value={5} /></GlassStatGroup>, Alert: <GlassAlert title="Mind">The <a href="#">gap</a></GlassAlert>, Stepper: <GlassStepper steps={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} aria-label="st" />, Faces: <GlassAvatarGroup aria-label="f"><GlassAvatar name="Ana B" /><GlassAvatar name="Bo C" /></GlassAvatarGroup> }
export function prose() { return <div className="grid grid-cols-2 gap-6 p-4">{Object.entries(KIDS).map(([k, x]: any) => [<div key={k} data-p={k} className="min-w-0">{x}</div>, <GlassProse key={k + 2} data-q={k}>{x}</GlassProse>])}</div> }
export function cells() { return <div className="max-w-xl p-4">{(['compact', 'default', 'relaxed'] as const).map((d) => <GlassTable key={d} density={d} aria-label="t"><GlassTableBody>{(['sm', 'md'] as const).map((s) => <GlassTableRow key={s}><GlassTableCell><span data-m={d + ' ' + s + ' box'} className="contents"><TickBox label="" size={s} checked onChange={() => {}} /></span></GlassTableCell><GlassTableCell><span data-m={d + ' ' + s + ' switch'} className="contents"><Flip label="" size="sm" checked onChange={() => {}} /></span></GlassTableCell><GlassTableCell><span data-m={d + ' ' + s + ' labelled'} className="contents"><TickBox label="Yes" size={s} checked onChange={() => {}} /></span></GlassTableCell><GlassTableCell>Word</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>)}</div> }

export function bars() { const [n, set] = React.useState(3); return <div className="p-4"><button onClick={() => set((x) => x + 13)}>more</button>
  {[['tr', '16 değişiklik kaydedilmedi', 'Vazgeç', 'Kaydet'], ['en', '16 changes not saved', 'Discard', 'Save'], ['short', '3 selected', 'Discard', 'Save']].map(([id, say, a, b]) => <form key={id} data-b={id} className="grid min-w-0 gap-6"><p style={{ height: 90 }}>{id}</p><GlassActionBar open count={n} selectedLabel={() => say}><GlassToolbarButton label={a} showLabel onSelect={() => {}} /><GlassToolbarButton priority={1} label={b} showLabel onSelect={() => {}} /></GlassActionBar></form>)}</div> }
