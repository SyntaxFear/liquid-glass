import { useEffect, useState } from 'react'
import { HashRouter, Link, NavLink, Outlet, Route, Routes, useBlocker, useLocation, useNavigate, useParams, useSearchParams, createHashRouter, Form, useActionData, useNavigation, useFetcher, redirect } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import i18n from 'i18next'
import { I18nextProvider, Trans, initReactI18next, useTranslation } from 'react-i18next'
import { format, parseISO, addDays } from 'date-fns'
import dayjs from 'dayjs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar, GlassNavbarActions, GlassNavbarAction, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const W: any = window
const o = [{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]
function Shell() {
  const { pathname } = useLocation(), nav = useNavigation()
  return (
    <div className="min-h-screen">
      <GlassTopLoadingBar loading={nav.state !== 'idle'} />
      <GlassNavbar><GlassNavbarBrand asChild><Link to="/">Home</Link></GlassNavbarBrand><GlassNavbarLinks>{['/', '/list', '/edit', '/slow'].map((h) => <GlassNavbarLink key={h} asChild current={pathname === h}><NavLink to={h}>{h === '/' ? 'Start' : h.slice(1)}</NavLink></GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" asChild><Link to="/edit">New</Link></GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="flex flex-col gap-4 p-6"><Outlet /></main>
    </div>
  )
}
function Start() { const go = useNavigate(); return <><GlassButton asChild><Link to="/list?tab=open">To the list</Link></GlassButton><GlassDropdownMenu><GlassDropdownMenuTrigger>Go</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => go('/list')}>List</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => go('/edit')}>Edit</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></> }
/** Everything that filters the list is in the address, as the docs of react-router show it. */
function List() {
  const [q, setQ] = useSearchParams(); const set = (k: string, v: any) => setQ((s) => { const n = new URLSearchParams(s); n.delete(k); if (Array.isArray(v)) v.forEach((x) => n.append(k, x)); else if (v !== null && v !== '') n.set(k, String(v)); return n }, { replace: k !== 'page' })
  W.q = q.toString()
  const page = Number(q.get('page') ?? 1)
  return (
    <>
      <div className="flex flex-wrap gap-3">
        <input aria-label="native" className="border" value={q.get('nat') ?? ''} onChange={(e) => set('nat', e.target.value)} />
        <GlassInput aria-label="find" value={q.get('find') ?? ''} onValueChange={(v) => set('find', v)} />
        <GlassTextarea aria-label="area" value={q.get('area') ?? ''} onValueChange={(v) => set('area', v)} />
        <GlassTabs aria-label="State" options={o} value={q.get('tab') ?? 'all'} onValueChange={(v) => set('tab', v)} />
        <GlassSelect label="Kind" options={o} value={q.get('kind')} onValueChange={(v) => set('kind', v)} />
        <GlassMultiSelect aria-label="Many" options={o} value={q.getAll('many')} onValueChange={(v) => set('many', v)} />
        <GlassTagsInput aria-label="Tags" value={q.getAll('tag')} onValueChange={(v) => set('tag', v)} />
        <GlassNumberInput aria-label="Min" value={q.has('min') ? Number(q.get('min')) : null} onValueChange={(v) => set('min', v)} />
        <GlassDatePicker aria-label="Day" value={q.get('day')} onValueChange={(v) => set('day', v)} />
        <GlassDateRangePicker aria-label="Stay" value={q.has('from') ? [q.get('from')!, q.get('to')!] as any : null} onValueChange={(v: any) => setQ((s) => { const n = new URLSearchParams(s); if (v) { n.set('from', v[0]); n.set('to', v[1]) } else { n.delete('from'); n.delete('to') } return n })} />
        <Switch label="Mine" checked={q.get('mine') === '1'} onChange={(on) => set('mine', on ? 1 : null)} />
        <div className="w-60"><RangeSlider label="Price" value={Number(q.get('price') ?? 50)} onChange={(v) => set('price', v)} /></div>
      </div>
      <GlassItemGroup aria-label="Things">{[1, 2, 3].map((n) => <GlassItem key={n} asChild title={`Thing ${page}.${n}`}><Link to={`/list/${n}${q.size ? '?' + q : ''}`} /></GlassItem>)}</GlassItemGroup>
      <GlassPagination pages={9} page={page} getHref={(p) => `#/list?page=${p}`} onPageChange={(p) => set('page', p)} />
      <Outlet />
    </>
  )
}
/** A route that is a dialog over its list: back closes it. */
function Thing() { const { id } = useParams(), go = useNavigate(); return <GlassDialog open onOpenChange={(open) => { if (!open) go(-1) }}><GlassDialogContent><GlassDialogTitle>Thing {id}</GlassDialogTitle><GlassDialogDescription>From its own address.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog> }
/** A form of the router's, and a question before it is left. */
function Edit() {
  const [name, setName] = useState(''), blocker = useBlocker(({ currentLocation: a, nextLocation: b }) => name !== '' && !W.saved && a.pathname !== b.pathname), data = useActionData() as any, nav = useNavigation(); W.saved = !!data?.ok
  return (
    <>
      <Form method="post" noValidate className="flex max-w-80 flex-col gap-4"><GlassField name="name" invalid={!!data?.error}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput value={name} onValueChange={setName} /><GlassFieldError>{data?.error}</GlassFieldError></GlassField><GlassSelect label="Kind" name="kind" options={o} defaultValue="open" /><GlassButton type="submit" name="intent" value="save" aria-busy={nav.state === 'submitting'}>Save</GlassButton></Form>
      <p data-said>{JSON.stringify(data)}</p>
      <GlassDialog alert open={blocker.state === 'blocked'} onOpenChange={(open) => { if (!open && blocker.state === 'blocked') blocker.reset() }}><GlassDialogContent><GlassDialogTitle>Leave?</GlassDialogTitle><GlassDialogDescription>What you wrote is lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => blocker.proceed?.()}>Leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </>
  )
}
const wait = (n: number) => new Promise((r) => setTimeout(r, n))
let router: any
export function App() {
  router ??= createHashRouter([{ element: <Shell />, children: [{ path: '/', element: <Start /> }, { path: '/list', element: <List />, children: [{ path: ':id', element: <Thing /> }] }, { path: '/edit', element: <Edit />, action: async ({ request }) => { const d = Object.fromEntries(await request.formData()); await wait(400); return d.name === 'x' ? { error: 'Too short.' } : { ok: true, d } } }, { path: '/slow', loader: async () => { await wait(1200); return null }, element: <p>Slow page</p> }] }])
  return <RouterProvider router={router} />
}

if (!i18n.isInitialized) {
  i18n.on('languageChanged', (l) => { document.documentElement.lang = l; document.documentElement.dir = i18n.dir(l) })
  i18n.use(initReactI18next).init({ lng: 'en', interpolation: { escapeValue: false }, resources: { en: { translation: { due: 'Due date', hint: 'In <b>{{n}}</b> days', all: 'All', open: 'Open', done: 'Done', save: 'Save', req: 'Needed.', msgs_one: '{{count}} message', msgs_other: '{{count}} messages' } }, de: { translation: { due: 'Fälligkeitsdatum', hint: 'In <b>{{n}}</b> Tagen', all: 'Alle Vorgänge', open: 'Offen', done: 'Abgeschlossen', save: 'Speichern', req: 'Erforderlich.', msgs_one: '{{count}} Nachricht', msgs_other: '{{count}} Nachrichten' } }, ar: { translation: { due: 'تاريخ الاستحقاق', hint: 'خلال <b>{{n}}</b> أيام', all: 'الكل', open: 'مفتوح', done: 'مكتمل', save: 'حفظ', req: 'مطلوب', msgs_one: 'رسالة', msgs_other: '{{count}} رسائل' } } } })
}
export function Words() {
  const { t, i18n: i } = useTranslation(), [tab, setTab] = useState('all'), [kind, setKind] = useState<string | null>('open'), [day, setDay] = useState<Date | undefined>(parseISO('2026-10-16')), [bad, setBad] = useState(true)
  const opts = ['all', 'open', 'done'].map((v) => ({ value: v, label: t(v) })); W.day = day && format(day, 'yyyy-MM-dd')
  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <div className="flex gap-2">{['en', 'de', 'ar'].map((l) => <button key={l} className="border px-2" onClick={() => i.changeLanguage(l)}>{l}</button>)}</div>
      <GlassTabs aria-label="s" options={opts} value={tab} onValueChange={setTab} />
      <GlassSelect label={t('due')} options={opts} value={kind} onValueChange={setKind} />
      <GlassField invalid={bad}><GlassFieldLabel>{t('due')}</GlassFieldLabel><GlassDatePicker value={day ? format(day, 'yyyy-MM-dd') : null} onValueChange={(v) => setDay(v ? parseISO(v) : undefined)} min={dayjs('2026-10-01').format('YYYY-MM-DD')} max={format(addDays(parseISO('2026-10-16'), 30), 'yyyy-MM-dd')} /><GlassFieldHint><Trans i18nKey="hint" values={{ n: 3 }} components={{ b: <b /> }} /></GlassFieldHint><GlassFieldError>{t('req')}</GlassFieldError></GlassField>
      <GlassNumberInput aria-label="n" defaultValue={1234.5} step={0.5} className="w-48" />
      <GlassTimePicker aria-label="time" defaultValue="14:30" />
      <Switch label={t('open')} checked /><RangeSlider label={t('due')} value={30} />
      <GlassButton>{t('msgs', { count: 5 })}</GlassButton>
    </div>
  )
}
/** Values as date-fns, dayjs and Temporal write them, not cut to our format. */
const Try = ({ name, children }: any) => <div data-try={name}>{children}</div>
export function Dates() {
  const v = new URLSearchParams(location.search).get('at')!; const val: any = { iso: new Date('2026-10-16T09:00:00Z').toISOString(), day: dayjs('2026-10-16').format(), date: new Date('2026-10-16T09:00:00Z'), dfns: format(new Date('2026-10-16T09:00:00'), "yyyy-MM-dd'T'HH:mm:ss"), sql: '2026-10-16 09:00:00', empty: '', bad: 'Invalid Date' }[v]
  return <div className="grid grid-cols-2 gap-4 p-6"><Try name="date"><GlassDatePicker aria-label="d" value={val} onValueChange={(x) => { W.told = x }} /></Try><Try name="time"><GlassDatePicker aria-label="dt" withTime value={val} onValueChange={(x) => { W.told = x }} /></Try><Try name="def"><GlassDatePicker aria-label="dd" defaultValue={val} name="d" /></Try><Try name="cal"><GlassCalendar aria-label="c" value={val} /></Try><Try name="min"><GlassDatePicker aria-label="m" min={val} max={val} defaultValue="2026-10-16" /></Try></div>
}
export function Num() {
  const [n, setN] = useState<number | null>(1234.5), [m, setM] = useState<number | null>(1234.5); W.num = [n, m]
  return <div className="flex flex-col items-start gap-4 p-6"><GlassNumberInput aria-label="ctl" value={n} step={0.5} onValueChange={setN} className="w-48" /><GlassNumberInput aria-label="own" defaultValue={1234.5} step={0.5} onValueChange={setM} className="w-48" /><GlassNumberInput aria-label="eur" defaultValue={1234.5} format={{ style: 'currency', currency: 'EUR' }} className="w-60" /></div>
}

/** A language switch in the header, as i18next's docs write it (changeLanguage, and <html lang> with it), over a form that stays. */
export function Recipe() {
  const [l, setL] = useState('en'); useEffect(() => { document.documentElement.lang = l }, [l])
  const [price, setPrice] = useState<number | null>(1234.5), [day, setDay] = useState<string | null>('2026-10-16'); W.num = price
  return <div className="flex flex-col items-start gap-4 p-6"><button onClick={() => setL('de')}>Deutsch</button><GlassField><GlassFieldLabel>{l === 'de' ? 'Preis' : 'Price'}</GlassFieldLabel><GlassNumberInput id="price" value={price} step={0.5} onValueChange={setPrice} className="w-48" /></GlassField><GlassField><GlassFieldLabel>{l === 'de' ? 'Datum' : 'Date'}</GlassFieldLabel><GlassDatePicker value={day} onValueChange={setDay} /></GlassField></div>
}
