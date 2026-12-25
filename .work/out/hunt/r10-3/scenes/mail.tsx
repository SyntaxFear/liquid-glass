import { useMemo, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { AlarmClockIcon, Archive02Icon, Attachment01Icon, Delete02Icon, FileEditIcon, FolderInputIcon, InboxIcon, Mail01Icon, MailOpenIcon, MoreHorizontalIcon, PencilEdit02Icon, PrinterIcon, Search01Icon, SentIcon, Settings01Icon, SmileIcon, SpamIcon, StarIcon, Tag01Icon } from '@hugeicons/core-free-icons'
import { CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createAlertDialogController } from '@/components/liquid-glass/glass-dialog'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuItem, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { I, log, pic, wait } from './shared'

const people = ['Lena Fischer', 'Tariq Aziz', 'Mei Chen', 'Mateo Rojas', 'Nino Beridze', 'Ingrid Solheim', 'Kofi Mensah']
const about = ['Two more beds', 'The invoice for May, and the one for April that never came', 'A late breakfast', 'Bicycles', 'The key of room 1', 'Ferry times', 'Contract, second draft']
type Letter = { id: string; from: string; about: string; at: string; folder: string; unread: boolean; star: boolean; labels: string[]; files?: boolean }
const all: Letter[] = Array.from({ length: 24 }, (_, i) => ({ id: 'm' + i, from: people[i % 7], about: about[(i * 3) % 7], at: i < 6 ? `${9 + i}:1${i}` : `${24 - i} Dec`, folder: i % 9 === 8 ? 'Archive' : 'Inbox', unread: i % 3 === 0, star: i % 5 === 0, labels: i % 4 === 0 ? ['Guests'] : [], files: i % 2 === 0 }))
const FOLDERS = [['Inbox', InboxIcon], ['Archive', Archive02Icon], ['Drafts', FileEditIcon], ['Sent', SentIcon], ['Spam', SpamIcon], ['Bin', Delete02Icon]] as const
const TEXT = 'There will be six of us now, not four. Is there room for two more beds in the big room, or shall we take the one next to it as well? We land at 14:20 and need no transfer.'

function Compose({ open, setOpen, sent }: { open: boolean; setOpen: (o: boolean) => void; sent: (s: string) => void }) {
  const [to, setTo] = useState<string[]>([]), [subject, setSubject] = useState(''), [html, setHtml] = useState(''), [later, setLater] = useState(false), [cc, setCc] = useState(false)
  const [ask] = useState(() => createAlertDialogController())
  const clear = () => { setTo([]); setSubject(''); setHtml('') }
  const shut = async (o: boolean) => {
    if (o || (!subject && !html && !to.length)) return setOpen(o)
    const { returnValue } = await ask.open()
    if (returnValue === 'discard') { clear(); setOpen(false) } else if (returnValue === 'save') { setOpen(false); toast('Draft saved') }
  }
  return <>
    <GlassFloatingWindow title={subject || 'New message'} open={open} onOpenChange={shut} corner="bottom-end" width={520} height={500} resizable>
      <div className="flex h-full min-h-0 flex-col gap-3">
        <div className="flex items-start gap-2"><GlassTagsInput aria-label="To" placeholder="To" className="min-w-0 flex-1" value={to} onValueChange={setTo} suggestions={people} /><GlassSoftButton onClick={() => setCc(!cc)} aria-pressed={cc} className="h-10">Cc</GlassSoftButton></div>
        {cc && <GlassTagsInput aria-label="Cc" placeholder="Cc" className="w-full" suggestions={people} />}
        <GlassInput aria-label="Subject" placeholder="Subject" value={subject} onValueChange={setSubject} className="w-full" />
        <GlassRichTextEditor aria-label="Message" rows={5} maxRows={8} value={html} onValueChange={setHtml} className="w-full" />
        <div className="mt-auto flex items-center gap-2">
          <GlassSplitButton aria-label="Send" material="tinted" className="bg-[#0088ff] text-white" pendingLabel="Sending" menuLabel="Other ways" actions={[{ value: 'send', label: 'Send' }, { value: 'later', label: 'Send later…' }, { value: 'draft', label: 'Save as draft' }, { value: 'bin', label: 'Discard', destructive: true }]} onAction={async (v: string) => { log('act', v); if (v === 'later') return setLater(true); if (v === 'bin') { clear(); return setOpen(false) } if (v === 'draft') { setOpen(false); return void toast('Draft saved') } await wait(900); sent(subject); clear(); setOpen(false) }} />
          <GlassEmojiPicker aria-label="Emoji" onEmojiSelect={(e) => setHtml((h) => h + e)}>{I(SmileIcon)}</GlassEmojiPicker>
          <GlassPopover><GlassPopoverTrigger aria-label="Options" className="h-10 w-10 px-0">{I(Settings01Icon)}</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>This message</GlassPopoverTitle><Switch label="Ask for a receipt" checked={false} /><GlassField><GlassFieldLabel>Follow up on</GlassFieldLabel><GlassDatePicker className="w-full" /></GlassField><GlassField><GlassFieldLabel>From</GlassFieldLabel><GlassNativeSelect className="w-full" options={[{ value: 'a', label: 'hello@harbour.pt' }, { value: 'b', label: 'ines@harbour.pt' }]} defaultValue="a" /></GlassField><GlassPopoverClose variant="solid">Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
        </div>
      </div>
    </GlassFloatingWindow>
    <GlassDialog open={later} onOpenChange={setLater}><GlassDialogContent><GlassDialogTitle>Send Later</GlassDialogTitle><GlassDialogDescription>It goes by itself.</GlassDialogDescription><GlassField><GlassFieldLabel>When</GlassFieldLabel><GlassDatePicker withTime className="w-full" defaultValue="2026-12-28T09:00" presets={[{ label: 'Tomorrow', value: () => '2026-12-26T09:00' }]} /></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { toast('Goes on Monday at 9:00'); clear(); setOpen(false) }}>Schedule</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask}><GlassDialogContent><GlassDialogTitle>Keep this draft?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="discard">Don’t Save</GlassDialogClose><GlassDialogClose variant="solid" value="save">Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </>
}

export default function Mail() {
  const [mail, setMail] = useState(all), [folder, setFolder] = useState('Inbox'), [at, setAt] = useState<string | null>('m0'), [picked, setPicked] = useState<string[]>([]), [write, setWrite] = useState(false), [tab, setTab] = useState('all'), [settings, setSettings] = useState(false), [dense, setDense] = useState('md'), [preview, setPreview] = useState(true), [snooze, setSnooze] = useState<string | null>(null), [rename, setRename] = useState(false), [recent, setRecent] = useState<string[]>([])
  const list = useMemo(() => mail.filter((m) => m.folder === folder && (tab === 'all' || (tab === 'unread' ? m.unread : m.star))), [mail, folder, tab])
  const one = mail.find((m) => m.id === at && m.folder === folder)
  const change = (ids: string[], part: Partial<Letter>) => setMail((a) => a.map((m) => (ids.includes(m.id) ? { ...m, ...part } : m)))
  const move = (ids: string[], to: string) => { const was = mail; change(ids, { folder: to }); setPicked([]); log('move', ids, to); if (ids.includes(at!)) { const i = list.findIndex((m) => m.id === at); setAt((list[i + 1] ?? list[i - 1])?.id ?? null) } toast(`${ids.length === 1 ? 'Message' : ids.length + ' messages'} moved to ${to}`, { action: { label: 'Undo', onAction: () => setMail(was) } }) }
  const step = (d: number) => { const i = list.findIndex((m) => m.id === at); const n = list[Math.max(0, Math.min(list.length - 1, i + d))]; if (n) { setAt(n.id); change([n.id], { unread: false }); document.querySelector(`[data-id="${n.id}"]`)?.scrollIntoView({ block: 'nearest' }) } }
  useShortcut('c', () => { log('key c'); setWrite(true) }); useShortcut('j', () => { log('key j'); step(1) }); useShortcut('k', () => { log('key k'); step(-1) }); useShortcut('e', () => { log('key e'); at && move(picked.length ? picked : [at], 'Archive') }); useShortcut('Backspace', () => { log('key bin'); at && move(picked.length ? picked : [at], 'Bin') }); useShortcut('mod+a', () => { log('key all'); setPicked(list.map((m) => m.id)) })
  const items = (m: Letter) => <>
    <GlassMenuItem onSelect={() => change([m.id], { unread: !m.unread })}>{I(m.unread ? MailOpenIcon : Mail01Icon)}{m.unread ? 'Mark as read' : 'Mark as unread'}</GlassMenuItem>
    <GlassMenuCheckboxItem value="star" checked={m.star} onCheckedChange={(s) => change([m.id], { star: s })}>Starred</GlassMenuCheckboxItem>
    <GlassMenuSub><GlassMenuSubTrigger>{I(FolderInputIcon)}Move to</GlassMenuSubTrigger><GlassMenuSubContent>{FOLDERS.filter(([f]) => f !== m.folder).map(([f]) => <GlassMenuItem key={f} onSelect={() => move([m.id], f)}>{f}</GlassMenuItem>)}<GlassMenuSeparator /><GlassMenuItem onSelect={() => setRename(true)}>New folder…</GlassMenuItem></GlassMenuSubContent></GlassMenuSub>
    <GlassMenuItem onSelect={() => setSnooze(m.id)}>{I(AlarmClockIcon)}Snooze…</GlassMenuItem>
    <GlassMenuSeparator /><GlassMenuItem destructive onSelect={() => move([m.id], 'Bin')}>{I(Delete02Icon)}Delete<GlassMenuShortcut keys="backspace" /></GlassMenuItem>
  </>
  return (
    <GlassSidebarProvider className="h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar>
        <GlassSidebarHeader><GlassButton className="w-full" size="md" icon={I(PencilEdit02Icon)} iconPosition="start" onClick={() => setWrite(true)}>Compose</GlassButton></GlassSidebarHeader>
        <GlassSidebarContent aria-label="Folders">
          <GlassSidebarMenu>{FOLDERS.map(([f, icon]) => { const n = mail.filter((m) => m.folder === f && m.unread).length; return <GlassSidebarMenuItem key={f}><GlassSidebarMenuButton current={folder === f} onClick={() => { setFolder(f); setPicked([]); setAt(mail.find((m) => m.folder === f)?.id ?? null) }}>{I(icon)}{f}</GlassSidebarMenuButton>{n > 0 && <GlassSidebarMenuBadge>{n}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem> })}</GlassSidebarMenu>
          <GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Labels</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{['Guests', 'Money', 'Staff'].map((l) => <GlassSidebarMenuItem key={l}><GlassSidebarMenuButton onClick={() => log('label', l)}>{I(Tag01Icon)}{l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu><GlassMenuTrigger asChild><GlassSidebarMenuButton size="lg"><GlassAvatar name="Ines Duarte" className="size-8" aria-hidden /><span className="truncate">Ines Duarte</span></GlassSidebarMenuButton></GlassMenuTrigger><GlassMenuContent side="top" align="start"><GlassMenuItem onSelect={() => setSettings(true)}>{I(Settings01Icon)}Settings</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem>Sign out</GlassMenuItem></GlassMenuContent></GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <GlassSidebarInset className="flex min-h-0 min-w-0 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 px-3">
          <GlassSidebarTrigger />
          <h1 className="text-[17px] font-semibold">{folder}</h1>
          <GlassCommandDialog recent={recent} onAction={(i) => setRecent([i.value])} items={[{ value: 'write', label: 'New message', group: 'Do', icon: I(PencilEdit02Icon), onSelect: () => setWrite(true) }, { value: 'set', label: 'Settings', group: 'Do', icon: I(Settings01Icon), onSelect: () => setSettings(true) }, { value: 'folder', label: 'New folder', group: 'Do', onSelect: () => setRename(true) }, ...FOLDERS.map(([f, icon]) => ({ value: 'go' + f, label: 'Go to ' + f, group: 'Go', icon: I(icon), onSelect: () => setFolder(f) })), { value: 'export', label: 'Export', group: 'Do', onSelect: () => wait(1200) }]}>
            <GlassDialogTrigger className="ms-auto" icon={I(Search01Icon)} iconPosition="start">Search <GlassKbd keys="mod+k" size="sm" className="ms-2" /></GlassDialogTrigger>
          </GlassCommandDialog>
          <GlassMenu><GlassMenuTrigger aria-label="View" className="h-10 w-10 px-0">{I(MoreHorizontalIcon)}</GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuCheckboxItem value="p" checked={preview} onCheckedChange={setPreview}>Reading pane</GlassMenuCheckboxItem><GlassMenuSeparator /><GlassMenuRadioGroup value={dense} onValueChange={setDense}><GlassMenuRadioItem value="sm">Compact</GlassMenuRadioItem><GlassMenuRadioItem value="md">Normal</GlassMenuRadioItem></GlassMenuRadioGroup><GlassMenuSeparator /><GlassMenuItem onSelect={() => setSettings(true)}>Settings</GlassMenuItem></GlassMenuContent></GlassMenu>
        </header>
        <GlassResizablePanels className="min-h-0 flex-1 border-t border-current/10">
          <GlassResizablePanel defaultSize={38} minSize="280px" maxSize={60}>
            <div className="relative flex h-full min-h-0 flex-col">
              <div className="flex items-center gap-2 p-3"><CheckboxPlain aria-label="Choose all" mixed={picked.length > 0 && picked.length < list.length} checked={list.length > 0 && picked.length === list.length} onChange={(e) => setPicked(e.target.checked ? list.map((m) => m.id) : [])} /><GlassTabs aria-label="Show" size="sm" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }, { value: 'star', label: 'Starred' }]} /></div>
              <GlassScrollArea aria-label="Messages" className="min-h-0 flex-1" contentClassName="px-3 pb-24">
                {list.length ? <GlassItemGroup variant="bare" aria-label="Messages">
                  {list.map((m) => <GlassContextMenu key={m.id}><GlassContextMenuTrigger asChild>
                    <GlassItem data-id={m.id} size={dense as any} selected={m.id === at} onClick={() => { setAt(m.id); change([m.id], { unread: false }) }} media={<CheckboxPlain aria-label={`Choose ${m.from}`} checked={picked.includes(m.id)} onChange={(e) => setPicked((p) => (!p.includes(m.id) ? [...p, m.id] : p.filter((x) => x !== m.id)))} />}
                      title={m.from} description={<span className="block truncate">{m.about}</span>} meta={<>{m.unread && <GlassStatusDot tone="blue" label="Unread" showLabel={false} />}{m.at}</>}
                      swipeActions={[{ label: 'Archive', icon: I(Archive02Icon), tone: 'blue', removes: true, onSelect: () => move([m.id], 'Archive') }, { label: m.unread ? 'Mark as read' : 'Mark as unread', icon: I(Mail01Icon), onSelect: () => change([m.id], { unread: !m.unread }) }, { label: 'Delete', icon: I(Delete02Icon), tone: 'red', removes: true, onSelect: () => move([m.id], 'Bin') }]} />
                  </GlassContextMenuTrigger><GlassContextMenuContent aria-label={m.from}>{items(m)}</GlassContextMenuContent></GlassContextMenu>)}
                </GlassItemGroup> : <GlassEmptyState size="sm" kind="done" title="Nothing here" />}
              </GlassScrollArea>
              <div className="absolute inset-x-0 bottom-3 px-3"><GlassActionBar count={picked.length} onClear={() => setPicked([])} size="md">
                <GlassToolbarButton priority={3} label="Archive" icon={I(Archive02Icon)} onSelect={() => move(picked, 'Archive')} />
                <GlassToolbarButton priority={2} label="Delete" icon={I(Delete02Icon)} onSelect={() => move(picked, 'Bin')} />
                <GlassToolbarMenu label="Move to" icon={I(FolderInputIcon)}>{FOLDERS.map(([f]) => <GlassMenuItem key={f} onSelect={() => move(picked, f)}>{f}</GlassMenuItem>)}</GlassToolbarMenu>
              </GlassActionBar></div>
            </div>
          </GlassResizablePanel>
          {preview && <GlassResizableHandle label="Resize the list" />}
          {preview && <GlassResizablePanel minSize={35}>
            {one ? <div className="flex h-full min-h-0 flex-col">
              <div className="flex items-center gap-2 p-3">
                <GlassButtonGroup aria-label="Message">
                  <GlassTooltip><GlassTooltipTrigger asChild><GlassButtonGroupItem aria-label="Archive" onClick={() => move([one.id], 'Archive')}>{I(Archive02Icon)}</GlassButtonGroupItem></GlassTooltipTrigger><GlassTooltipContent>Archive</GlassTooltipContent></GlassTooltip>
                  <GlassTooltip><GlassTooltipTrigger asChild><GlassButtonGroupItem aria-label="Bin" onClick={() => move([one.id], 'Bin')}>{I(Delete02Icon)}</GlassButtonGroupItem></GlassTooltipTrigger><GlassTooltipContent>Bin</GlassTooltipContent></GlassTooltip>
                  <GlassButtonGroupItem aria-label="Star" aria-pressed={one.star} onClick={() => change([one.id], { star: !one.star })}>{I(StarIcon)}</GlassButtonGroupItem>
                </GlassButtonGroup>
                <GlassPopover><GlassPopoverTrigger className="h-10">{I(AlarmClockIcon)}Snooze</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Snooze until</GlassPopoverTitle><GlassDatePicker aria-label="Until" withTime className="w-full" defaultValue="2026-12-28T09:00" /><GlassPopoverClose variant="solid" onClick={() => move([one.id], 'Archive')}>Snooze</GlassPopoverClose></GlassPopoverContent></GlassPopover>
                <GlassMenu><GlassMenuTrigger aria-label="More" className="ms-auto h-10 w-10 px-0">{I(MoreHorizontalIcon)}</GlassMenuTrigger><GlassMenuContent align="end">{items(one)}</GlassMenuContent></GlassMenu>
              </div>
              <GlassScrollArea aria-label="Letter" className="min-h-0 flex-1" contentClassName="px-6 pb-8">
                <h2 className="text-[22px] leading-7 font-semibold">{one.about}</h2>
                <div className="mt-3 flex items-center gap-3"><GlassAvatar name={one.from} aria-hidden /><GlassHoverCard><GlassHoverCardTrigger href="#who">{one.from}</GlassHoverCardTrigger><GlassHoverCardContent className="w-64"><p className="font-semibold">{one.from}</p><p className="text-sm opacity-70">Four letters this year</p><GlassButton size="sm" className="mt-3" onClick={() => setWrite(true)}>Write</GlassButton></GlassHoverCardContent></GlassHoverCard><span className="ms-auto text-sm opacity-70">{one.at}</span></div>
                {one.labels.length > 0 && <GlassChipGroup aria-label="Labels" className="mt-3">{one.labels.map((l) => <GlassChip key={l} onRemove={() => change([one.id], { labels: one.labels.filter((x) => x !== l) })} removeLabel={`Remove ${l}`}>{l}</GlassChip>)}</GlassChipGroup>}
                <GlassAlert className="mt-4" tone="orange" title="Pictures are not shown" dismissible actions={<GlassAlertAction onClick={() => toast('Shown')}>Show them</GlassAlertAction>}>They could tell the sender that you read this.</GlassAlert>
                <p className="mt-4 max-w-prose text-[15px] leading-6">{TEXT}</p><p className="mt-3 max-w-prose text-[15px] leading-6">{TEXT}</p>
                {one.files && <GlassAttachmentGroup lightbox className="mt-4" aria-label="Files"><GlassAttachment file={{ name: 'room.jpg', type: 'image/jpeg', size: 82000 }} src={pic(20)} alt="The room" /><GlassAttachment file={{ name: 'sea.jpg', type: 'image/jpeg', size: 92000 }} src={pic(200)} alt="The sea" /></GlassAttachmentGroup>}
                <GlassSeparator className="my-6" />
                <GlassCollapsible><GlassCollapsibleTrigger>Earlier in this conversation</GlassCollapsibleTrigger><GlassCollapsibleContent><p className="text-[15px] leading-6">{TEXT}</p></GlassCollapsibleContent></GlassCollapsible>
                <GlassField className="mt-6"><GlassFieldLabel>Reply</GlassFieldLabel><GlassRichTextEditor key={one.id} rows={3} className="w-full" /></GlassField>
                <div className="mt-3 flex gap-2"><GlassButton material="tinted" className="bg-[#0088ff] text-white" onClick={() => toast.promise(wait(900), { loading: 'Sending', success: 'Sent', error: 'Not sent' })}>Send</GlassButton><GlassButton icon={I(PrinterIcon)} iconPosition="start">Print</GlassButton></div>
              </GlassScrollArea>
            </div> : <GlassEmptyState title="No message chosen" className="h-full" />}
          </GlassResizablePanel>}
        </GlassResizablePanels>
      </GlassSidebarInset>
      <Compose open={write} setOpen={setWrite} sent={(s) => { log('sent', s); toast.success('Sent', { description: s }) }} />
      <GlassSheet side="end" open={settings} onOpenChange={setSettings}><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody><div className="grid gap-5"><Switch label="Notifications" checked /><GlassField><GlassFieldLabel>Density</GlassFieldLabel><GlassNativeSelect className="w-full" value={dense} onValueChange={(v) => setDense(v!)} options={[{ value: 'sm', label: 'Compact' }, { value: 'md', label: 'Normal' }]} /></GlassField><GlassField><GlassFieldLabel>Signature</GlassFieldLabel><GlassRichTextEditor rows={3} className="w-full" /></GlassField><GlassButton onClick={() => setRename(true)}>New folder…</GlassButton></div></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid">Save</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={!!snooze} onOpenChange={(o) => !o && setSnooze(null)}><GlassDialogContent><GlassDialogTitle>Snooze Until</GlassDialogTitle><GlassDateReel aria-label="Until" defaultValue="2026-12-28T09:00" minuteStep={5} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => move([snooze!], 'Archive')}>Snooze</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog open={rename} onOpenChange={setRename}><GlassDialogContent><GlassDialogTitle>New Folder</GlassDialogTitle><form method="dialog" className="contents" onSubmit={(e) => log('folder', new FormData(e.currentTarget).get('name'))}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" type="submit">Create</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
      <GlassToaster side="bottom" align="start" />
    </GlassSidebarProvider>
  )
}
