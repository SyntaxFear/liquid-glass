import { useState, startTransition, useEffect, useRef } from 'react'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassMenubar, GlassMenubarMenu, GlassMenubarTrigger, GlassMenubarContent } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenu, GlassMenuTrigger, GlassMenuContent } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassTable, GlassTableHeader, GlassTableBody, GlassTableRow, GlassTableHead, GlassTableCell } from '@/components/liquid-glass/glass-table'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v?: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const names = ['Home', 'All customers', 'Ägypten & Türkiye', 'Invoices of the year', 'Nr. 20481']
const I = <svg viewBox="0 0 24 24"><path d="M4 4h16" /></svg>
const Box = ({ id, children }: any) => <div data-box={id} className="min-w-0">{children}</div>
export default {
  bars: () => { const [n, s] = useState(300.0); const [k, sk] = useState(0); w.size = s; w.name = sk; const c = useRef(0); c.current++; w.renders = c.current
    return <div className="grid gap-3" style={{ width: n }}>{['w-fit', 'max-w-full', 'sm:w-fit', 'w-auto mx-auto', ''].flatMap((x) => (['plain', 'glass'] as const).map((v) => <Box key={x + v} id={'crumb ' + v + ' ' + x}><GlassBreadcrumb variant={v} className={x}>{names.map((t, i) => <GlassBreadcrumbItem key={t} href="#">{i === 1 ? t + 'x'.repeat(k) : t}</GlassBreadcrumbItem>)}</GlassBreadcrumb></Box>))}
      {['w-fit', 'max-w-full', ''].map((x) => <Box key={x} id={'menubar ' + x}><GlassMenubar className={x}>{['File', 'Edit', 'View', 'History'].map((t) => <GlassMenubarMenu key={t}><GlassMenubarTrigger>{t}</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem>One</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>)}</GlassMenubar></Box>)}
      {['', 'w-fit'].map((x) => <Box key={x} id={'toolbar ' + x}><GlassToolbar aria-label="t" className={x}>{['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Find'].map((t) => <GlassToolbarButton key={t} label={t} icon={I} />)}</GlassToolbar></Box>)}
      <Box id="table"><GlassTable stickyColumn stickyHeader><GlassTableHeader><GlassTableRow><GlassTableHead>A rather long customer</GlassTableHead><GlassTableHead>City</GlassTableHead><GlassTableHead numeric>Amount</GlassTableHead><GlassTableHead>State</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>Ines Duarte of Lisbon</GlassTableCell><GlassTableCell>Lisbon</GlassTableCell><GlassTableCell numeric>12,000</GlassTableCell><GlassTableCell>Paid</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable></Box></div> },
  items: () => { const [r, s] = useState(['a', 'b', 'c', 'd']); const [ver, sv] = useState(0); w.set = s; const act = (x: string) => [
    { label: 'Archive', icon: I, onSelect: () => startTransition(() => s((l) => l.filter((y) => y !== x))) },
    { label: 'Refetch', icon: I, onSelect: () => setTimeout(() => { s((l) => l.filter((y) => y !== x)); sv((n) => n + 1) }, 200) },
    { label: 'Top', icon: I, onSelect: () => s((l) => [x, ...l.filter((y) => y !== x)]) },
    { label: 'Fail', icon: I, onSelect: () => Promise.reject(new Error('server')) } ]
    return <GlassItemGroup aria-label="l" className="w-80">{r.map((x) => <GlassItem key={x + (w.rekey ? ver : '')} title={'Row ' + x} swipeActions={act(x)} />)}</GlassItemGroup> },
} as any
