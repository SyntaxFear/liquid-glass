import { useState } from 'react'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger, GlassSidebarGroup, GlassSidebarGroupContent } from '@/components/liquid-glass/glass-sidebar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = () => window as any
const S = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={d} /></svg>
const D: Record<string, string> = { folder: 'M3 6h7l2 3h9v11H3z', flag: 'M5 21V4h12l-3 4 3 4H5', house: 'M3 11l9-8 9 8v10H3z', cup: 'M4 8h13v7a5 5 0 01-5 5H9a5 5 0 01-5-5z', star: 'M12 3l3 6 6 1-4.500 4 1 7-5.500-3-5.500 3 1-7L3 10l6-1z', boat: 'M3 16h18l-3 5H6zM12 2v12l7-2z' }
const ICONS: GlassIcon[] = Object.entries(D).map(([name, d]) => ({ name, icon: S(d) }))
type P = { id: string; name: string; role: string; up: string | null; zone?: string; icon?: string }
const PEOPLE: P[] = [
  { id: 'ana', name: 'Ana Beridze', role: 'Founder', up: null, zone: 'Asia/Tbilisi' }, { id: 'design', name: 'Design', role: 'Team', up: 'ana', icon: 'star' }, { id: 'eng', name: 'Engineering', role: 'Team', up: 'ana', icon: 'folder' },
  { id: 'mateo', name: 'Mateo Silva', role: 'Lead', up: 'design', zone: 'Europe/Lisbon' }, { id: 'yuki', name: 'Yuki Tanaka', role: 'Icons', up: 'design', zone: 'Asia/Tokyo' }, { id: 'lena', name: 'Lena Vogt', role: 'Lead', up: 'eng', zone: 'Europe/Berlin' }, { id: 'omar', name: 'Omar Haddad', role: 'Web', up: 'lena', zone: 'America/New_York' }, { id: 'nia', name: 'Nia Okoye', role: 'Phone', up: 'lena', zone: 'Africa/Lagos' },
]
const tree = (all: P[], up: string | null): GlassOrgItem[] => all.filter((p) => p.up === up).map((p) => ({ value: p.id, label: p.name, description: p.role, icon: p.icon ? ICONS.find((i) => i.name === p.icon)?.icon : undefined, children: tree(all, p.id) }))
export function Team() {
  const [people, setPeople] = useState(PEOPLE)
  const [who, setWho] = useState<string | null>(null)
  const [sheet, setSheet] = useState(false)
  const [open, setOpen] = useState<string[]>(PEOPLE.map((p) => p.id))
  const [clocks, setClocks] = useState([{ timeZone: 'Asia/Tbilisi' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }] as { timeZone: string; name?: string }[])
  const [tab, setTab] = useState('people')
  const one = people.find((p) => p.id === who)
  w().s = { people, who, open, clocks }
  const patch = (id: string, to: Partial<P>) => setPeople((all) => all.map((p) => (p.id === id ? { ...p, ...to } : p)))
  const add = (icon: boolean) => { const id = `n${people.length}`; setPeople((all) => [...all, icon ? { id, name: 'New team', role: 'Team', up: who ?? 'ana', icon: 'flag' } : { id, name: 'Somebody new', role: 'Open', up: who ?? 'ana', zone: 'Europe/Paris' }]); setWho(id) }
  return (
    <GlassSidebarProvider>
      <GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>
        {[['people', 'People', 'house'], ['clocks', 'Clocks', 'star']].map(([id, name, icon]) => <GlassSidebarMenuItem key={id}><GlassSidebarMenuButton current={tab === id} onClick={() => setTab(id)}>{S(D[icon])} {name}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}
      </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset>
        <GlassToaster />
        <div className="flex min-w-0 flex-col gap-5 px-4 pb-24">
          <GlassPageHeader title={tab === 'people' ? 'Who works with whom' : 'Where they are'} description={`${people.filter((p) => !p.icon).length} people`} back={<GlassSidebarTrigger />} actions={<GlassSoftButton size="lg" disabled={!one} onClick={() => setSheet(true)}>Change</GlassSoftButton>} />
          {tab === 'people' ? <>
            <GlassOrgChart aria-label="The company" items={tree(people, null)} value={who} onValueChange={setWho} expanded={open.filter((id) => people.some((p) => p.up === id))} onExpandedChange={setOpen} />
            <div className="grid gap-4 lg:grid-cols-2"><GlassWorldClock aria-label="Offices" cities={clocks} home="Asia/Tbilisi" onRemove={(c) => { const was = clocks; setClocks(clocks.filter((x) => x !== c)); toast('Taken off', { action: { label: 'Undo', onAction: () => setClocks(was) } }) }} /></div>
          </> : <GlassPanel className="p-4"><GlassWorldClock variant="bare" size="lg" seconds aria-label="Everybody" cities={people.filter((p) => p.zone).map((p) => ({ timeZone: p.zone!, name: p.name }))} /></GlassPanel>}
        </div>
        <GlassRadialMenu className="fixed! right-4 bottom-4 z-30" label="Add" items={[{ label: 'Person', icon: <Glyph name="plus" />, onSelect: () => add(false) }, { label: 'Team', icon: S(D.flag), onSelect: () => add(true) }, { label: 'Clock', icon: S(D.star), onSelect: () => setClocks((c) => [...c, { timeZone: 'America/Los_Angeles', name: `Office ${c.length}` }]) }, { label: 'Remove', icon: <Glyph name="trash" />, disabled: !who || who === 'ana', onSelect: () => { setPeople((all) => all.filter((p) => p.id !== who).map((p) => (p.up === who ? { ...p, up: one!.up } : p))); setWho(null) } }]} />
        <GlassSheet side="right" open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>{one?.name}</GlassSheetTitle><GlassSheetBody className="flex flex-col gap-4">
          {one?.icon && <GlassIconPanel className="w-full" icons={ICONS} clearable={false} value={one.icon} onValueChange={(icon) => icon && patch(one.id, { icon })} />}
          {one && <GlassNativeSelect aria-label="Reports to" className="w-full" value={one.up ?? ''} onChange={(e) => patch(one.id, { up: e.target.value })}>{people.filter((p) => p.id !== one.id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</GlassNativeSelect>}
          {one?.zone && <GlassWorldClock variant="bare" aria-label="Their time" home="Asia/Tbilisi" cities={[{ timeZone: one.zone }]} />}
        </GlassSheetBody></GlassSheetContent></GlassSheet>
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}
