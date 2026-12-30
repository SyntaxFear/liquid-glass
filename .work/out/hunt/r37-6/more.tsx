import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon, Folder01Icon } from '@hugeicons/core-free-icons'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, createDrawerController } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
const w = (typeof window === 'undefined' ? {} : window) as any
async function openPdf({ src }: GlassPdfRequest<File>) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ data: await src.arrayBuffer() }).promise }
const people = [{ value: 'a', name: 'Nino Kapanadze', email: 'nino@home.example' }, { value: 'b', name: 'Café Mzia', email: 'till@cafemzia.example' }]
type N = { id: string; name: string; n: number; children?: N[] }
const rows: N[] = [{ id: 'food', name: 'Food', n: 3, children: [{ id: 'mk', name: 'Market', n: 1 }, { id: 'cf', name: 'Coffee', n: 2 }] }, { id: 'tr', name: 'Travel', n: 3, children: [{ id: 'tn', name: 'Train', n: 1 }, { id: 'tm', name: 'Tram', n: 2 }] }]
const cols = [{ accessor: 'name' as const, header: 'Name' }, { accessor: 'n' as const, header: 'N', align: 'end' as const, width: 60 }]
const share = createDrawerController()
/** The back office: sidebar with the account at its foot. */
export const Office = () => {
  const [me, setMe] = useState('a')
  const [tab, setTab] = useState('list')
  const [likes, setLikes] = useState({ n: 128, on: false })
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<string[]>(['tn'])
  const [log, setLog] = useState<any[]>([{ id: 1, event: 'open' }])
  const [file, setFile] = useState<File | null>(null)
  w.setQ = setQ; w.tick = () => setLog((l) => [{ id: l.length + 1, event: 'paid', amount: l.length * 3 }, ...l]); w.sel = sel
  useEffect(() => { void fetch('/guide.pdf').then((r) => r.blob()).then((b) => { w.pdf = new File([b], 'a.pdf') }) }, [])
  w.setFile = () => setFile(w.pdf)
  const user = people.find((p) => p.value === me)!
  const shown = useMemo(() => (q ? rows.flatMap((r) => { const c = r.children!.filter((x) => x.name.toLowerCase().includes(q)); return c.length ? [{ ...r, children: c }] : [] }) : rows), [q])
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassSidebar>
        <GlassSidebarContent aria-label="Office"><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton current><HugeiconsIcon icon={Folder01Icon} />Overview</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarContent>
        <GlassSidebarFooter><GlassUserMenu user={user} side="top" align="start" trigger={<GlassSidebarMenuButton size="lg" tooltip={user.name}><GlassAvatar name={user.name} className="size-8" aria-hidden /><span className="min-w-0 leading-[18px]"><span className="block truncate">{user.name}</span><span className="block truncate text-xs font-normal opacity-70">{user.email}</span></span></GlassSidebarMenuButton>}><GlassUserMenuAccounts accounts={people} value={me} onValueChange={setMe} /></GlassUserMenu></GlassSidebarFooter>
      </GlassSidebar>
      <GlassSidebarInset className="flex min-w-0 flex-col gap-5 p-4">
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-xl font-semibold">Overview</h1>
          <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => share.open()}>Share this</GlassMenuItem></GlassMenuContent></GlassMenu></div>
        <GlassLikeButton count={likes.n} pressed={likes.on} onPressedChange={async (on) => { await new Promise((r) => setTimeout(r, 200)); setLikes((l) => ({ n: l.n + (on ? 1 : -1) + 4, on })) }} />
        <GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'list', label: 'List' }, { value: 'map', label: 'Shares' }]} />
        <div hidden={tab !== 'list'}><GlassTreeTable aria-label="Rows" columns={cols} data={shown} defaultExpanded={['food', 'tr']} selectable selected={sel} onSelectedChange={setSel} /></div>
        <div hidden={tab !== 'map'}><GlassTreemap aria-label="Shares" data={rows.map((r) => ({ label: r.name, children: r.children!.map((c) => ({ label: c.name, value: c.n })) }))} height={200} /></div>
        <div className="flex flex-wrap gap-3">
          <GlassDialog><GlassDialogTrigger>Edit rule</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rule</GlassDialogTitle><GlassCodeEditor aria-label="Rule" lang="json" defaultValue={'{\n  "a": 1\n}'} /></GlassDialogContent></GlassDialog>
          <GlassSheet><GlassSheetTrigger>Log</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Log</GlassSheetTitle><GlassJsonViewer title="Live" data={log} defaultExpanded={2} className="h-72" /></GlassSheetContent></GlassSheet>
          <GlassDialog><GlassDialogTrigger>Read file</GlassDialogTrigger><GlassDialogContent className="max-w-3xl"><GlassDialogTitle>File</GlassDialogTitle><GlassPdfViewer src={file} load={openPdf} className="h-96" /></GlassDialogContent></GlassDialog>
        </div>
        <GlassCard className="p-4"><GlassFlipClock className="w-full" aria-label="Here" /></GlassCard>
        <GlassShareSheet controller={share}><GlassShareSheetContent title="Overview"><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
        <GlassButton><HugeiconsIcon icon={File02Icon} />End</GlassButton>
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}
