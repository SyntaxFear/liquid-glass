import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const S = [['Ana', 'Soprano'], ['Bea', 'Soprano'], ['Cleo', 'Soprano'], ['Dora', 'Alto'], ['Eva', 'Alto'], ['Fay', 'Alto'], ['Gio', 'Tenor'], ['Hugo', 'Tenor'], ['Ivo', 'Bass'], ['Jan', 'Bass']].map(([n, v]) => ({ value: n, label: n, group: v }))
const L = () => <div className="flex flex-col gap-4"><GlassTransferList aria-label="Who" options={S} defaultValue={[]} className="h-60" /><GlassListbox aria-label="One" options={S} className="h-40" /></div>
const Words = () => <div className="p-6 text-neutral-900 dark:text-white"><div className="absolute top-20 left-1/3 size-60 rounded-full bg-[#30d158]" />{Array.from({ length: 12 }, (_, i) => <p key={i}>Some words of the page that lie under the pane, line {i}</p>)}</div>
export const Sheet = () => <><Words /><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassSheetBody><L /></GlassSheetBody></GlassSheetContent></GlassSheet></>
export const Dialog = () => <><Words /><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><L /></GlassDialogContent></GlassDialog></>
export const Panel = () => <><Words /><GlassPanel className="p-5"><L /></GlassPanel></>
export const Card = () => <><Words /><GlassCard className="p-5 w-full"><L /></GlassCard></>
export const Page = () => <><Words /><L /></>

export const Tab = () => <><Words /><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Table</GlassDialogTitle><GlassTable aria-label="T" className="h-60"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>Voice</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{S.map((s) => <GlassTableRow key={s.value}><GlassTableCell>{s.label}</GlassTableCell><GlassTableCell>{s.group}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></GlassDialogContent></GlassDialog></>
