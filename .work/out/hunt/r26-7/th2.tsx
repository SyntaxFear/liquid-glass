import { useEffect, useState } from 'react'
import { GlassThemeScript, GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import Basic from '@/docs/demos/glass-theme-switcher-basic'
import Settings from '@/docs/demos/glass-theme-switcher-settings'
import TBasic from '@/docs/demos/glass-tree-table-basic'
import TFiles from '@/docs/demos/glass-tree-table-files'

export const Site = () => {
  const [tab, set] = useState('a')
  return <div className="mx-auto flex max-w-3xl flex-col gap-6">
    <GlassThemeScript storageKey="theme" />
    <GlassNavbar><GlassNavbarBrand href="#">Studio</GlassNavbarBrand><GlassNavbarActions><GlassThemeSwitcher compact variant="plain" id="nav" /></GlassNavbarActions></GlassNavbar>
    <h1 className="text-2xl font-bold">Settings</h1>
    <GlassCard className="p-5"><p>How the app looks to you.</p>
      <GlassItemGroup aria-label="Look"><GlassItem title="Appearance" description="On this device" actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel id="three" className="max-sm:mb-2" />} /><GlassItem title="Language" meta="English" /></GlassItemGroup></GlassCard>
    <div className="flex flex-wrap items-center gap-3"><GlassButton>Save</GlassButton><GlassInput aria-label="Name" defaultValue="Nino" className="w-48" /><GlassTabs aria-label="V" value={tab} onValueChange={set} options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }]} />
      <GlassDialog><GlassDialogTrigger asChild><GlassButton>More</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Look</GlassDialogTitle><GlassThemeSwitcher id="indialog" showLabel /></GlassDialogContent></GlassDialog></div>
    <GlassThemeSwitcher compact id="swept" turn={(change, control) => { const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change }); if (!played) change() }} />
    <GlassThemeSwitcher options={['light', 'dark']} showLabel id="two" />
    <footer>Foot</footer></div>
}
/** As next-themes gives it: undefined at first, then what was kept; writes the class itself. */
export const Next = () => {
  const [theme, set] = useState<string | undefined>()
  useEffect(() => { set(localStorage.getItem('nt') ?? 'system') }, [])
  useEffect(() => { if (theme) { localStorage.setItem('nt', theme); const d = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = d ? 'dark' : 'light' } }, [theme])
  return <div className="flex gap-4"><GlassThemeSwitcher id="three" value={theme as GlassTheme} onValueChange={set} /><GlassThemeSwitcher compact id="one" value={theme as GlassTheme} onValueChange={set} /></div>
}
export const Demos = () => <div className="flex flex-col gap-6"><Basic /><Settings /></div>
export const Trees = () => <div className="flex flex-col gap-10"><TBasic /><TFiles /></div>

type Row = { id: string; name: string; hours: number; who: string; children?: Row[] }
const all: Row[] = [
  { id: 'site', name: 'Website', hours: 96, who: 'Nino', children: [{ id: 'design', name: 'Design', hours: 40, who: 'Ana', children: [{ id: 'home', name: 'Home page', hours: 24, who: 'Ana' }, { id: 'shop', name: 'Shop', hours: 16, who: 'Ana' }] }, { id: 'code', name: 'Code', hours: 56, who: 'Luka' }] },
  { id: 'app', name: 'App', hours: 130, who: 'Sandro', children: [{ id: 'ios', name: 'iPhone', hours: 70, who: 'Sandro' }, { id: 'android', name: 'Android', hours: 60, who: 'Mariam' }] },
  { id: 'talk', name: 'Talks with the client', hours: 12, who: 'Nino' },
]
const cols: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Work' }, { accessor: 'who', header: 'Who', width: 90 }, { accessor: 'hours', header: 'Hours', align: 'end', width: 70 }]
const only = (rows: Row[], q: string): Row[] => rows.flatMap((r) => { const kids = r.children && only(r.children, q); return r.name.toLowerCase().includes(q) ? [r] : kids?.length ? [{ ...r, children: kids }] : [] })
export const Hours = () => {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string[]>(() => JSON.parse(localStorage.getItem('open') ?? '["site"]'))
  const [on, setOn] = useState<string[]>(() => JSON.parse(localStorage.getItem('on') ?? '[]'))
  useEffect(() => { localStorage.setItem('open', JSON.stringify(open)); localStorage.setItem('on', JSON.stringify(on)) }, [open, on])
  const ends = (rows: Row[]): Row[] => rows.flatMap((r) => (r.children ? ends(r.children) : r))
  const sum = ends(all).filter((r) => on.includes(r.id)).reduce((s, r) => s + r.hours, 0)
  return <div className="mx-auto flex max-w-2xl flex-col gap-5"><h1 className="text-2xl font-bold">Hours in March</h1><p>Choose what goes on the invoice.</p>
    <GlassInput aria-label="Find" placeholder="Find work" value={q} onChange={(e: any) => setQ(typeof e === 'string' ? e : e.target.value)} />
    <GlassTreeTable aria-label="Hours" columns={cols} data={q ? only(all, q.toLowerCase()) : all} expanded={q ? ['site', 'app', 'design'] : open} onExpandedChange={setOpen} selectable selected={on} onSelectedChange={setOn} />
    <div className="flex items-center justify-between"><p id="sum">{on.length} chosen, {sum} hours</p><GlassButton disabled={!on.length}>Make invoice</GlassButton></div><footer>Foot</footer></div>
}
