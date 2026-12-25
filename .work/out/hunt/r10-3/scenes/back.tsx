import { useMemo, useRef, useState } from 'react'
import { Add01Icon, Building03Icon, CreditCardIcon, Delete02Icon, Download01Icon, Invoice01Icon, MoreHorizontalIcon, Notification01Icon, PencilEdit01Icon, UserGroupIcon, UserIcon } from '@hugeicons/core-free-icons'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { I, log, wait } from './shared'

type Member = { id: string; name: string; mail: string; plan: string; state: 'active' | 'trial' | 'late'; since: string; fee: number; city: string }
const names = ['Ayşe Yıldırım', 'Mina Okafor', 'Giorgi Beridze', 'Hollis Grant', 'Inès Moreau', 'Tomás Rey', 'Li Na', 'Çağla Öz', 'Bartholomew Featherstonehaugh', 'Sana Malik', 'Olu Adeyemi']
const first: Member[] = Array.from({ length: 42 }, (_, i) => ({ id: 'c' + i, name: names[i % 11] + (i > 10 ? ' ' + (1 + Math.floor(i / 11)) : ''), mail: `m${i}@example.com`, plan: ['Day', 'Month', 'Year'][i % 3], state: (['active', 'trial', 'active', 'late'] as const)[i % 4], since: `2026-${String(1 + (i % 12)).padStart(2, '0')}-1${i % 10}`, fee: 20 + ((i * 37) % 180), city: ['Porto', 'Tbilisi', 'Bergen'][i % 3] }))
const TONE = { active: ['green', 'Active'], trial: ['blue', 'On trial'], late: ['orange', 'Late'] } as const
const fields: GlassFilterField<Member>[] = [{ id: 'name', label: 'Name', type: 'text' }, { id: 'plan', label: 'Plan', type: 'options', options: ['Day', 'Month', 'Year'].map((v) => ({ value: v, label: v })) }, { id: 'state', label: 'State', type: 'options', options: Object.entries(TONE).map(([value, [, label]]) => ({ value, label })) }, { id: 'fee', label: 'Fee', type: 'number' }, { id: 'since', label: 'Since', type: 'date' }]

const F = ({ name, label, hint, children, error }: any) => <GlassField name={name}><GlassFieldLabel>{label}</GlassFieldLabel>{children}{hint && <GlassFieldHint>{hint}</GlassFieldHint>}{error && <GlassFieldError match="valueMissing">{error}</GlassFieldError>}</GlassField>

function Everything({ open, setOpen, add }: { open: boolean; setOpen: (o: boolean) => void; add: (v: any) => void }) {
  const [step, setStep] = useState('who')
  return <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>New Member</GlassDialogTitle><GlassDialogDescription>All of it can be changed later.</GlassDialogDescription>
    <GlassForm className="flex min-h-0 flex-col gap-4" onSubmit={async (v: any) => { log('submit', v); await wait(600); if (v.email === 'taken@example.com') return { email: 'That address has an account.' }; add(v); setOpen(false) }}>
      <div className="-mx-2 flex min-h-0 flex-col gap-5 overflow-y-auto px-2 py-1">
        <GlassFieldRow><F name="full" label="Name" error="Give a name."><GlassInput required className="w-full" /></F><F name="email" label="Email" error="Give an address."><GlassInput type="email" required className="w-full" /></F></GlassFieldRow>
        <GlassFieldRow><F name="phone" label="Phone"><GlassPhoneInput defaultCountry="PT" className="w-full" /></F><F name="pass" label="Password"><GlassPasswordInput strength className="w-full" /></F></GlassFieldRow>
        <GlassFieldRow><F name="plan" label="Plan"><GlassCombobox className="w-full" options={['Day', 'Month', 'Year'].map((v) => ({ value: v, label: v }))} /></F><F name="rooms" label="Rooms"><GlassMultiSelect className="w-full" options={['Pool', 'Gym', 'Sauna', 'Court', 'Studio'].map((v) => ({ value: v, label: v }))} /></F></GlassFieldRow>
        <GlassFieldRow><F name="born" label="Born"><GlassDatePicker className="w-full" max="2026-12-25" /></F><F name="stay" label="Pause"><GlassDateRangePicker className="w-full" /></F></GlassFieldRow>
        <GlassFieldRow><F name="time" label="Comes at"><GlassTimePicker className="w-full" /></F><F name="fee" label="Fee"><GlassNumberInput className="w-full" defaultValue={40} min={0} format={{ style: 'currency', currency: 'EUR' }} /></F></GlassFieldRow>
        <F name="tags" label="Tags"><GlassTagsInput className="w-full" suggestions={['early', 'family', 'student']} /></F>
        <F name="color" label="Colour"><GlassColorPicker defaultValue="#0088ff" /></F>
        <F name="gender" label="Coach"><GlassSelect label="Coach" className="w-full" options={['Ana', 'Kofi', 'Yuki'].map((v) => ({ value: v, label: v }))} /></F>
        <GlassField name="way"><GlassFieldLabel>Pays by</GlassFieldLabel><RadioGroup label={null as any} direction="row" options={[{ value: 'card', label: 'Card' }, { value: 'bank', label: 'Bank' }]} value="card" onChange={(v: string) => log('way', v)} /></GlassField>
        <GlassField name="kind"><GlassFieldLabel>Locker</GlassFieldLabel><GlassChoiceCardGroup defaultValue="s" className="grid-cols-2"><GlassChoiceCard value="s" title="Small" description="A bag" /><GlassChoiceCard value="l" title="Large" description="A bag and a board" /></GlassChoiceCardGroup></GlassField>
        <GlassField name="level"><GlassFieldLabel>Level</GlassFieldLabel><RangeSlider label={null as any} value={40} /></GlassField>
        <GlassField name="score"><GlassFieldLabel>Rating</GlassFieldLabel><GlassRating /></GlassField>
        <GlassField name="code"><GlassFieldLabel>Card number</GlassFieldLabel><GlassOtpInput groups={[3, 3]} /></GlassField>
        <F name="note" label="Note"><GlassTextarea rows={3} className="w-full" /></F>
        <F name="letter" label="Letter"><GlassRichTextEditor rows={3} className="w-full" /></F>
        <F name="papers" label="Papers"><GlassFileUpload multiple hint="Up to 5 MB" className="w-full" /></F>
        <GlassField name="sign"><GlassFieldLabel>Signature</GlassFieldLabel><GlassSignaturePad /></GlassField>
        <GlassField name="news"><Switch label="Sends news" checked /></GlassField>
        <GlassField name="terms"><Checkbox required label="Has read the rules" checked={false} /><GlassFieldError match="valueMissing">Needed.</GlassFieldError></GlassField>
      </div>
      <GlassFormMessage failed="That did not work." />
      <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit pendingLabel="Adding" successLabel="Added">Add</GlassFormSubmit></GlassDialogFooter>
    </GlassForm></GlassDialogContent></GlassDialog>
}

export default function Back() {
  const [rows, setRows] = useState(first), [filters, setFilters] = useState<GlassFilter[]>([]), [picked, setPicked] = useState<string[]>([]), [add, setAdd] = useState(false), [bulk, setBulk] = useState(false), [one, setOne] = useState<Member | null>(null), [place, setPlace] = useState('Members'), [tab, setTab] = useState('facts'), [move, setMove] = useState(false), [step, setStep] = useState('from')
  const [ask] = useState(() => createConfirm())
  const shown = useMemo(() => applyFilters(rows, filters, fields), [rows, filters])
  const drop = (ids: string[]) => { const was = rows; setRows((r) => r.filter((x) => !ids.includes(x.id))); setPicked((p) => p.filter((x) => !ids.includes(x))); log('drop', ids); toast(`${ids.length} removed`, { action: { label: 'Undo', onAction: () => setRows(was) } }) }
  const columns = useMemo<GlassDataTableColumn<Member>[]>(() => [
    { accessor: 'name', header: 'Name', sortable: true, cell: (m) => <button className="flex items-center gap-2 font-medium" onClick={() => setOne(m)}><GlassAvatar name={m.name} size="xs" aria-hidden />{m.name}</button> },
    { accessor: 'plan', header: 'Plan', sortable: true, hideable: true, cell: (m) => <GlassNativeSelect size="sm" variant="soft" aria-label={`Plan of ${m.name}`} value={m.plan} onValueChange={(plan) => setRows((r) => r.map((x) => (x.id === m.id ? { ...x, plan: plan! } : x)))} options={['Day', 'Month', 'Year'].map((v) => ({ value: v, label: v }))} /> },
    { accessor: 'state', header: 'State', sortable: true, hideable: true, cell: (m) => <GlassStatusDot tone={TONE[m.state][0]} label={TONE[m.state][1]} showLabel /> },
    { accessor: 'since', header: 'Since', sortable: true, hideable: true },
    { accessor: 'fee', header: 'Fee', sortable: true, align: 'end', cell: (m) => `€${m.fee}` },
    { accessor: 'id', header: '', align: 'end', cell: (m) => <span className="flex justify-end gap-1"><GlassPopconfirm asChild align="end" tone="red" title={`Remove ${m.name}?`} confirmLabel="Remove" cancelLabel="Keep" pendingLabel="Removing" onConfirm={async () => { await wait(500); drop([m.id]) }}><GlassSoftButton variant="bare" iconOnly aria-label={`Remove ${m.name}`}>{I(Delete02Icon)}</GlassSoftButton></GlassPopconfirm><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton variant="bare" iconOnly aria-label={`More for ${m.name}`}>{I(MoreHorizontalIcon)}</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => setOne(m)}>{I(PencilEdit01Icon)}Open</GlassMenuItem><GlassMenuItem onSelect={() => { setPicked([m.id]); setBulk(true) }}>Edit</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={async () => { if (await ask()) drop([m.id]) }}>{I(Delete02Icon)}Remove…</GlassMenuItem></GlassMenuContent></GlassMenu></span> },
  ], [rows])
  const go = (name: string) => ({ href: '#main', current: name === place, onClick: (e: React.MouseEvent) => (e.preventDefault(), setPlace(name)) })
  return (
    <div className="min-h-dvh bg-[#f5f5f7] pb-24 text-neutral-900 dark:bg-[#131416] dark:text-white">
      <GlassBanner tone="blue" dismissible action={<GlassBannerAction onClick={() => toast('Read')}>Read more</GlassBannerAction>}>The pool is shut on Sunday.</GlassBanner>
      <GlassNavbar skipTo="#main">
        <GlassNavbarBrand href="#main">Harbour Club</GlassNavbarBrand>
        <GlassNavigationMenu aria-label="Office">
          <GlassNavigationMenuItem><GlassNavigationMenuTrigger>People</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-80 sm:w-[27rem] sm:grid-cols-2">{([['Members', 'Who may come in', UserIcon], ['Coaches', 'Who teaches', UserGroupIcon], ['Companies', 'Who pays for many', Building03Icon]] as const).map(([n, d, i]) => <GlassNavigationMenuLink key={n} {...go(n)} icon={I(i)} description={d}>{n}</GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuTrigger>Money</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72">{([['Invoices', 'Open and paid', Invoice01Icon], ['Cards', 'What was charged', CreditCardIcon]] as const).map(([n, d, i]) => <GlassNavigationMenuLink key={n} {...go(n)} icon={I(i)} description={d}>{n}</GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuLink {...go('Reports')}>Reports</GlassNavigationMenuLink></GlassNavigationMenuItem>
        </GlassNavigationMenu>
        <GlassNavbarActions>
          <GlassMenu><GlassMenuTrigger asChild><GlassNavbarAction aria-label="News">{I(Notification01Icon)}</GlassNavbarAction></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem>Mina paid</GlassMenuItem><GlassMenuItem>Hollis is late</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setMove(true)}>All news…</GlassMenuItem></GlassMenuContent></GlassMenu>
          <GlassNavbarAction variant="solid" onClick={() => setAdd(true)}>New member</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-6">
        <GlassBreadcrumb><GlassBreadcrumbItem href="#main">Office</GlassBreadcrumbItem><GlassBreadcrumbItem>{place}</GlassBreadcrumbItem></GlassBreadcrumb>
        <h1 className="text-[28px] leading-9 font-semibold">{place}</h1>
        <GlassStatGroup aria-label="This month" columns={3}><GlassStat label="Members" value={rows.length} change={0.04} chart={<GlassSparkline data={[3, 4, 4, 6, 7]} className="h-8 w-20" />} /><GlassStat label="Fees" value={rows.reduce((a, r) => a + r.fee, 0)} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} change={-0.02} /><GlassStat label="Late" value={rows.filter((r) => r.state === 'late').length} change={0.1} goodWhen="down" /></GlassStatGroup>
        <div className="flex flex-wrap items-center gap-3"><GlassFilters size="lg" fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={rows.length} /><GlassTooltip><GlassTooltipTrigger asChild><GlassButton aria-label="Download" className="ms-auto w-10 px-0!" onClick={() => toast.promise(wait(1200), { loading: 'Writing the file', success: 'Downloaded', error: 'No' })} icon={I(Download01Icon)} /></GlassTooltipTrigger><GlassTooltipContent>Download</GlassTooltipContent></GlassTooltip><GlassButton onClick={() => { setStep('from'); setMove(true) }}>Import…</GlassButton><GlassButton material="tinted" className="bg-[#0088ff] text-white" icon={I(Add01Icon)} iconPosition="start" onClick={() => setAdd(true)}>Add</GlassButton></div>
        <GlassDataTable aria-label="Members" columns={columns} data={shown} rowId={(m) => m.id} filterable selectable selected={picked} onSelectedChange={setPicked} pageSize={10} detail={(m) => <GlassDescriptionList variant="bare" columns={2}><GlassDescriptionItem label="Email" copy>{m.mail}</GlassDescriptionItem><GlassDescriptionItem label="City">{m.city}</GlassDescriptionItem></GlassDescriptionList>} />
      </main>
      <GlassActionBar className="fixed inset-x-0 bottom-6 z-40" count={picked.length} onClear={() => setPicked([])}>
        <GlassToolbarButton priority={3} label="Edit" icon={I(PencilEdit01Icon)} onSelect={() => setBulk(true)} />
        <GlassToolbarMenu priority={2} label="State">{Object.entries(TONE).map(([k, [, l]]) => <GlassMenuItem key={k} onSelect={() => setRows((r) => r.map((x) => (picked.includes(x.id) ? { ...x, state: k as any } : x)))}>{l}</GlassMenuItem>)}</GlassToolbarMenu>
        <GlassToolbarButton label="Remove" icon={I(Delete02Icon)} onSelect={async () => { if (await ask()) drop(picked) }} />
      </GlassActionBar>
      <GlassSheet side="end" open={bulk} onOpenChange={setBulk}><GlassSheetContent><GlassSheetTitle>Edit {picked.length} {picked.length === 1 ? 'member' : 'members'}</GlassSheetTitle><GlassSheetDescription>What you leave empty stays as it is.</GlassSheetDescription><GlassSheetBody><div className="flex flex-col gap-5">
        <F name="plan" label="Plan"><GlassCombobox className="w-full" options={['Day', 'Month', 'Year'].map((v) => ({ value: v, label: v }))} /></F>
        <F name="from" label="From"><GlassDatePicker className="w-full" presets={[{ label: 'Today', value: (t: string) => t }]} /></F>
        <F name="coach" label="Coach"><GlassSelect label="Coach" className="w-full" options={['Ana', 'Kofi', 'Yuki', 'Nobody'].map((v) => ({ value: v, label: v }))} /></F>
        <F name="rooms" label="Rooms"><GlassMultiSelect className="w-full" options={['Pool', 'Gym', 'Sauna'].map((v) => ({ value: v, label: v }))} /></F>
        <F name="color" label="Colour"><GlassColorPicker defaultValue="#34c759" /></F>
        <F name="note" label="Note"><GlassTextarea rows={3} className="w-full" /></F>
        <div className="flex gap-2"><GlassPopconfirm tone="red" title="Empty their accounts?" confirmLabel="Empty" onConfirm={() => wait(500)}>Empty accounts</GlassPopconfirm><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuCheckboxItem value="a" checked onCheckedChange={() => {}}>Tell them</GlassMenuCheckboxItem><GlassMenuItem onSelect={async () => { if (await ask()) { drop(picked); setBulk(false) } }}>Remove…</GlassMenuItem></GlassMenuContent></GlassMenu></div>
      </div></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => { toast.success(`${picked.length} changed`); setPicked([]) }}>Save</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassSheet side="end" open={!!one} onOpenChange={(o) => !o && setOne(null)}><GlassSheetContent><GlassSheetTitle>{one && <GlassEditableText as="span" label="Name" value={one.name} onSave={async (t: string) => { await wait(400); setRows((r) => r.map((x) => (x.id === one.id ? { ...x, name: t } : x))); setOne({ ...one, name: t }) }} />}</GlassSheetTitle><GlassSheetBody>{one && <div className="flex flex-col gap-5"><GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'facts', label: 'Facts' }, { value: 'past', label: 'Past' }]} />{tab === 'facts' ? <GlassDescriptionList columns={1}><GlassDescriptionItem label="Email" copy>{one.mail}</GlassDescriptionItem><GlassDescriptionItem label="City"><GlassEditableText label="City" value={one.city} onValueChange={(city: string) => setOne({ ...one, city })} /></GlassDescriptionItem></GlassDescriptionList> : <GlassTimeline aria-label="Past" items={[{ id: 'a', title: 'Paid', time: '2026-12-01T09:00', tone: 'green' }, { id: 'b', title: 'Joined', time: one.since + 'T09:00' }]} />}<GlassButton onClick={() => { setAdd(true) }}>Copy to a new member</GlassButton></div>}</GlassSheetBody><GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <Everything open={add} setOpen={setAdd} add={(v) => { setRows((r) => [{ ...first[0], id: 'n' + r.length, name: v.full }, ...r]); toast.success('Added', { description: v.full }) }} />
      <GlassDialog open={move} onOpenChange={setMove}><GlassDialogContent className="max-w-xl"><GlassDialogTitle>Import Members</GlassDialogTitle>
        <GlassStepper aria-label="Import" value={step} onValueChange={setStep} steps={[{ value: 'from', label: 'File' }, { value: 'map', label: 'Columns' }, { value: 'go', label: 'Check' }]}>
          <GlassStepperPanel value="from"><GlassFileUpload className="w-full" hint="CSV" /></GlassStepperPanel>
          <GlassStepperPanel value="map"><div className="grid gap-3">{['Name', 'Email'].map((n) => <F key={n} label={n}><GlassCombobox className="w-full" defaultValue="A" options={['A', 'B', 'C'].map((v) => ({ value: v, label: 'Column ' + v }))} /></F>)}</div></GlassStepperPanel>
          <GlassStepperPanel value="go"><p>42 members will come in.</p></GlassStepperPanel>
          <div className="mt-5 flex justify-between gap-2"><GlassStepperPrevious>Back</GlassStepperPrevious><GlassStepperNext onClick={() => { if (step === 'go') { setMove(false); toast.success('Imported') } }}>Next</GlassStepperNext></div>
        </GlassStepper></GlassDialogContent></GlassDialog>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Remove them for good?</GlassDialogTitle><GlassDialogDescription>Their cards stop working at once.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Remove</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster side="bottom" align="end" />
    </div>
  )
}
