// A team's studio: workspaces in the sidebar, files in tabs, code in an editor, a save with mod+s, asked before a file closes.
import { useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Home01Icon, InboxIcon, Settings01Icon, UnfoldMoreIcon } from '@hugeicons/core-free-icons'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = globalThis as any; w.log = []; w.fail = false
type File = { value: string; label: string; lang: string; text: string; saved: string }
const f = (value: string, label: string, lang: string, text: string): File => ({ value, label, lang, text, saved: text })
const long = Array.from({ length: 60 }, (_, i) => `export const boat${i} = { pier: ${i % 7}, seats: ${i * 3} }`).join('\n')
const FILES: Record<string, File[]> = {
  harbour: [f('theme', 'theme.json', 'json', '{\n  "name": "Pier 4",\n  "radius": 28\n}'), f('boats', 'boats.ts', 'ts', long), f('css', 'styles.css', 'css', '.pier {\n  color: red;\n}'), f('page', 'page.html', 'html', '<h1>Pier</h1>')],
  studio: [f('notes', 'notes.txt', 'text', 'Buy paint')],
}
const SPACES = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'studio', name: 'North Studio', detail: '6 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }]
const icon = <HugeiconsIcon icon={File01Icon} />
const wait = (ms: number) => new Promise<void>((y, n) => setTimeout(() => (w.fail ? n(new Error('Offline')) : y()), ms))
export const Studio = () => {
  const [toast] = useState(() => createToaster()), [ask] = useState(() => createConfirm()), [asked, setAsked] = useState('')
  const [spaces, setSpaces] = useState(SPACES), [space, setSpace] = useState('harbour')
  const [files, setFiles] = useState(FILES), [at, setAt] = useState<Record<string, string | null>>({ harbour: 'theme', studio: 'notes' })
  const mine = files[space] ?? [], tab = at[space] ?? null, open = mine.find((x) => x.value === tab)
  const put = (next: File[]) => setFiles((all) => ({ ...all, [space]: next }))
  const edit = (value: string, change: Partial<File>) => setFiles((all) => ({ ...all, [space]: all[space].map((x) => (x.value === value ? { ...x, ...change } : x)) }))
  const problems = useMemo<GlassCodeProblem[]>(() => { if (open?.lang !== 'json') return []; try { JSON.parse(open.text); return [] } catch { return [{ line: 2, message: 'This is not JSON.' }] } }, [open])
  const save = () => { if (!open) return; const { value, text, label } = open; w.log.push('save ' + label); toast.promise(wait(500).then(() => edit(value, { saved: text })), { loading: `Saving ${label}`, success: `${label} saved`, error: 'Not saved' }) }
  useShortcut('mod+s', (e: any) => { e?.preventDefault?.(); save() })
  const go = async (next: string) => { w.log.push('go ' + next); await wait(700); setSpace(next); }
  const add = () => { const value = `new-${Object.values(files).flat().length}`; setFiles((all) => ({ ...all, [space]: [...(all[space] ?? []), f(value, 'untitled.ts', 'ts', '')] })); setAt((a) => ({ ...a, [space]: value })) }
  return (
    <GlassSidebarProvider className="min-h-svh">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassWorkspaceSwitcher workspaces={spaces} value={space} onValueChange={(n) => go(n).catch((e) => { toast.error('Could not open it'); throw e })} onAdd={() => { setSpaces((a) => [...a, { value: 'n' + a.length, name: 'New space', detail: 'Just you' }]) }}
            className="w-full"><GlassMenuItem><HugeiconsIcon icon={Settings01Icon} />Manage workspaces</GlassMenuItem></GlassWorkspaceSwitcher>
        </GlassSidebarHeader>
        <GlassSidebarContent><GlassSidebarMenu>{[['Files', Home01Icon], ['Inbox', InboxIcon]].map(([n, i]: any, k) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton current={!k}><HugeiconsIcon icon={i} />{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
      </GlassSidebar>
      <GlassSidebarInset className="min-w-0 flex-1 px-4 pb-24">
        <GlassPageHeader title={spaces.find((s) => s.value === space)!.name} description={`${mine.length} files open`} back={<GlassSidebarTrigger />}
          actions={<><GlassLikeButton variant="soft" size="lg" label="Star" count={12} onPressedChange={() => wait(300)} /><GlassSoftButton size="lg" variant="solid" disabled={!open || open.text === open.saved} onClick={save}>Save</GlassSoftButton></>} />
        <GlassBrowserTabs aria-label="Open files" items={mine.map((x): GlassBrowserTab => ({ value: x.value, label: x.label, icon, unsaved: x.text !== x.saved }))}
          onItemsChange={(items) => put(items.map((i) => mine.find((x) => x.value === i.value)!))} value={tab} onValueChange={(v) => setAt((a) => ({ ...a, [space]: v }))} onAdd={add}
          onClose={async (item) => { if (!item.unsaved) return true; setAsked(item.label); return ask() }}>
          {mine.map((x) => <GlassBrowserTabsPanel key={x.value} value={x.value} className="mt-4"><GlassCodeEditor title={x.label} lang={x.lang} value={x.text} onValueChange={(text) => edit(x.value, { text })} problems={x.value === tab ? problems : []} maxRows={16} /></GlassBrowserTabsPanel>)}
        </GlassBrowserTabs>
        {!mine.length && <p className="mt-6 px-4 text-sm opacity-70">Nothing is open.</p>}
        <div className="mt-6 grid gap-3">{Array.from({ length: 8 }, (_, i) => <div key={i} className="h-24 rounded-2xl bg-current/5 p-4 text-sm">Version {i + 1}</div>)}</div>
      </GlassSidebarInset>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {asked}?</GlassDialogTitle><GlassDialogDescription>What you wrote is not saved yet.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </GlassSidebarProvider>
  )
}
