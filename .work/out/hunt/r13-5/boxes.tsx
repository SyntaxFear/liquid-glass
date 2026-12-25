// @ts-nocheck
import * as React from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = new URLSearchParams(location.search).get('w')
const H = { ar: ['الإعدادات', 'الرسائل', 'ملاحظات'], he: ['הגדרות', 'הודעות', 'הערות'], de: ['Einstellungen', 'Nachrichten', 'Notizen'], fi: ['Asetukset', 'Viestit', 'Muistiot'] }[w] ?? ['Settings', 'Messages', 'Notes']
const M = ({ children }) => <main className="p-4 text-[15px] text-neutral-900 dark:text-white">{children}</main>
const Tabbed = ({ children }) => { const [v, s] = React.useState('a'); return <div className="flex w-full flex-col gap-4"><GlassTabs aria-label="Views" size="sm" value={v} onValueChange={s} options={[{ value: 'a', label: H[0] }, { value: 'b', label: H[1] }]} /><div role="tabpanel" data-in="">{v === 'a' ? children : 'Two'}</div></div> }
const B = {
  tabs: ({ children }) => <M><Tabbed>{children}</Tabbed></M>,
  card: ({ children }) => <M><GlassCard className="w-full p-5"><h3 className="mb-3 font-semibold">{H[2]}</h3><div data-in="">{children}</div></GlassCard></M>,
  pills: ({ children }) => <M><GlassAccordion defaultValue="a" className="w-full"><GlassAccordionList aria-label="A"><GlassAccordionItem value="a"><GlassAccordionTrigger>{H[0]}</GlassAccordionTrigger><GlassAccordionContent><div data-in="">{children}</div></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>{H[1]}</GlassAccordionTrigger><GlassAccordionContent>Two</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></M>,
  tiles: ({ children }) => <M><GlassAccordion variant="tiles" defaultValue="a" className="w-full"><GlassAccordionItem value="a"><GlassAccordionTrigger>{H[0]}</GlassAccordionTrigger><GlassAccordionContent><div data-in="">{children}</div></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>{H[1]}</GlassAccordionTrigger><GlassAccordionContent>Two</GlassAccordionContent></GlassAccordionItem></GlassAccordion></M>,
  grid: ({ children }) => <M><div className="grid gap-4 sm:grid-cols-2" data-in="">{children}<p>{H[1]}</p></div></M>,
  flex: ({ children }) => <M><div className="flex items-start gap-3" data-in=""><span>{H[2]}</span>{children}</div></M>,
  col: ({ children }) => <M><div className="flex flex-col gap-3" data-in=""><h3 className="font-semibold">{H[2]}</h3>{children}</div></M>,
  sheet: ({ children }) => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>{H[0]}</GlassSheetTitle><GlassSheetBody><div data-in="">{children}</div></GlassSheetBody></GlassSheetContent></GlassSheet>,
  dialog: ({ children }) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>{H[0]}</GlassDialogTitle><div data-in="">{children}</div></GlassDialogContent></GlassDialog>,
}
export const Box = ({ of, children }) => { const X = B[of]; return <div data-stage=""><X>{children}</X></div> }
