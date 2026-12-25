import { useEffect, useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { Formik, Form, useField, Field } from 'formik'
import * as Yup from 'yup'
import { z } from 'zod'
import useSWR, { SWRConfig } from 'swr'
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider, useDispatch, useSelector } from 'react-redux'
import { proxy, useSnapshot } from 'valtio'
import { makeAutoObservable } from 'mobx'
import { observer } from 'mobx-react-lite'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const W: any = window
const wait = (n: number) => new Promise((r) => setTimeout(r, n))
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]

/** TanStack Form as its docs write it: form.Field with children, field.state.value, handleBlur, handleChange, zod validators, async check, arrays. */
export function Tan() {
  const form = useForm({
    defaultValues: { name: '', user: '', role: null as string | null, city: null as string | null, day: null as string | null, n: 1 as number | null, langs: [] as string[], ok: false, plan: '', people: [{ name: 'Mina' }] as { name: string }[] },
    validators: { onSubmit: z.object({ role: z.string('Pick a role'), ok: z.literal(true, 'Tick it'), day: z.string('Pick a day'), city: z.string('Pick a city'), langs: z.array(z.string()).min(1, 'One at least') }).loose() as any },
    onSubmit: async ({ value }) => { await wait(400); W.sent = value },
  })
  const err = (f: any) => ({ invalid: f.state.meta.isTouched && !f.state.meta.isValid, message: f.state.meta.errors.map((e: any) => e?.message ?? e).join(', ') })
  return (
    <form noValidate className="mx-auto grid max-w-3xl grid-cols-2 gap-4 p-6" onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); form.handleSubmit() }}>
      <form.Field name="name" validators={{ onChange: ({ value }) => (!value ? 'A name is required' : value.length < 3 ? 'At least 3 letters' : undefined) }}>{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput value={f.state.value} onBlur={f.handleBlur} onValueChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="user" validators={{ onChangeAsyncDebounceMs: 300, onChangeAsync: async ({ value }) => { await wait(300); return value === 'taken' ? 'That is taken' : undefined } }}>{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>User</GlassFieldLabel><GlassInput value={f.state.value} onBlur={f.handleBlur} onChange={(e: any) => f.handleChange(e.target.value)} /><GlassFieldHint>{f.state.meta.isValidating ? 'Looking' : 'Your handle'}</GlassFieldHint><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="role">{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>Role</GlassFieldLabel><GlassSelect label="" aria-label="Role" options={o} value={f.state.value} onValueChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="city">{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox options={o} value={f.state.value} onBlur={f.handleBlur} onValueChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="day">{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker value={f.state.value} onValueChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="n">{(f) => <GlassField name={f.name}><GlassFieldLabel>Count</GlassFieldLabel><GlassNumberInput value={f.state.value} onBlur={f.handleBlur} onValueChange={f.handleChange} /></GlassField>}</form.Field>
      <form.Field name="langs">{(f) => <GlassField name={f.name} invalid={err(f).invalid}><GlassFieldLabel>Langs</GlassFieldLabel><GlassMultiSelect options={o} value={f.state.value} onValueChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="plan">{(f) => <RadioGroup label="Plan" options={o} value={f.state.value} onChange={f.handleChange} />}</form.Field>
      <form.Field name="ok">{(f) => <GlassField name={f.name} invalid={err(f).invalid}><Checkbox label="I agree" checked={f.state.value} onChange={f.handleChange} /><GlassFieldError>{err(f).message}</GlassFieldError></GlassField>}</form.Field>
      <form.Field name="people" mode="array">{(f) => <div className="col-span-2 flex flex-col gap-2">{f.state.value.map((_, i) => <form.Field key={i} name={`people[${i}].name`}>{(s) => <div className="flex gap-2"><GlassInput aria-label={`person ${i}`} value={s.state.value} onValueChange={s.handleChange} /><GlassButton onClick={() => f.removeValue(i)}>Remove {i}</GlassButton></div>}</form.Field>)}<GlassButton onClick={() => f.pushValue({ name: '' })}>Add person</GlassButton></div>}</form.Field>
      <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting]}>{([can, busy]) => <GlassButton type="submit" disabled={!can}>{busy ? 'Saving' : 'Save'}</GlassButton>}</form.Subscribe>
      <GlassButton type="button" onClick={() => form.reset()}>Reset</GlassButton>
    </form>
  )
}

/** Formik as its docs: a text field of one's own by useField ({...field}), as={GlassInput}, helpers.setValue, validateOnBlur. */
const Text = ({ label, ...props }: any) => { const [field, meta] = useField(props); return <GlassField name={props.name} invalid={!!(meta.touched && meta.error)}><GlassFieldLabel>{label}</GlassFieldLabel><GlassInput {...field} {...props} /><GlassFieldError>{meta.touched ? meta.error : undefined}</GlassFieldError></GlassField> }
const Own = ({ name, children }: any) => { const [field, meta, h] = useField(name); return <GlassField name={name} invalid={!!(meta.touched && meta.error)}><GlassFieldLabel>{name}</GlassFieldLabel>{children(field, h)}<GlassFieldError>{meta.touched ? meta.error : undefined}</GlassFieldError></GlassField> }
export function Fk() {
  return (
    <Formik initialValues={{ first: '', email: '', bio: '', pass: '', nat: 'a', role: null as any, day: null as any, tags: [] as string[], news: false }} validationSchema={Yup.object({ first: Yup.string().max(5, 'Five at most').required('Required'), email: Yup.string().email('No address').required('Required'), role: Yup.string().nullable().required('Pick one'), day: Yup.string().nullable().required('Pick a day'), tags: Yup.array().min(1, 'One tag') })} onSubmit={async (v, a) => { await wait(400); W.sent = v; a.setSubmitting(false) }}>
      {(f) => { W.fk = f.values; return <Form noValidate className="mx-auto grid max-w-3xl grid-cols-2 gap-4 p-6">
        <Text label="First" name="first" />
        <Text label="Email" name="email" type="email" />
        <Field name="bio" as={GlassTextarea} aria-label="Bio" />
        <Field name="pass" as={GlassPasswordInput} aria-label="Pass" />
        <Field name="nat" as={GlassNativeSelect} aria-label="Nat" options={o} />
        <Own name="role">{(x: any, h: any) => <GlassSelect label="" aria-label="Role" options={o} value={x.value} onValueChange={h.setValue} />}</Own>
        <Own name="day">{(x: any, h: any) => <GlassDatePicker value={x.value} onValueChange={h.setValue} />}</Own>
        <Own name="tags">{(x: any, h: any) => <GlassTagsInput value={x.value} onValueChange={h.setValue} />}</Own>
        <Checkbox label="News" name="news" checked={f.values.news} onChange={(v) => f.setFieldValue('news', v)} />
        <GlassButton type="submit" disabled={f.isSubmitting}>Save</GlassButton><GlassButton type="reset">Reset</GlassButton>
      </Form> }}
    </Formik>
  )
}

/** Everything that holds a list, fed from a frozen store (Redux Toolkit), a proxy's snapshot (valtio) and mobx. */
const init = { tags: ['x'], many: ['a'], rows: [{ value: '1', label: 'One' }, { value: '2', label: 'Two' }, { value: '3', label: 'Three' }], table: [{ id: '1', name: 'Ann', n: 3 }, { id: '2', name: 'Bob', n: 1 }, { id: '3', name: 'Cid', n: 2 }], picked: [] as string[], sort: [] as any[], cols: [{ value: 'todo', label: 'To do' }, { value: 'done', label: 'Done' }], cards: [{ value: 'c1', label: 'Card one', column: 'todo' }, { value: 'c2', label: 'Card two', column: 'todo' }, { value: 'c3', label: 'Card three', column: 'done' }], tree: [{ value: 'f', label: 'Folder', children: [{ value: 'g', label: 'File' }] }], exp: [] as string[], leaf: null as any, events: [{ value: 'e', label: 'Stand up', start: '2026-10-16T09:00', end: '2026-10-16T10:00' }], open: ['x'], sel: ['a'], range: null as any, text: '', on: false, vol: 40, name: 'Mina' }
const slice = createSlice({ name: 's', initialState: init, reducers: { put: (s, { payload: [k, v] }: any) => { (s as any)[k] = v } } })
const store = configureStore({ reducer: slice.reducer })
const cols: any = [{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'n', header: 'N', sortable: true }]
function Lists({ s, put }: { s: any; put: (k: string) => (v: any) => void }) {
  W.s = s
  return (
    <div className="grid grid-cols-2 items-start gap-4 p-6">
      <GlassInput aria-label="text" value={s.text} onValueChange={put('text')} />
      <GlassTagsInput aria-label="tags" value={s.tags} onValueChange={put('tags')} />
      <GlassMultiSelect aria-label="many" options={o} value={s.many} onValueChange={put('many')} />
      <GlassListbox aria-label="sel" multiple options={o} value={s.sel} onValueChange={put('sel')} />
      <GlassDateRangePicker aria-label="range" value={s.range} onValueChange={put('range')} />
      <Switch label="on" checked={s.on} onChange={put('on')} /><RangeSlider label="vol" value={s.vol} onChange={put('vol')} />
      <GlassSortableList aria-label="rows" items={s.rows} onItemsChange={put('rows')} />
      <GlassDataTable aria-label="table" columns={cols} data={s.table} filterable selectable selected={s.picked} onSelectedChange={put('picked')} sort={s.sort} onSortChange={put('sort')} />
      <GlassKanban aria-label="board" columns={s.cols} cards={s.cards} onCardsChange={put('cards')} className="col-span-2 h-72" />
      <GlassTreeView aria-label="tree" items={s.tree} expanded={s.exp} onExpandedChange={put('exp')} value={s.leaf} onValueChange={put('leaf')} onMove={() => {}} />
      <GlassLineChart aria-label="chart" data={s.table} x="name" series={[{ key: 'n', label: 'N' }] as any} className="h-40" {...({} as any)} />
      <GlassEventCalendar aria-label="cal" events={s.events} onEventsChange={put('events')} defaultDate="2026-10-16" className="col-span-2 h-96" {...({} as any)} />
      <GlassAccordion value={s.open} onValueChange={put('open')}><GlassAccordionItem value="x"><GlassAccordionTrigger>More</GlassAccordionTrigger><GlassAccordionContent>In it</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="y"><GlassAccordionTrigger>Less</GlassAccordionTrigger><GlassAccordionContent>In y</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
    </div>
  )
}
function RIn() { const s = useSelector((x: any) => x), d = useDispatch(); return <Lists s={s} put={(k) => (v) => d(slice.actions.put([k, v]))} /> }
export const Rtk = () => <Provider store={store}><RIn /></Provider>
const px: any = proxy(structuredClone(init))
export const Valtio = () => { const s = useSnapshot(px); return <Lists s={s} put={(k) => (v) => { px[k] = v }} /> }
class Store { constructor() { Object.assign(this, structuredClone(init)); makeAutoObservable(this, {}, { autoBind: true }) } put(k: string, v: any) { (this as any)[k] = v } }
const mob: any = new Store()
export const Mobx = observer(() => { const s: any = {}; for (const k of Object.keys(init)) s[k] = mob[k]; return <Lists s={s} put={(k) => (v) => mob.put(k, v)} /> })
