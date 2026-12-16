import * as React from 'react'
import { Controller, useForm, useFieldArray } from 'react-hook-form'
import { z } from 'zod'
import { AlertCircleIcon, Add01Icon, Archive02Icon, Copy01Icon, Delete02Icon, Download01Icon, Image01Icon, MoreHorizontalIcon, PackageIcon, PencilEdit01Icon, PrinterIcon, Search01Icon, TruckDeliveryIcon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAreaChart, GlassBarChart, GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassMenuCheckboxItem, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { I, lang, pic, t, wait } from './shared'

const eur = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' })
type Order = { id: string; who: string; mail: string; placed: string; total: number; state: 'paid' | 'open' | 'sent' | 'back'; items: number; city: string }
const names = ['Ayşe Yıldırım', 'Mina Okafor', 'Giorgi Beridze', 'Hollis Grant', 'Inès Moreau', 'Tomás Rey', 'Şükrü Gökçeoğlu', 'Li Na', 'Çağla Öz', 'Bartholomew Featherstonehaugh']
const orders: Order[] = Array.from({ length: 34 }, (_, i) => ({ id: `${10421 - i}`, who: names[i % 10], mail: `kunde${i}@example.com`, placed: `2026-${i < 24 ? '12' : '11'}-${String(24 - (i % 24)).padStart(2, '0')}`, total: Math.round((37 + ((i * 7919) % 4000) / 7) * 100) / 100, state: (['paid', 'open', 'sent', 'back'] as const)[(i * 3) % 4], items: 1 + (i % 5), city: ['İzmir', 'Lisbon', 'Tbilisi', 'Berlin'][i % 4] }))
const states = { paid: { tone: 'green', label: t('Paid', 'Ödendi') }, open: { tone: 'orange', label: t('Awaiting payment', 'Ödeme bekleniyor') }, sent: { tone: 'blue', label: t('Shipped', 'Kargoya verildi') }, back: { tone: 'red', label: t('Returned', 'İade edildi') } } as const

/** zod for react-hook-form. */
const zodResolver = (schema: z.ZodType<any>) => async (values: any) => {
  const r = await schema.safeParseAsync(values)
  if (r.success) return { values: r.data, errors: {} }
  const errors: any = {}
  for (const i of r.error.issues) { let at = errors; i.path.forEach((k, n) => { if (n === i.path.length - 1) at[k] ??= { type: i.code, message: i.message }; else at = at[k] ??= {} }) }
  return { values: {}, errors }
}

function Orders() {
  const [data, setData] = React.useState(orders)
  const [only, setOnly] = React.useState<string[]>([])
  const [span, setSpan] = React.useState<[string, string] | null>(null)
  const [chosen, setChosen] = React.useState<string[]>([])
  const [open, setOpen] = React.useState<Order | null>(null)
  const [density, setDensity] = React.useState('default')
  const [ask] = React.useState(() => createConfirm())
  const shown = data.filter((o) => (!only.length || only.includes(o.state)) && (!span || (o.placed >= span[0] && o.placed <= span[1])))
  const columns = React.useMemo<GlassDataTableColumn<Order>[]>(() => [
    { accessor: 'id', header: t('Order', 'Sipariş'), sortable: true, cell: (o) => <GlassContextMenu><GlassContextMenuTrigger asChild><button className="font-medium underline-offset-4 hover:underline" onClick={() => setOpen(o)}>#{o.id}</button></GlassContextMenuTrigger><GlassContextMenuContent aria-label={`#${o.id}`}><GlassMenuItem onSelect={() => setOpen(o)}>{t('Open', 'Aç')}</GlassMenuItem><GlassMenuItem onSelect={() => toast.success(t('Copied', 'Kopyalandı'))}>{t('Copy number', 'Numarayı kopyala')}</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => setData((d) => d.filter((x) => x.id !== o.id))}>{t('Delete', 'Sil')}</GlassMenuItem></GlassContextMenuContent></GlassContextMenu> },
    { accessor: 'who', header: t('Customer', 'Müşteri'), sortable: true },
    { accessor: 'state', header: t('State', 'Durum'), sortable: true, cell: (o) => <GlassStatusDot tone={states[o.state].tone} label={states[o.state].label} showLabel /> },
    { accessor: 'placed', header: t('Placed', 'Tarih'), sortable: true, hideable: true },
    { accessor: 'city', header: t('City', 'Şehir'), hideable: true },
    { accessor: 'total', header: t('Total', 'Tutar'), sortable: true, align: 'end', cell: (o) => eur.format(o.total) },
  ], [])
  const mark = (ids: string[], state: Order['state']) => setData((d) => d.map((o) => (ids.includes(o.id) ? { ...o, state } : o)))
  return (
    <div className="grid gap-6">
      <GlassStatGroup aria-label={t('This week', 'Bu hafta')} columns={4}>
        <GlassStat label={t('Revenue', 'Ciro')} value={18240} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} change={0.12} chart={<GlassSparkline data={[3, 5, 4, 8, 7, 9]} className="h-8 w-24" />} />
        <GlassStat label={t('Orders', 'Sipariş')} value={shown.length} change={-0.04} />
        <GlassStat label={t('Returns', 'İade')} value={0.031} format={{ style: 'percent', maximumFractionDigits: 1 }} change={0.01} goodWhen="down" />
        <GlassStat label={t('Basket', 'Sepet ortalaması')} value={64.2} format={{ style: 'currency', currency: 'EUR' }} />
      </GlassStatGroup>
      <div className="flex flex-wrap items-center gap-3">
        <GlassChipGroup aria-label={t('State', 'Durum')} size="lg">
          {Object.entries(states).map(([k, s]) => <GlassChip key={k} dot tone={s.tone} pressed={only.includes(k)} onPressedChange={(on) => setOnly((o) => (on ? [...o, k] : o.filter((x) => x !== k)))}>{s.label}</GlassChip>)}
        </GlassChipGroup>
        <GlassDateRangePicker aria-label={t('Period', 'Dönem')} value={span} onValueChange={setSpan} max="2026-12-25" presets={[{ label: t('Last 7 days', 'Son 7 gün'), value: () => ['2026-12-18', '2026-12-24'] }, { label: t('November', 'Kasım'), value: () => ['2026-11-01', '2026-11-30'] }]} />
      </div>
      <GlassDataTable aria-label={t('Orders', 'Siparişler')} columns={columns} data={shown} filterable selectable resizable stickyColumn density={density as any} pageSize={10} selected={chosen} onSelectedChange={setChosen} locale={lang}
        toolbar={<GlassNativeSelect aria-label={t('Rows', 'Satırlar')} className="w-36" value={density} onValueChange={(v) => setDensity(v!)} options={[{ value: 'compact', label: t('Compact', 'Sıkışık') }, { value: 'default', label: t('Normal', 'Normal') }, { value: 'relaxed', label: t('Relaxed', 'Ferah') }]} />}
        detail={(o) => <GlassDescriptionList variant="bare" columns={2}><GlassDescriptionItem label={t('Email', 'E-posta')} copy>{o.mail}</GlassDescriptionItem><GlassDescriptionItem label={t('Items', 'Ürün')}>{o.items}</GlassDescriptionItem></GlassDescriptionList>}
        selectionActions={(ids, clear) => <>
          <GlassButtonGroupItem onClick={() => { mark(ids, 'sent'); clear(); toast.success(t(`${ids.length} orders shipped`, `${ids.length} sipariş kargoya verildi`)) }}>{t('Ship', 'Kargoya ver')}</GlassButtonGroupItem>
          <GlassButtonGroupItem onClick={async () => { if (await ask()) { setData((d) => d.filter((o) => !ids.includes(o.id))); clear() } }}>{t('Delete', 'Sil')}</GlassButtonGroupItem>
        </>}
        empty={<GlassEmptyState size="sm" kind="search" title={t('No orders here', 'Burada sipariş yok')} actions={<GlassEmptyStateAction onClick={() => { setOnly([]); setSpan(null) }}>{t('Clear the filters', 'Filtreleri temizle')}</GlassEmptyStateAction>} />} />
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>{t('Delete these orders?', 'Bu siparişler silinsin mi?')}</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">{t('Delete', 'Sil')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet side="end" open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <GlassSheetContent>
          <GlassSheetTitle>{t('Order', 'Sipariş')} #{open?.id}</GlassSheetTitle>
          <GlassSheetBody>{open && <div className="grid gap-5">
            <GlassAlert tone="orange" title={t('Address looks wrong', 'Adres hatalı görünüyor')} actions={<GlassAlertAction onClick={() => toast(t('Asked', 'Soruldu'))}>{t('Ask the customer', 'Müşteriye sor')}</GlassAlertAction>}>{t('The post code belongs to another city.', 'Posta kodu başka bir şehre ait.')}</GlassAlert>
            <GlassTable density="compact" aria-label={t('Items', 'Ürünler')}><GlassTableHeader><GlassTableRow><GlassTableHead>{t('Item', 'Ürün')}</GlassTableHead><GlassTableHead numeric>{t('Qty', 'Adet')}</GlassTableHead><GlassTableHead numeric>{t('Price', 'Fiyat')}</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{Array.from({ length: open.items }, (_, i) => <GlassTableRow key={i}><GlassTableCell>{['Linen shirt', 'Wool socks', 'Canvas tote', 'Mug', 'Poster'][i]}</GlassTableCell><GlassTableCell numeric>{i + 1}</GlassTableCell><GlassTableCell numeric>{eur.format(19 + i)}</GlassTableCell></GlassTableRow>)}</GlassTableBody><GlassTableFooter><GlassTableRow><GlassTableCell>{t('Total', 'Toplam')}</GlassTableCell><GlassTableCell /><GlassTableCell numeric>{eur.format(open.total)}</GlassTableCell></GlassTableRow></GlassTableFooter></GlassTable>
            <GlassField><GlassFieldLabel>{t('Note to the packer', 'Paketleyene not')}</GlassFieldLabel><GlassTextarea rows={2} className="w-full" /></GlassField>
          </div>}</GlassSheetBody>
          <GlassSheetFooter><GlassSheetClose>{t('Close', 'Kapat')}</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => open && mark([open.id], 'sent')}>{t('Mark as shipped', 'Kargolandı')}</GlassSheetClose></GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}

const product = z.object({
  title: z.string().min(3, t('At least three letters.', 'En az üç harf.')), about: z.string().min(1, t('Describe it.', 'Açıklama yazın.')),
  price: z.number({ error: t('Give a price.', 'Fiyat yazın.') }).positive(t('More than zero.', 'Sıfırdan büyük.')), was: z.number().nullable(), vendor: z.string({ error: t('Choose a vendor.', 'Tedarikçi seçin.') }),
  shelves: z.array(z.string()).min(1, t('At least one collection.', 'En az bir koleksiyon.')), tags: z.array(z.string()).max(6), state: z.string(), from: z.string().nullable(), taxed: z.boolean(),
  variants: z.array(z.object({ name: z.string().min(1, t('Name it.', 'Ad verin.')), color: z.string(), size: z.string().nullable(), stock: z.number().nullable(), price: z.number().nullable() })),
})
function Product() {
  const [pics, setPics] = React.useState([210, 20, 120, 300].map((h, i) => ({ value: `p${i}`, label: t('Picture', 'Resim') + ' ' + (i + 1), h })))
  const [look, setLook] = React.useState(false)
  const f = useForm<any>({ resolver: zodResolver(product), defaultValues: { title: t('Linen shirt', 'Keten gömlek'), about: '<p>Washed <strong>linen</strong>.</p>', price: 79, was: null, vendor: null, shelves: ['summer'], tags: ['linen'], state: 'draft', from: null, taxed: true, variants: [{ name: 'Sand S', color: '#e0c9a6', size: 's', stock: 12, price: 79 }, { name: 'Ink M', color: '#23304a', size: 'm', stock: 0, price: 79 }] } })
  const { fields, append, remove } = useFieldArray({ control: f.control, name: 'variants' })
  const [chosen, setChosen] = React.useState<string[]>([])
  const e = f.formState.errors as any
  const save = f.handleSubmit(async () => { await wait(1200); toast.success(t('Product saved', 'Ürün kaydedildi')) }, () => toast.error(t('Some fields need you', 'Bazı alanlar eksik')))
  const F = ({ name, label, hint, children }: any) => null
  return (
    <form onSubmit={save} noValidate className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid min-w-0 gap-6">
        <GlassPanel className="grid gap-5 rounded-3xl p-5">
          <GlassField invalid={!!e.title}><GlassFieldLabel>{t('Title', 'Başlık')}</GlassFieldLabel><GlassInput {...f.register('title')} className="w-full" /><GlassFieldError match>{e.title?.message}</GlassFieldError></GlassField>
          <Controller control={f.control} name="about" render={({ field }) => <GlassField invalid={!!e.about}><GlassFieldLabel>{t('Description', 'Açıklama')}</GlassFieldLabel><GlassRichTextEditor value={field.value} onValueChange={field.onChange} onBlur={field.onBlur} maxLength={400} rows={4} /><GlassFieldError match>{e.about?.message}</GlassFieldError></GlassField>} />
        </GlassPanel>
        <GlassPanel className="grid gap-4 rounded-3xl p-5">
          <h2 className="font-semibold">{t('Pictures', 'Resimler')}</h2>
          <GlassSortableList layout="grid" variant="bare" aria-label={t('Pictures', 'Resimler')} items={pics} onItemsChange={(n) => setPics(n as any)} listClassName="grid-cols-2 sm:grid-cols-4 gap-3" itemClassName="aspect-square rounded-2xl overflow-hidden p-0" renderItem={(p: any, i) => <div className="relative size-full"><img src={pic(p.h)} alt={p.label} className="size-full object-cover" draggable={false} />{i === 0 && <span className="absolute top-2 left-2"><GlassChip size="sm" tone="blue">{t('Cover', 'Kapak')}</GlassChip></span>}</div>} />
          <GlassFileUpload accept="image/*" multiple maxFiles={4} size="sm" className="w-full" hint={t('PNG or JPG, up to 5 MB', 'PNG ya da JPG, en çok 5 MB')} upload={async (_f, { onProgress }) => { for (let i = 1; i < 9; i++) { await wait(150); onProgress(i / 8) } return 'ok' }} onUploaded={(_, file) => setPics((p) => [...p, { value: file.name + p.length, label: file.name, h: 60 }])} />
        </GlassPanel>
        <GlassPanel className="grid gap-4 rounded-3xl p-5">
          <div className="flex items-center justify-between"><h2 className="font-semibold">{t('Variants', 'Varyantlar')}</h2><GlassButton size="sm" type="button" icon={<I i={Add01Icon} />} iconPosition="start" onClick={() => append({ name: '', color: '#888888', size: null, stock: 0, price: f.getValues('price') })}>{t('Add variant', 'Varyant ekle')}</GlassButton></div>
          <GlassTable variant="bare" density="relaxed" aria-label={t('Variants', 'Varyantlar')} stack>
            <GlassTableHeader><GlassTableRow><GlassTableHead><Checkbox size="sm" label="" checked={chosen.length === fields.length && fields.length > 0} onChange={(on) => setChosen(on ? fields.map((x) => x.id) : [])} /></GlassTableHead><GlassTableHead>{t('Name', 'Ad')}</GlassTableHead><GlassTableHead>{t('Colour', 'Renk')}</GlassTableHead><GlassTableHead>{t('Size', 'Beden')}</GlassTableHead><GlassTableHead numeric>{t('Stock', 'Stok')}</GlassTableHead><GlassTableHead /></GlassTableRow></GlassTableHeader>
            <GlassTableBody>{fields.map((v, i) => <GlassTableRow key={v.id} selected={chosen.includes(v.id)}>
              <GlassTableCell><Checkbox size="sm" label="" checked={chosen.includes(v.id)} onChange={(on) => setChosen((c) => (on ? [...c, v.id] : c.filter((x) => x !== v.id)))} /></GlassTableCell>
              <GlassTableCell label={t('Name', 'Ad')}><GlassField invalid={!!e.variants?.[i]?.name}><GlassInput size="sm" aria-label={t('Name', 'Ad')} {...f.register(`variants.${i}.name`)} className="w-36" /><GlassFieldError match>{e.variants?.[i]?.name?.message}</GlassFieldError></GlassField></GlassTableCell>
              <GlassTableCell label={t('Colour', 'Renk')}><Controller control={f.control} name={`variants.${i}.color`} render={({ field }) => <GlassColorPicker size="sm" showValue={false} alpha={false} aria-label={t('Colour', 'Renk')} value={field.value} onValueChange={field.onChange} />} /></GlassTableCell>
              <GlassTableCell label={t('Size', 'Beden')}><Controller control={f.control} name={`variants.${i}.size`} render={({ field }) => <GlassNativeSelect size="sm" className="w-24" aria-label={t('Size', 'Beden')} placeholder="–" value={field.value} onValueChange={field.onChange} options={['s', 'm', 'l', 'xl'].map((x) => ({ value: x, label: x.toUpperCase() }))} />} /></GlassTableCell>
              <GlassTableCell numeric label={t('Stock', 'Stok')}><Controller control={f.control} name={`variants.${i}.stock`} render={({ field }) => <GlassNumberInput size="sm" min={0} aria-label={t('Stock', 'Stok')} value={field.value} onValueChange={field.onChange} className="w-28" />} /></GlassTableCell>
              <GlassTableCell><GlassPopconfirm asChild title={t('Delete this variant?', 'Varyant silinsin mi?')} confirmLabel={t('Delete', 'Sil')} cancelLabel={t('Cancel', 'Vazgeç')} tone="red" onConfirm={() => remove(i)}><button type="button" aria-label={t('Delete', 'Sil')} className="grid size-8 place-items-center"><I i={Delete02Icon} /></button></GlassPopconfirm></GlassTableCell>
            </GlassTableRow>)}</GlassTableBody>
          </GlassTable>
        </GlassPanel>
      </div>
      <div className="grid min-w-0 content-start gap-6">
        <GlassPanel className="grid gap-5 rounded-3xl p-5">
          <Controller control={f.control} name="state" render={({ field }) => <RadioGroup label={t('Status', 'Durum')} value={field.value} onChange={field.onChange} options={[{ value: 'draft', label: t('Draft', 'Taslak') }, { value: 'live', label: t('On sale', 'Satışta'), description: t('Everybody sees it', 'Herkes görür') }]} />} />
          <Controller control={f.control} name="from" render={({ field }) => <GlassField><GlassFieldLabel optional={t('Optional', 'İsteğe bağlı')}>{t('On sale from', 'Satış başlangıcı')}</GlassFieldLabel><GlassDatePicker withTime value={field.value} onValueChange={field.onChange} className="w-full" /></GlassField>} />
        </GlassPanel>
        <GlassPanel className="grid gap-5 rounded-3xl p-5">
          <GlassFieldRow>
            <Controller control={f.control} name="price" render={({ field }) => <GlassField invalid={!!e.price}><GlassFieldLabel>{t('Price', 'Fiyat')}</GlassFieldLabel><GlassNumberInput layout="stacked" value={field.value} onValueChange={field.onChange} step={0.5} format={{ style: 'currency', currency: 'EUR' }} className="w-full" /><GlassFieldError match>{e.price?.message}</GlassFieldError></GlassField>} />
            <Controller control={f.control} name="was" render={({ field }) => <GlassField><GlassFieldLabel>{t('Before', 'Eski fiyat')}</GlassFieldLabel><GlassNumberInput layout="stacked" value={field.value} onValueChange={field.onChange} format={{ style: 'currency', currency: 'EUR' }} className="w-full" /></GlassField>} />
          </GlassFieldRow>
          <Controller control={f.control} name="taxed" render={({ field }) => <GlassField orientation="horizontal"><GlassFieldLabel>{t('Price includes tax', 'Fiyata KDV dâhil')}</GlassFieldLabel><Switch label="" checked={field.value} onChange={field.onChange} /></GlassField>} />
        </GlassPanel>
        <GlassPanel className="grid gap-5 rounded-3xl p-5">
          <Controller control={f.control} name="vendor" render={({ field }) => <GlassField invalid={!!e.vendor}><GlassFieldLabel>{t('Vendor', 'Tedarikçi')}</GlassFieldLabel><GlassCombobox value={field.value} onValueChange={field.onChange} allowCustom loadOptions={async (q) => { await wait(400); return ['Atölye Işık', 'Norte Têxtil', 'Tiflis Wool', 'Kuzey Dokuma'].filter((x) => x.toLowerCase().includes(q.toLowerCase())).map((x) => ({ value: x, label: x })) }} placeholder={t('Find a vendor', 'Tedarikçi bulun')} className="w-full" /><GlassFieldError match>{e.vendor?.message}</GlassFieldError></GlassField>} />
          <Controller control={f.control} name="shelves" render={({ field }) => <GlassField invalid={!!e.shelves}><GlassFieldLabel>{t('Collections', 'Koleksiyonlar')}</GlassFieldLabel><GlassMultiSelect value={field.value} onValueChange={field.onChange} options={[{ value: 'summer', label: t('Summer', 'Yaz') }, { value: 'men', label: t('Men', 'Erkek') }, { value: 'women', label: t('Women', 'Kadın') }, { value: 'sale', label: t('Sale', 'İndirim') }]} className="w-full" /><GlassFieldError match>{e.shelves?.message}</GlassFieldError></GlassField>} />
          <Controller control={f.control} name="tags" render={({ field }) => <GlassField><GlassFieldLabel>{t('Tags', 'Etiketler')}</GlassFieldLabel><GlassTagsInput value={field.value} onValueChange={field.onChange} max={6} className="w-full" /></GlassField>} />
        </GlassPanel>
        <div className="flex gap-2"><GlassButton type="button" onClick={() => setLook(true)}>{t('Preview', 'Önizle')}</GlassButton><GlassButton type="submit" material="tinted" className="flex-1 bg-blue-600 text-white" disabled={f.formState.isSubmitting}>{f.formState.isSubmitting ? t('Saving', 'Kaydediliyor') : t('Save product', 'Ürünü kaydet')}</GlassButton></div>
      </div>
      <GlassFloatingWindow title={t('Preview', 'Önizleme')} icon={<I i={Image01Icon} />} open={look} onOpenChange={setLook}><div className="grid gap-3"><img src={pic(pics[0]?.h ?? 0)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" /><p className="font-semibold">{f.watch('title')}</p><GlassRichText html={f.watch('about')} /><p>{eur.format(f.watch('price') ?? 0)}</p></div></GlassFloatingWindow>
      <GlassActionBar className="lg:col-span-2" count={chosen.length} onClear={() => setChosen([])} selectedLabel={(n) => t(`${n} selected`, `${n} seçili`)}>
        <GlassToolbarButton priority={1} label={t('Restock', 'Stok ekle')} icon={<I i={PackageIcon} />} onSelect={() => fields.forEach((v, i) => chosen.includes(v.id) && f.setValue(`variants.${i}.stock`, 50, { shouldDirty: true }))} />
        <GlassToolbarMenu label={t('Price', 'Fiyat')} icon={<I i={PencilEdit01Icon} />}><GlassMenuItem onSelect={() => toast('-10%')}>{t('10% off', '%10 indir')}</GlassMenuItem><GlassMenuItem onSelect={() => toast('-20%')}>{t('20% off', '%20 indir')}</GlassMenuItem></GlassToolbarMenu>
        <GlassToolbarButton destructive label={t('Delete', 'Sil')} icon={<I i={Delete02Icon} />} onSelect={() => { remove(fields.flatMap((v, i) => (chosen.includes(v.id) ? [i] : []))); setChosen([]) }} />
      </GlassActionBar>
    </form>
  )
}

function Stock() {
  const [mark, setMark] = React.useState<string | null>('area')
  const [at, setAt] = React.useState<number | null>(null)
  const [stacked, setStacked] = React.useState(true)
  const days = Array.from({ length: 30 }, (_, i) => ({ day: `2026-11-${String(i + 1).padStart(2, '0')}`, in: 20 + ((i * 37) % 50), out: 10 + ((i * 53) % 40), back: (i * 7) % 9 }))
  const series = [{ key: 'in', label: t('Received', 'Gelen') }, { key: 'out', label: t('Sold', 'Satılan') }, { key: 'back', label: t('Returned', 'İade'), tone: 'red' as const }]
  const C = mark === 'bar' ? GlassBarChart : GlassAreaChart
  return (
    <div className="grid gap-6">
      <GlassToolbar aria-label={t('Chart', 'Grafik')}>
        <GlassToolbarToggleGroup priority={2} label={t('Kind', 'Tür')} value={mark} onValueChange={(v) => v && setMark(v as string)} deselectable={false}><GlassToolbarToggle value="area" label={t('Area', 'Alan')} showLabel /><GlassToolbarToggle value="bar" label={t('Bars', 'Çubuk')} showLabel /></GlassToolbarToggleGroup>
        <GlassToolbarToggle priority={1} label={t('Stacked', 'Üst üste')} showLabel pressed={stacked} onPressedChange={setStacked} />
        <GlassToolbarGroup label={t('File', 'Dosya')}><GlassToolbarButton label={t('Download', 'İndir')} icon={<I i={Download01Icon} />} onSelect={() => toast.promise(wait(1500), { loading: t('Preparing', 'Hazırlanıyor'), success: t('Downloaded', 'İndirildi'), error: 'x' })} /><GlassToolbarButton label={t('Print', 'Yazdır')} icon={<I i={PrinterIcon} />} onSelect={() => {}} /></GlassToolbarGroup>
      </GlassToolbar>
      <GlassPanel className="rounded-3xl p-5"><C aria-label={t('Stock in and out', 'Stok hareketi')} data={days} x="day" series={series} stacked={stacked} active={at} onActiveChange={setAt} totalLabel={t('All', 'Toplam')} /></GlassPanel>
      <div className="grid gap-6 md:grid-cols-2">
        <GlassPanel className="rounded-3xl p-5"><GlassDonutChart aria-label={t('Stock by warehouse', 'Depolara göre stok')} data={[{ label: 'İzmir', value: 1240 }, { label: 'Lisbon', value: 610 }, { label: t('On the way from the supplier', 'Tedarikçiden yolda olan'), value: 320 }]} totalLabel={t('Total', 'Toplam')} /></GlassPanel>
        <GlassPanel className="grid content-start gap-4 rounded-3xl p-5"><GlassBarChart horizontal aria-label={t('Best sellers', 'Çok satanlar')} data={[{ n: t('Linen shirt', 'Keten gömlek'), v: 412 }, { n: t('Hand-knitted wool socks', 'El örgüsü yün çorap'), v: 260 }, { n: 'Tote', v: 120 }]} x="n" series={[{ key: 'v' }]} height={160} /><Progress label={t('Warehouse İzmir', 'İzmir deposu')} value={81} /><Progress label={t('Counting', 'Sayım sürüyor')} indeterminate /></GlassPanel>
      </div>
    </div>
  )
}

function Coupons() {
  const [rows, setRows] = React.useState([{ id: 'YAZ20', off: 20, used: 312, max: 500 }, { id: 'WELCOME', off: 10, used: 1280, max: null as number | null }, { id: 'KARGO', off: 0, used: 40, max: 40 }])
  const [off, setOff] = React.useState(15)
  const [picked, setPicked] = React.useState<string[]>([])
  const [code, setCode] = React.useState('')
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0">
        <GlassTable stack>
          <GlassTableHeader><GlassTableRow><GlassTableHead /><GlassTableHead>{t('Code', 'Kod')}</GlassTableHead><GlassTableHead numeric>{t('Off', 'İndirim')}</GlassTableHead><GlassTableHead numeric>{t('Used', 'Kullanım')}</GlassTableHead><GlassTableHead /></GlassTableRow></GlassTableHeader>
          <GlassTableBody>{rows.map((r) => <GlassTableRow key={r.id} selected={picked.includes(r.id)}><GlassTableCell><Checkbox label="" size="sm" checked={picked.includes(r.id)} onChange={(on) => setPicked((p) => (on ? [...p, r.id] : p.filter((x) => x !== r.id)))} /></GlassTableCell><GlassTableCell label={t('Code', 'Kod')}><GlassCopyButton variant="text" value={r.id}>{r.id}</GlassCopyButton></GlassTableCell><GlassTableCell numeric label={t('Off', 'İndirim')}>{r.off}%</GlassTableCell><GlassTableCell numeric label={t('Used', 'Kullanım')}>{r.used}{r.max ? ` / ${r.max}` : ''}</GlassTableCell><GlassTableCell>
            <GlassDropdownMenu><GlassDropdownMenuTrigger aria-label={t('More', 'Diğer')} className="h-8 w-8 px-0"><I i={MoreHorizontalIcon} /></GlassDropdownMenuTrigger><GlassDropdownMenuContent align="end"><GlassDropdownMenuItem onSelect={() => setRows((x) => [...x, { ...r, id: r.id + '2', used: 0 }])}>{t('Duplicate', 'Çoğalt')}</GlassDropdownMenuItem><GlassDropdownMenuItem destructive onSelect={() => setRows((x) => x.filter((y) => y.id !== r.id))}>{t('End now', 'Hemen bitir')}</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
          </GlassTableCell></GlassTableRow>)}</GlassTableBody>
        </GlassTable>
        <GlassActionBar count={picked.length} onClear={() => setPicked([])} selectedLabel={(n) => t(`${n} selected`, `${n} seçili`)}><GlassToolbarButton label={t('Archive', 'Arşivle')} icon={<I i={Archive02Icon} />} onSelect={() => { setRows((x) => x.filter((y) => !picked.includes(y.id))); setPicked([]) }} /></GlassActionBar>
      </div>
      <GlassPanel className="grid content-start gap-5 rounded-3xl p-5">
        <h2 className="font-semibold">{t('New coupon', 'Yeni kupon')}</h2>
        <GlassField><GlassFieldLabel>{t('Code', 'Kod')}</GlassFieldLabel><GlassInputGroup className="w-full"><GlassInputGroupInput value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="YAZ20" /><GlassInputGroupButton onClick={() => setCode('BAHAR' + off)}>{t('Generate', 'Üret')}</GlassInputGroupButton></GlassInputGroup></GlassField>
        <RangeSlider label={t('Discount', 'İndirim oranı')} min={5} max={70} step={5} value={off} onChange={setOff} format={(v) => `${v}%`} />
        <GlassField><GlassFieldLabel>{t('Valid', 'Geçerlilik')}</GlassFieldLabel><GlassDateRangePicker className="w-full" min="2026-12-25" /></GlassField>
        <GlassFieldRow><GlassField><GlassFieldLabel>{t('From', 'Başlangıç')}</GlassFieldLabel><GlassTimePicker className="w-full" step={30} /></GlassField><GlassField><GlassFieldLabel>{t('To', 'Bitiş')}</GlassFieldLabel><GlassTimePicker className="w-full" step={30} /></GlassField></GlassFieldRow>
        <GlassActionButton material="tinted" className="w-full bg-blue-600 text-white" pendingLabel={t('Creating', 'Oluşturuluyor')} successLabel={t('Created', 'Oluşturuldu')} errorLabel={t('Give it a code first', 'Önce kod yazın')} resetAfter={1500} onAction={async () => { await wait(900); if (!code) throw new Error('no'); setRows((x) => [{ id: code, off, used: 0, max: null }, ...x]) }}>{t('Create coupon', 'Kupon oluştur')}</GlassActionButton>
      </GlassPanel>
    </div>
  )
}

const need = t('This is needed.', 'Bu alan gerekli.')
const setup = z.object({ name: z.string().min(1, need), legal: z.string().min(1, need), mail: z.email(t('A whole email address.', 'Tam bir e-posta adresi.')), phone: z.string().nullable(), site: z.string(), about: z.string().max(200), currency: z.string({ error: need }), zone: z.string({ error: need }), vat: z.string().regex(/^\d{10}$/, t('Ten digits.', 'On rakam.')), rate: z.number({ error: need }).max(40), secret: z.string().min(8, t('Eight letters or more.', 'En az sekiz karakter.')) }).loose()
function Settings() {
  const f = useForm<any>({ resolver: zodResolver(setup), mode: 'onTouched', defaultValues: { name: 'Kuzey', legal: '', mail: 'hello@', phone: '', site: 'kuzey.shop', about: '', lang: lang, currency: 'EUR', zone: null, unit: 'kg', street: '', no: '', post: '', city: null, country: 'tr', vat: '', rate: 20, included: true, reduced: null, free: 50, flat: 4.9, days: 3, carriers: [], pickup: false, open: '09:00', close: '18:00', holiday: null, cards: true, wire: false, cash: false, due: 14, prefix: 'KZ-', brand: '#1e6ef4', theme: 'auto', corner: 12, orderMail: true, stockMail: true, news: 'weekly', low: 5, team: [], secret: '', terms: '', hold: 24, keep: true } })
  const [ok, setOk] = React.useState(f.getValues())
  const e = f.formState.errors as any, dirty = Object.keys(f.formState.dirtyFields).length
  const T = (n: string, label: string, p: any = {}) => <GlassField invalid={!!e[n]}><GlassFieldLabel optional={p.optional}>{label}</GlassFieldLabel><GlassInput {...f.register(n)} type={p.type} inputMode={p.inputMode} className="w-full" />{p.hint && <GlassFieldHint>{p.hint}</GlassFieldHint>}<GlassFieldError match>{e[n]?.message}</GlassFieldError></GlassField>
  const C = (n: string, label: string, draw: (field: any) => React.ReactNode, p: any = {}) => <Controller control={f.control} name={n} render={({ field }) => <GlassField orientation={p.row ? 'horizontal' : 'vertical'} invalid={!!e[n]}><GlassFieldLabel>{label}</GlassFieldLabel>{draw({ value: field.value, onValueChange: field.onChange, onBlur: field.onBlur, ref: field.ref })}{p.hint && <GlassFieldHint>{p.hint}</GlassFieldHint>}<GlassFieldError match>{e[n]?.message}</GlassFieldError></GlassField>} />
  const S = (n: string, label: string, hint?: string) => <Controller control={f.control} name={n} render={({ field }) => <GlassField orientation="horizontal"><GlassFieldLabel>{label}</GlassFieldLabel><Switch label="" checked={field.value} onChange={field.onChange} />{hint && <GlassFieldHint>{hint}</GlassFieldHint>}</GlassField>} />
  const B = ({ title, children }: any) => null
  const box = (title: string, ...kids: React.ReactNode[]) => <GlassPanel className="grid gap-5 rounded-3xl p-5"><h2 className="scroll-mt-24 text-lg font-semibold">{title}</h2>{kids.map((k, i) => <React.Fragment key={i}>{k}</React.Fragment>)}</GlassPanel>
  const save = f.handleSubmit(async (v) => { await wait(1000); setOk(v); f.reset(v); toast.success(t('Settings saved', 'Ayarlar kaydedildi')) })
  const eurf = { style: 'currency', currency: 'EUR' } as const
  return (
    <div className="flex gap-10">
      <GlassTableOfContents from="#setup" levels={React.useMemo(() => [2], [])} className="top-24 w-52 max-lg:hidden" label={t('Settings', 'Ayarlar')} hash={false} />
      <form id="setup" onSubmit={save} noValidate className="grid min-w-0 flex-1 gap-6">
        <GlassTableOfContents variant="pill" from="#setup" levels={React.useMemo(() => [2], [])} className="top-20 lg:hidden" label={t('Settings', 'Ayarlar')} hash={false} />
        {box(t('Shop', 'Mağaza'),
          <GlassFieldRow>{T('name', t('Name', 'Ad'))}{T('legal', t('Legal name', 'Ticari unvan'))}</GlassFieldRow>, <GlassFieldRow>{T('mail', t('Email', 'E-posta'), { type: 'email' })}{C('phone', t('Phone', 'Telefon'), (p) => <GlassPhoneInput {...p} defaultCountry="TR" className="w-full" />)}</GlassFieldRow>,
          <GlassField><GlassFieldLabel>{t('Address of the site', 'Site adresi')}</GlassFieldLabel><GlassInputGroup className="w-full"><GlassInputGroupText>https://</GlassInputGroupText><GlassInputGroupInput {...f.register('site')} /></GlassInputGroup></GlassField>,
          <GlassField invalid={!!e.about}><GlassFieldLabel>{t('About', 'Hakkında')}</GlassFieldLabel><GlassTextarea {...f.register('about')} rows={3} className="w-full" /><GlassFieldError match>{e.about?.message}</GlassFieldError></GlassField>)}
        {box(t('Region', 'Bölge'),
          <GlassFieldRow>{C('lang', t('Language', 'Dil'), (p) => <GlassNativeSelect {...p} className="w-full" options={[{ value: 'en', label: 'English' }, { value: 'tr', label: 'Türkçe' }]} />)}{C('currency', t('Currency', 'Para birimi'), (p) => <GlassSelect {...p} className="w-full" options={[{ value: 'EUR', label: 'Euro' }, { value: 'TRY', label: 'Türk lirası' }, { value: 'USD', label: 'US dollar' }]} />)}</GlassFieldRow>,
          C('zone', t('Time zone', 'Saat dilimi'), (p) => <GlassCombobox {...p} className="w-full" options={['Europe/Istanbul', 'Europe/Lisbon', 'Asia/Tbilisi', 'Europe/Berlin'].map((x) => ({ value: x, label: x }))} />, { hint: t('Orders are dated by it.', 'Siparişler buna göre tarihlenir.') }),
          C('unit', t('Weights in', 'Ağırlık birimi'), (p) => <GlassTabs aria-label={t('Weights in', 'Ağırlık birimi')} value={p.value} onValueChange={p.onValueChange} options={[{ value: 'kg', label: 'kg' }, { value: 'lb', label: 'lb' }]} />, { row: true }))}
        {box(t('Address', 'Adres'), T('street', t('Street', 'Sokak')), <GlassFieldRow>{T('no', t('Number', 'No'))}{T('post', t('Post code', 'Posta kodu'), { inputMode: 'numeric' })}</GlassFieldRow>, C('city', t('City', 'Şehir'), (p) => <GlassCombobox {...p} className="w-full" options={['İzmir', 'İstanbul', 'Ankara', 'Iğdır'].map((x) => ({ value: x, label: x }))} />))}
        {box(t('Tax', 'Vergi'), <GlassFieldRow>{T('vat', t('Tax number', 'Vergi no'), { inputMode: 'numeric', hint: t('Ten digits', 'On rakam') })}{C('rate', t('Rate', 'Oran'), (p) => <GlassNumberInput {...p} min={0} className="w-full" />)}</GlassFieldRow>, S('included', t('Prices include tax', 'Fiyatlara KDV dâhil')))}
        {box(t('Delivery', 'Teslimat'),
          <GlassFieldRow>{C('free', t('Free from', 'Ücretsiz kargo alt sınırı'), (p) => <GlassNumberInput {...p} format={eurf} className="w-full" />)}{C('flat', t('Otherwise', 'Kargo ücreti'), (p) => <GlassNumberInput {...p} step={0.1} format={eurf} className="w-full" />)}</GlassFieldRow>,
          C('carriers', t('Carriers', 'Kargo firmaları'), (p) => <GlassMultiSelect {...p} selectAll className="w-full" options={['DHL', 'UPS', 'Yurtiçi', 'PTT', 'Aras'].map((x) => ({ value: x, label: x }))} />),
          <Controller control={f.control} name="days" render={({ field }) => <RangeSlider label={t('Days on the way', 'Teslimat süresi (gün)')} min={1} max={14} value={field.value} onChange={field.onChange} />} />, S('pickup', t('Pick up in the shop', 'Mağazadan teslim'), t('Customers choose a time.', 'Müşteri saat seçer.')),
          <GlassFieldRow>{C('open', t('Opens', 'Açılış'), (p) => <GlassTimePicker {...p} step={15} className="w-full" />)}{C('close', t('Closes', 'Kapanış'), (p) => <GlassTimePicker {...p} step={15} className="w-full" />)}</GlassFieldRow>,
          C('holiday', t('Closed for holidays', 'Tatil'), (p) => <GlassDateRangePicker {...p} nights={false} className="w-full" />))}
        {box(t('Payment', 'Ödeme'),
          <GlassFieldset><GlassFieldsetLegend>{t('Customers can pay by', 'Ödeme yolları')}</GlassFieldsetLegend>{[['cards', t('Card', 'Kart')], ['wire', t('Bank transfer', 'Havale')], ['cash', t('Cash on delivery', 'Kapıda ödeme')]].map(([n, l]) => <Controller key={n} control={f.control} name={n} render={({ field }) => <Checkbox label={l} checked={field.value} onChange={field.onChange} />} />)}</GlassFieldset>,
          <GlassFieldRow>{C('due', t('Invoice due after (days)', 'Fatura vadesi (gün)'), (p) => <GlassNumberInput {...p} min={0} layout="stacked" className="w-full" />)}{T('prefix', t('Order prefix', 'Sipariş ön eki'))}</GlassFieldRow>)}
        {box(t('Look', 'Görünüm'), C('brand', t('Brand colour', 'Marka rengi'), (p) => <GlassColorPicker {...p} alpha={false} />, { row: true }), <Controller control={f.control} name="theme" render={({ field }) => <RadioGroup direction="horizontal" label={t('Theme', 'Tema')} value={field.value} onChange={field.onChange} options={[{ value: 'auto', label: t('System', 'Sistem') }, { value: 'light', label: t('Light', 'Açık') }, { value: 'dark', label: t('Dark', 'Koyu') }]} />} />)}
        {box(t('Notices', 'Bildirimler'), S('orderMail', t('An email for each order', 'Her siparişte e-posta')), S('stockMail', t('An email when stock runs low', 'Stok azalınca e-posta')), C('low', t('Low means', 'Az stok sınırı'), (p) => <GlassNumberInput {...p} min={1} />, { row: true }), C('team', t('Who gets them', 'Kime'), (p) => <GlassTagsInput {...p} validate={(x) => (x.includes('@') ? null : t('An email address', 'E-posta adresi'))} className="w-full" />))}
        {box(t('Safety', 'Güvenlik'), C('secret', t('API password', 'API parolası'), (p) => <GlassPasswordInput {...p} strength className="w-full" />), S('keep', t('Keep carts of guests', 'Misafir sepetlerini sakla')))}
        <GlassActionBar open={dirty > 0} count={dirty} selectedLabel={(n) => t(`${n} changes not saved`, `${n} değişiklik kaydedilmedi`)}><GlassToolbarButton label={t('Discard', 'Vazgeç')} showLabel onSelect={() => f.reset(ok)} /><GlassToolbarButton priority={1} label={t('Save', 'Kaydet')} showLabel onSelect={() => void save()} /></GlassActionBar>
      </form>
    </div>
  )
}

export default function Shop() {
  const [at, setAt] = React.useState(new URLSearchParams(location.search).get('at') ?? 'orders')
  const [dark, setDark] = React.useState(document.documentElement.dataset.theme === 'dark')
  React.useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const places = [['orders', t('Orders', 'Siparişler')], ['product', t('Product', 'Ürün')], ['stock', t('Stock', 'Stok')], ['coupons', t('Coupons', 'Kuponlar')], ['settings', t('Settings', 'Ayarlar')]].map(([value, label]) => ({ value, label }))
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-black/10 bg-background px-4 dark:border-white/10">
        <span className="font-semibold">Kuzey</span>
        <GlassMenubar aria-label={t('Shop', 'Mağaza')} menuLabel={t('Menu', 'Menü')} className="min-w-0 flex-1">
          <GlassMenubarMenu><GlassMenubarTrigger>{t('Shop', 'Mağaza')}</GlassMenubarTrigger><GlassMenubarContent>
            <GlassMenuItem shortcut="mod+shift+p" onSelect={() => setAt('product')}>{t('New product', 'Yeni ürün')} <GlassMenuShortcut /></GlassMenuItem>
            <GlassMenuSub><GlassMenuSubTrigger>{t('Export', 'Dışa aktar')}</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => toast('CSV')}>CSV</GlassMenuItem><GlassMenuItem onSelect={() => toast('PDF')}>PDF</GlassMenuItem></GlassMenuSubContent></GlassMenuSub>
          </GlassMenubarContent></GlassMenubarMenu>
          <GlassMenubarMenu><GlassMenubarTrigger>{t('View', 'Görünüm')}</GlassMenubarTrigger><GlassMenubarContent>
            <GlassMenuCheckboxItem value="dark" checked={dark} onCheckedChange={setDark}>{t('Dark', 'Koyu')}</GlassMenuCheckboxItem><GlassMenuSeparator />
            <GlassMenuRadioGroup value={at} onValueChange={(v: any) => setAt(v)}>{places.map((p) => <GlassMenuRadioItem key={p.value} value={p.value}>{p.label}</GlassMenuRadioItem>)}</GlassMenuRadioGroup>
          </GlassMenubarContent></GlassMenubarMenu>
        </GlassMenubar>
        <GlassSearch label={t('Search', 'Ara')} placeholder={t('Search', 'Ara')} className="w-64 max-md:hidden" layers={[{ value: 'orders', label: t('Orders', 'Siparişler'), icon: <I i={PackageIcon} />, items: orders.slice(0, 12).map((o) => ({ value: o.id, label: `#${o.id}`, description: o.who })) }, { value: 'people', label: t('Customers', 'Müşteriler'), icon: <I i={UserIcon} />, items: names.map((n) => ({ value: n, label: n })) }]} onAction={(i) => { setAt('orders'); toast(i.label) }} />
        <GlassTooltip><GlassTooltipTrigger className="w-12 px-0!" size="lg" aria-label={t('Deliveries', 'Kargolar')}><I i={TruckDeliveryIcon} /></GlassTooltipTrigger><GlassTooltipContent>{t('Deliveries', 'Kargolar')}</GlassTooltipContent></GlassTooltip>
      </header>
      <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <div className="-mx-4 overflow-x-auto px-4 py-1"><GlassTabs aria-label={t('Section', 'Bölüm')} value={at} onValueChange={setAt} options={places} /></div>
        {at === 'orders' ? <Orders /> : at === 'product' ? <Product /> : at === 'stock' ? <Stock /> : at === 'coupons' ? <Coupons /> : <Settings />}
      </main>
      <GlassToaster />
    </div>
  )
}
