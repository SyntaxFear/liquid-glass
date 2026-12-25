// @ts-nocheck
import * as React from 'react'
import { useMemo, useState } from 'react'
import { Archive02Icon, BellOffIcon, Calendar03Icon, Delete02Icon, FolderOpenIcon, Folder01Icon, File01Icon, InboxIcon, LayoutGridIcon, ListIcon, MoreHorizontalIcon, Notification01Icon, PencilEdit02Icon, PlusSignIcon, Settings01Icon, Tag01Icon, UsersIcon, Moon02Icon, TextBoldIcon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { applyFilters, GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { I, lang, t, wait } from './shared'

const bar = createLoadingBar(), ask = createConfirm()
const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Ayşe Yılmaz']
const STATUS = [{ value: 'todo', label: t('To do', 'Yapılacak') }, { value: 'doing', label: t('Doing', 'Sürüyor'), limit: 3 }, { value: 'done', label: t('Done', 'Bitti') }]
const tone = { todo: 'neutral', doing: 'blue', done: 'green' }
const names = [t('Plan the spring launch', 'Bahar lansmanını planla'), t('Fix the login page', 'Giriş sayfasını düzelt'), t('Write to the printers', 'Matbaaya yaz'), t('New photos for the shop', 'Dükkân için yeni fotoğraflar'), t('Budget for next year', 'Gelecek yılın bütçesi'), t('Interview with the designer', 'Tasarımcıyla görüşme')]
const FIRST = Array.from({ length: 23 }, (_, i) => ({ id: 'T-' + (100 + i), value: 'T-' + (100 + i), label: names[i % 6] + (i > 5 ? ` ${1 + Math.floor(i / 6)}` : ''), column: ['todo', 'doing', 'done'][(i * 5) % 3], owner: people[i % 4], due: `2027-01-${String(1 + i).padStart(2, '0')}`, hours: (i * 7) % 24 }))
const day = (d: string) => new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d))

const tableLabels = lang === 'tr' ? { filter: 'Süz', clearFilter: 'Temizle', columns: 'Sütunlar', selectAll: 'Hepsini seç', select: 'Seç', selected: (n) => `${n} seçili`, clearSelection: 'Seçimi kaldır', detail: 'Ayrıntı', loading: 'Yükleniyor', empty: 'Görev yok', noMatch: 'Eşleşen yok', summary: (a, b, n) => `${a}–${b} / ${n}`, pages: 'Sayfalar', page: (p) => `Sayfa ${p}`, pageOf: (p, n) => `${p} / ${n}`, previous: 'Önceki', next: 'Sonraki' } : undefined

function Board({ cards, setCards, add }: any) {
  return <GlassKanban aria-label={t('Tasks', 'Görevler')} columns={STATUS} cards={cards} onCardsChange={setCards} onAdd={add} className="min-h-0 flex-1" empty={t('No cards', 'Kart yok')} addLabel={t('Add a card to', 'Kart ekle:')} handleLabel={t('Move', 'Taşı')} foldLabel={t('Fold', 'Katla')} unfoldLabel={t('Unfold', 'Aç')}
    renderCard={(c) => <div className="flex flex-col gap-2"><span>{c.label}</span><div className="flex items-center justify-between gap-2 text-[13px] opacity-70"><span>{day(c.due)}</span><GlassAvatar name={c.owner} size="sm" /></div></div>} />
}

function Table({ cards, setCards }: any) {
  const [filters, setFilters] = useState<any[]>([])
  const fields = useMemo(() => [{ id: 'label', label: t('Task', 'Görev') }, { id: 'column', label: t('Status', 'Durum'), type: 'options', options: STATUS.map(({ value, label }) => ({ value, label })) }, { id: 'hours', label: t('Hours', 'Saat'), type: 'number' }, { id: 'due', label: t('Due', 'Bitiş'), type: 'date' }], [])
  const shown = useMemo(() => applyFilters(cards, filters, fields), [cards, filters])
  const columns = useMemo(() => [
    { accessor: 'label', header: t('Task', 'Görev'), sortable: true },
    { accessor: 'column', header: t('Status', 'Durum'), sortable: true, cell: (r) => <GlassStatusDot tone={tone[r.column]} label={STATUS.find((s) => s.value === r.column).label} /> },
    { accessor: 'owner', header: t('Owner', 'Sorumlu'), hideable: true, cell: (r) => <span className="flex items-center gap-2"><GlassAvatar name={r.owner} size="sm" aria-hidden />{r.owner}</span> },
    { accessor: 'due', header: t('Due', 'Bitiş'), sortable: true, hideable: true, cell: (r) => day(r.due) },
    { accessor: 'hours', header: t('Hours', 'Saat'), sortable: true, align: 'end' },
  ], [])
  const remove = (ids, clear) => { const was = cards; setCards(cards.filter((c) => !ids.includes(c.id))); clear(); toast(t(`${ids.length} tasks deleted`, `${ids.length} görev silindi`), { action: { label: t('Undo', 'Geri al'), onAction: () => setCards(was) } }) }
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-1">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={cards.length} labels={lang === 'tr' ? { add: 'Süzgeç', filters: 'Süzgeçler', clear: 'Temizle', remove: 'Kaldır', and: 've', or: 'veya', all: 'Hepsi', any: 'Herhangi biri', yes: 'Evet', no: 'Hayır', value: 'Değer', from: 'Başlangıç', to: 'Bitiş', search: 'Ara', none: 'Yok', results: (n, m) => `${n} / ${m}`, operators: { contains: 'içerir', 'not-contains': 'içermez', 'starts-with': 'ile başlar', is: 'eşittir', 'is-not': 'eşit değil', over: 'üstünde', under: 'altında', before: 'önce', after: 'sonra', between: 'arasında', empty: 'boş', 'not-empty': 'dolu' } } : undefined} />
      <GlassDataTable aria-label={t('Tasks', 'Görevler')} columns={columns} data={shown} filterable selectable pageSize={10} stack labels={tableLabels} detail={(r) => <p className="p-2 text-sm">{t(`${r.owner} has ${r.hours} hours left on this.`, `${r.owner} için ${r.hours} saat kaldı.`)}</p>}
        toolbar={<GlassNativeSelect aria-label={t('Group', 'Grup')} options={[{ value: 'none', label: t('No groups', 'Grupsuz') }, { value: 'owner', label: t('By owner', 'Kişiye göre') }]} defaultValue="none" className="w-36" />}
        selectionActions={(ids, clear) => <><GlassButtonGroupItem reveal={t('Archive', 'Arşivle')} aria-label={t('Archive', 'Arşivle')} onClick={() => { toast.success(t('Archived', 'Arşivlendi')); clear() }}><I i={Archive02Icon} /></GlassButtonGroupItem><GlassButtonGroupItem reveal={t('Delete', 'Sil')} aria-label={t('Delete', 'Sil')} onClick={() => remove(ids, clear)}><I i={Delete02Icon} /></GlassButtonGroupItem></>} />
    </div>
  )
}

function Cal() {
  const [events, setEvents] = useState([{ value: 'a', label: t('Stand-up', 'Günlük toplantı'), start: '2027-01-12T09:00', end: '2027-01-12T09:30' }, { value: 'b', label: t('Review with the whole team', 'Tüm ekiple değerlendirme'), start: '2027-01-13T10:00', end: '2027-01-13T11:30', tone: 'green' }, { value: 'c', label: t('Yuki is away', 'Yuki izinde'), start: '2027-01-14', end: '2027-01-15', tone: 'orange' }])
  const [slot, setSlot] = useState<any>(null)
  return <>
    <GlassEventCalendar className="min-h-0 flex-1" defaultDate="2027-01-13" from="08:00" to="19:00" events={events} onEventsChange={setEvents} onCreate={(s) => { setSlot(s) }}
      renderEvent={(e) => <div className="flex flex-col gap-3"><b>{e.label}</b><GlassPopconfirm title={t('Delete this event?', 'Bu etkinlik silinsin mi?')} confirmLabel={t('Delete', 'Sil')} cancelLabel={t('Keep', 'Kalsın')} tone="red" asChild onConfirm={() => setEvents(events.filter((x) => x.value !== e.value))}><GlassSoftButton variant="destructive">{t('Delete', 'Sil')}</GlassSoftButton></GlassPopconfirm></div>}
      labels={lang === 'tr' ? { today: 'Bugün', previous: 'Önceki', next: 'Sonraki', view: 'Görünüm', day: 'Gün', week: 'Hafta', month: 'Ay', agenda: 'Liste', allDay: 'Tüm gün', newEvent: 'Yeni etkinlik', more: (n) => `${n} tane daha`, empty: 'Etkinlik yok' } : undefined} />
    <GlassDialog open={!!slot} onOpenChange={(o) => !o && setSlot(null)}>
      <GlassDialogContent>
        <form method="dialog" className="contents" onSubmit={(e) => { const name = new FormData(e.currentTarget).get('name') as string; setEvents([...events, { value: String(Date.now()), label: name, ...slot }]) }}>
          <GlassDialogTitle>{t('New event', 'Yeni etkinlik')}</GlassDialogTitle>
          <GlassField name="name"><GlassFieldLabel>{t('Name', 'Ad')}</GlassFieldLabel><GlassInput required className="w-full" clearLabel={t('Clear', 'Temizle')} /></GlassField>
          <GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose type="submit" variant="solid">{t('Add', 'Ekle')}</GlassDialogClose></GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  </>
}

function Overview() {
  const data = [3, 5, 4, 8, 7, 11, 9].map((n, i) => ({ d: `2027-01-0${i + 1}`, done: n, open: 14 - n }))
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-1">
      <GlassPanel className="p-4"><GlassStatGroup aria-label={t('This week', 'Bu hafta')}><GlassStat label={t('Done', 'Biten')} value={47} change={0.12} note={t('from last week', 'geçen haftaya göre')} upLabel={t('Up', 'Arttı')} downLabel={t('Down', 'Azaldı')} /><GlassStat label={t('Open', 'Açık')} value={12} change={-0.2} goodWhen="down" upLabel={t('Up', 'Arttı')} downLabel={t('Down', 'Azaldı')} /><GlassStat label={t('Hours', 'Saat')} value={312} chart={<GlassSparkline data={[3, 5, 4, 8, 6]} area />} /></GlassStatGroup></GlassPanel>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <GlassPanel className="p-4"><h2 className="mb-2 font-semibold">{t('Tasks by day', 'Güne göre görevler')}</h2><GlassLineChart aria-label={t('Tasks by day', 'Güne göre görevler')} data={data} x="d" series={[{ key: 'done', label: t('Done', 'Biten') }, { key: 'open', label: t('Open', 'Açık') }]} xLabel={t('Day', 'Gün')} /></GlassPanel>
        <GlassTreeView aria-label={t('Files', 'Dosyalar')} defaultExpanded={['plan']} defaultValue="notes" className="h-72" items={[{ value: 'plan', label: t('Spring launch', 'Bahar lansmanı'), icon: <I i={Folder01Icon} />, openIcon: <I i={FolderOpenIcon} />, children: [{ value: 'notes', label: t('Notes', 'Notlar'), icon: <I i={File01Icon} />, trailing: 3 }, { value: 'budget', label: t('Budget for the printers and the photographer', 'Matbaa ve fotoğrafçı için ayrılan bütçe'), icon: <I i={File01Icon} /> }] }, { value: 'old', label: t('Old things', 'Eskiler'), icon: <I i={Folder01Icon} />, children: [] }]} empty={t('Nothing in it', 'Boş')} />
      </div>
      <GlassPanel className="p-4"><Progress label={t('Launch', 'Lansman')} value={62} /></GlassPanel>
    </div>
  )
}

function Settings({ open, setOpen }: any) {
  const [tab, setTab] = useState('general'), [mail, setMail] = useState(true), [push, setPush] = useState(false), [color, setColor] = useState('#1e6ef4'), [lead, setLead] = useState<any>('Ana Beridze')
  return (
    <GlassDialog open={open} onOpenChange={setOpen}>
      <GlassDialogContent className="w-[min(36rem,calc(100%-2rem))]">
        <GlassDialogTitle>{t('Settings', 'Ayarlar')}</GlassDialogTitle>
        <GlassTabs aria-label={t('Settings', 'Ayarlar')} value={tab} onValueChange={setTab} options={[{ value: 'general', label: t('General', 'Genel') }, { value: 'news', label: t('Notifications', 'Bildirimler') }, { value: 'danger', label: t('Danger', 'Tehlikeli bölge') }]} />
        <div className="min-h-0 overflow-y-auto">
          {tab === 'general' && <div className="flex flex-col gap-5">
            <GlassField name="ws"><GlassFieldLabel>{t('Workspace', 'Çalışma alanı')}</GlassFieldLabel><GlassInput defaultValue="Harbour" className="w-full" clearLabel={t('Clear', 'Temizle')} /></GlassField>
            <GlassField orientation="horizontal"><GlassFieldLabel>{t('Colour', 'Renk')}</GlassFieldLabel><GlassColorPicker value={color} onValueChange={setColor} swatches={['#ff383c', '#34c759', '#1e6ef4']} /></GlassField>
            <GlassSelect label={t('Lead', 'Yönetici')} value={lead} onValueChange={setLead} options={people.map((p) => ({ value: p, label: p }))} className="w-full" />
            <GlassField name="about"><GlassFieldLabel>{t('What you do', 'Ne yapıyorsunuz')}</GlassFieldLabel><GlassTextarea rows={3} className="w-full" /></GlassField>
          </div>}
          {tab === 'news' && <div className="flex flex-col gap-5">
            <GlassField orientation="horizontal"><GlassFieldLabel>{t('By email', 'E-posta ile')}</GlassFieldLabel><GlassFieldHint>{t('Once a day, in the morning.', 'Günde bir kez, sabahları.')}</GlassFieldHint><Switch label="" checked={mail} onChange={setMail} /></GlassField>
            <GlassField orientation="horizontal"><GlassFieldLabel>{t('On this device', 'Bu cihazda')}</GlassFieldLabel><GlassFieldHint>{t('As it happens.', 'Anında.')}</GlassFieldHint><Switch label="" checked={push} onChange={setPush} /></GlassField>
          </div>}
          {tab === 'danger' && <GlassPopconfirm tone="red" title={t('Delete the workspace?', 'Çalışma alanı silinsin mi?')} description={t('Every board in it goes too.', 'İçindeki tüm panolar da gider.')} confirmLabel={t('Delete', 'Sil')} cancelLabel={t('Keep it', 'Kalsın')} onConfirm={() => wait(600)}>{t('Delete the workspace', 'Çalışma alanını sil')}</GlassPopconfirm>}
        </div>
        <GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose variant="solid" action={() => wait(600)} onClick={() => toast.success(t('Settings saved', 'Ayarlar kaydedildi'))}>{t('Save', 'Kaydet')}</GlassDialogClose></GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}

function NewTask({ open, setOpen, add }: any) {
  return (
    <GlassDialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
      <GlassDialogContent>
        <GlassDialogTitle>{t('New task', 'Yeni görev')}</GlassDialogTitle>
        <GlassForm onSubmit={async (v: any) => { await wait(500); add(v, open); setOpen(null) }} className="flex min-h-0 flex-col gap-4">
          <div className="flex min-h-0 flex-col gap-4 overflow-y-auto">
            <GlassField name="label"><GlassFieldLabel>{t('Task', 'Görev')}</GlassFieldLabel><GlassInput required className="w-full" clearLabel={t('Clear', 'Temizle')} /><GlassFieldError match="valueMissing">{t('Name the task.', 'Göreve ad verin.')}</GlassFieldError></GlassField>
            <GlassFieldRow><GlassField name="due"><GlassFieldLabel>{t('Due', 'Bitiş')}</GlassFieldLabel><GlassDatePicker className="w-full" chooseLabel={t('Choose a date', 'Tarih seçin')} todayLabel={t('Today', 'Bugün')} clearLabel={t('Clear', 'Temizle')} /></GlassField><GlassField name="owners"><GlassFieldLabel>{t('Owners', 'Sorumlular')}</GlassFieldLabel><GlassMultiSelect options={people.map((p) => ({ value: p, label: p }))} className="w-full" placeholder={t('Add people', 'Kişi ekle')} empty={t('No results', 'Sonuç yok')} /></GlassField></GlassFieldRow>
            <GlassField name="tags"><GlassFieldLabel>{t('Tags', 'Etiketler')}</GlassFieldLabel><GlassTagsInput defaultValue={['web']} className="w-full" placeholder={t('Add a tag', 'Etiket ekle')} /></GlassField>
          </div>
          <GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassFormSubmit size="lg" pendingLabel={t('Adding', 'Ekleniyor')} successLabel={t('Added', 'Eklendi')}>{t('Add', 'Ekle')}</GlassFormSubmit></GlassDialogFooter>
        </GlassForm>
      </GlassDialogContent>
    </GlassDialog>
  )
}

export default function Team() {
  const [at, setAt] = useState('board'), [cards, setCards] = useState(FIRST), [settings, setSettings] = useState(false), [fresh, setFresh] = useState<any>(null), [news, setNews] = useState([1, 2, 3]), [name, setName] = useState(t('Spring launch', 'Bahar lansmanı')), [recent, setRecent] = useState<string[]>([])
  const go = (v: string) => { setAt(v); bar.track(wait(500)) }
  const pages = [['overview', t('Overview', 'Genel bakış'), LayoutGridIcon], ['board', t('Board', 'Pano'), ListIcon], ['table', t('Tasks', 'Görevler'), InboxIcon], ['calendar', t('Calendar', 'Takvim'), Calendar03Icon]] as const
  const theme = () => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }
  return (
    <div className="bg-[#eef0f4] text-neutral-950 dark:bg-[#0c0d10] dark:text-white">
      <GlassTopLoadingBar controller={bar} label={t('Loading', 'Yükleniyor')} />
      <GlassSidebarProvider storageKey={null}>
        <GlassSidebar label={t('Sidebar', 'Kenar çubuğu')}>
          <GlassSidebarHeader>
            <GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton size="lg"><GlassAvatar name="Harbour" shape="rounded" aria-hidden /><span>Harbour</span></GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu>
          </GlassSidebarHeader>
          <GlassSidebarContent aria-label={t('Main', 'Ana menü')}>
            <GlassSidebarGroup><GlassSidebarGroupLabel>{t('Workspace', 'Çalışma alanı')}</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
              {pages.map(([v, l, i]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={at === v} onClick={() => go(v)}><I i={i} /> {l}</GlassSidebarMenuButton>{v === 'table' && <GlassSidebarMenuBadge>{cards.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}
            </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
          </GlassSidebarContent>
          <GlassSidebarFooter><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton onClick={() => setSettings(true)}><I i={Settings01Icon} /> {t('Settings', 'Ayarlar')}</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarFooter>
          <GlassSidebarRail label={t('Toggle sidebar', 'Kenar çubuğunu aç ya da kapat')} />
        </GlassSidebar>
        <GlassSidebarInset className="flex h-dvh min-w-0 flex-col gap-3 p-3">
          <header className="flex flex-wrap items-center gap-2">
            <GlassSidebarTrigger label={t('Toggle sidebar', 'Kenar çubuğunu aç ya da kapat')} />
            <GlassEditableText as="h1" label={t('Board name', 'Pano adı')} editLabel={t('Edit', 'Düzenle')} required className="min-w-0 text-xl font-semibold" value={name} onSave={setName} />
            <div className="ms-auto flex flex-wrap items-center justify-end gap-2">
              <GlassAvatarGroup className="max-sm:hidden" aria-label={t('Members', 'Üyeler')} max={3} moreLabel={(n) => t(`${n} more`, `${n} kişi daha`)}>{people.map((p) => <GlassAvatar key={p} name={p} />)}</GlassAvatarGroup>
              <GlassCommandDialog recent={recent} onAction={(i) => setRecent([i.value, ...recent.filter((r) => r !== i.value)].slice(0, 3))} label={t('Commands', 'Komutlar')} placeholder={t('Search commands', 'Komut ara')} empty={t('No results', 'Sonuç yok')} recentLabel={t('Recent', 'Son')} keyLabels={{ move: t('Move', 'Gez'), run: t('Run', 'Çalıştır'), back: t('Back', 'Geri'), close: t('Close', 'Kapat') }}
                items={[...pages.map(([v, l, i]) => ({ value: v, label: l, group: t('Go to', 'Git'), icon: <I i={i} />, onSelect: () => go(v) })), { value: 'new', label: t('New task', 'Yeni görev'), group: t('Do', 'Yap'), icon: <I i={PlusSignIcon} />, shortcut: 'mod+shift+l', onSelect: () => setFresh('todo') }, { value: 'theme', label: t('Change the theme', 'Temayı değiştir'), group: t('Do', 'Yap'), icon: <I i={Moon02Icon} />, items: [{ value: 'light', label: t('Light', 'Açık'), onSelect: () => (document.documentElement.dataset.theme = 'light') }, { value: 'dark', label: t('Dark', 'Koyu'), onSelect: () => (document.documentElement.dataset.theme = 'dark') }] }, { value: 'settings', label: t('Settings', 'Ayarlar'), group: t('Do', 'Yap'), icon: <I i={Settings01Icon} />, onSelect: () => setSettings(true) }]}>
                <GlassDialogTrigger>{t('Search', 'Ara')} <GlassKbd keys="mod+k" size="sm" /></GlassDialogTrigger>
              </GlassCommandDialog>
              <GlassPopover>
                <GlassPopoverTrigger aria-label={t('Notifications', 'Bildirimler')} className="h-10 w-10 px-0"><I i={Notification01Icon} /></GlassPopoverTrigger>
                <GlassPopoverContent align="end" className="w-80">
                  <GlassPopoverTitle>{t('Notifications', 'Bildirimler')}</GlassPopoverTitle>
                  {news.length ? <GlassItemGroup variant="bare" aria-label={t('Notifications', 'Bildirimler')}>{news.map((n) => <GlassItem key={n} media={<GlassAvatar name={people[n]} aria-hidden />} title={people[n]} description={t('moved a card to Done', 'bir kartı Bitti’ye taşıdı')} meta={t(`${n} h`, `${n} sa`)} moreLabel={t('More about', 'Diğer:')} swipeActions={[{ label: t('Dismiss', 'Kapat'), icon: <I i={Delete02Icon} />, tone: 'red', onSelect: () => setNews((x) => x.filter((y) => y !== n)) }]} />)}</GlassItemGroup> : <GlassEmptyState size="sm" kind="done" title={t('All read', 'Hepsi okundu')} />}
                  <GlassPopoverClose onClick={() => setNews([])}>{t('Mark all as read', 'Hepsini okundu say')}</GlassPopoverClose>
                </GlassPopoverContent>
              </GlassPopover>
              <GlassSplitButton aria-label={t('New', 'Yeni')} menuLabel={t('Other things to add', 'Başka bir şey ekle')} actions={[{ value: 'task', label: t('New task', 'Yeni görev'), icon: <I i={PlusSignIcon} /> }, { value: 'event', label: t('New event', 'Yeni etkinlik'), icon: <I i={Calendar03Icon} /> }]} onAction={(v) => (v === 'task' ? setFresh('todo') : go('calendar'))} />
              <GlassMenu><GlassMenuTrigger aria-label={t('More', 'Diğer')} className="h-10 w-10 px-0"><I i={MoreHorizontalIcon} /></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuCheckboxItem value="mute" defaultChecked>{t('Mute this board', 'Panoyu sessize al')}</GlassMenuCheckboxItem><GlassMenuItem onSelect={theme}>{t('Dark or light', 'Koyu ya da açık')}</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={async () => { if (await ask()) { setCards([]); toast(t('Board cleared', 'Pano boşaltıldı')) } }}>{t('Clear the board', 'Panoyu boşalt')}</GlassMenuItem></GlassMenuContent></GlassMenu>
            </div>
          </header>
          {at === 'overview' && <Overview />}
          {at === 'board' && <Board cards={cards} setCards={setCards} add={setFresh} />}
          {at === 'table' && <Table cards={cards} setCards={setCards} />}
          {at === 'calendar' && <Cal />}
        </GlassSidebarInset>
      </GlassSidebarProvider>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>{t('Clear the board?', 'Pano boşaltılsın mı?')}</GlassDialogTitle><GlassDialogDescription>{t('All tasks are deleted.', 'Tüm görevler silinir.')}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>{t('Cancel', 'Vazgeç')}</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">{t('Clear', 'Boşalt')}</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <Settings open={settings} setOpen={setSettings} />
      <NewTask open={fresh} setOpen={setFresh} add={(v, column) => { const id = 'N-' + Date.now(); setCards((c) => [{ id, value: id, label: v.label, column, owner: people[0], due: v.due || '2027-01-20', hours: 1 }, ...c]); toast.success(t('Task added', 'Görev eklendi')) }} />
      <GlassToaster side="bottom" aria-label={t('Notifications', 'Bildirimler')} labels={{ less: t('Show less', 'Daha az'), clear: t('Clear', 'Temizle'), close: t('Close', 'Kapat') }} />
    </div>
  )
}
