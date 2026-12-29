import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassNotificationBell, GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
const w = window as any
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], hours = Array.from({ length: 10 }, (_, i) => `${i + 9}:00`)
const load = (k: number) => days.map((_, d) => hours.map((_, i) => (d * 7 + i * 3 + k * 5) % 23))
const T0 = Date.now()
const NEWS: GlassNotification[] = [['a', 'Mail', 'Inès Moreau', 'The contract is signed. Thank you both!', 2], ['b', 'Mail', 'Hollis Grant', 'Photos from Saturday', 48], ['c', 'Mail', 'Studio North', 'Invoice 214 is ready', 180], ['d', 'Mail', 'Rail Europe', 'Your seats to Lyon', 1500], ['e', 'Calendar', 'Design review', 'In ten minutes, Room 2', 5]].map(([id, group, title, description, m]) => ({ id, group, title, description, time: T0 - (m as number) * 60000, media: <HugeiconsIcon icon={group === 'Mail' ? Mail01Icon : Calendar03Icon} />, read: (m as number) > 100 }) as GlassNotification)
const year = Array.from({ length: 300 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 }))
export const Team = () => {
  const [done, setDone] = useState(['account']), [shown, setShown] = useState(true), [invite, setInvite] = useState(false)
  const [news, setNews] = useState<readonly GlassNotification[]>(NEWS), [week, setWeek] = useState<'this' | 'last'>('this')
  w.done_ = done; w.news = news; w.add = (n: any) => setNews((a) => [n, ...a])
  const unread = news.filter((n) => !n.read).length
  const items = news.map((n) => ({ ...n, onSelect: () => { w.sel = n.id; toast(`Opened ${n.title}`) } }))
  return (
    <GlassSidebarProvider storageKey="r28">
      <GlassSidebar>
        <GlassSidebarContent>
          <GlassSidebarGroup><GlassSidebarGroupLabel>Studio</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
            <GlassSidebarMenuItem><GlassSidebarMenuButton href="#home" current><HugeiconsIcon icon={Home01Icon} /> Home</GlassSidebarMenuButton></GlassSidebarMenuItem>
            <GlassSidebarMenuItem><GlassSidebarMenuButton href="#mail"><HugeiconsIcon icon={Mail01Icon} /> Mail</GlassSidebarMenuButton><GlassSidebarMenuBadge>{unread}</GlassSidebarMenuBadge></GlassSidebarMenuItem>
          </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter><GlassAnalogClock size="sm" label="Tbilisi" timeZone="Asia/Tbilisi" className="mx-auto" /></GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <GlassSidebarInset>
        <main className="flex min-w-0 flex-col gap-6 px-4 pb-16">
          <GlassPageHeader title="Good morning, Ana" description="What the studio is doing this week." back={<GlassSidebarTrigger />} actions={<>
            <GlassSheet side="right"><GlassSheetTrigger asChild><GlassSoftButton size="lg">News</GlassSoftButton></GlassSheetTrigger><GlassSheetContent initialFocus="content"><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" title={null} aria-label="News" className="w-full max-h-none" items={items} onItemsChange={setNews} maxVisible={2} /></GlassSheetBody></GlassSheetContent></GlassSheet>
            <GlassNotificationBell variant="plain" size="lg" items={items} onItemsChange={setNews} maxVisible={2} /></>} />
          {shown && <GlassOnboardingChecklist title="Set up your studio" doneTitle="Your studio is ready" value={done} onValueChange={(v) => setTimeout(() => setDone(v), 120)} onDismiss={() => setShown(false)} steps={[
            { value: 'account', label: 'Make an account' },
            { value: 'team', label: 'Bring your team', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => setInvite(true)}>Invite</GlassSoftButton> },
            { value: 'news', label: 'Read the news', description: 'All of it is behind the bell.', action: <GlassSoftButton onClick={() => setDone((d) => [...d, 'news'])}>I have read it</GlassSoftButton> },
            { value: 'week', label: 'Look at last week', description: 'Where the hours went.' }]} />}
          {!shown && <GlassSoftButton className="self-start" onClick={() => setShown(true)}>Show the first steps</GlassSoftButton>}
          <GlassBentoGrid>
            <GlassBentoTile across={2} down={2} title={<h3>Meetings by the hour</h3>} description={week === 'this' ? 'This week' : 'Last week'}>
              <div className="flex flex-col gap-4 pt-2"><GlassTabs aria-label="Week" size="sm" value={week} onValueChange={(v) => { setWeek(v); if (v === 'last') setDone((d) => d.includes('week') ? d : [...d, 'week']) }} options={[{ value: 'this', label: 'This' }, { value: 'last', label: 'Last' }]} /><GlassHeatmap aria-label="Meetings by the hour" rows={days} columns={hours} data={load(week === 'this' ? 0 : 1)} /></div>
            </GlassBentoTile>
            <GlassBentoTile title={<h3>Tokyo</h3>}><div className="flex h-full items-end justify-center"><GlassAnalogClock seconds variant="bare" size="md" timeZone="Asia/Tokyo" aria-label="Tokyo" /></div></GlassBentoTile>
            <GlassBentoTile><GlassStat label="Unread" value={unread} /></GlassBentoTile>
            <GlassBentoTile across={2} title={<h3>Commits this year</h3>}><GlassHeatmapDays aria-label="Commits" tone="green" data={year} missing={0} /></GlassBentoTile>
          </GlassBentoGrid>
        </main>
      </GlassSidebarInset>
      <GlassDialog open={invite} onOpenChange={setInvite}><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle>
        <GlassForm onSubmit={async () => { await new Promise((r) => setTimeout(r, 300)); setDone((d) => [...d, 'team']); setInvite(false); w.add({ id: 'inv' + Date.now(), group: 'Team', title: 'Invitation sent', time: Date.now() }) }}><GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Send</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
      <GlassToaster side="bottom" />
    </GlassSidebarProvider>
  )
}
