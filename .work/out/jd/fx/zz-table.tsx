import { GlassCard } from '@/components/liquid-glass'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, GlassTableFooter } from '@/components/liquid-glass/glass-table'
const cols = Array.from({ length: 12 }, (_, i) => 'Col ' + (i + 1))
const T = (p: any) => <GlassTable stickyHeader stickyColumn {...p}><GlassTableHeader><GlassTableRow>{cols.map((c) => <GlassTableHead key={c}>{c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader><GlassTableBody>{Array.from({ length: 100 }, (_, r) => <GlassTableRow key={r} selected={r % 7 === 3}>{cols.map((c, i) => <GlassTableCell key={c}>{i ? `value ${r}.${i}` : `Row ${r}`}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody><GlassTableFooter><GlassTableRow>{cols.map((c) => <GlassTableCell key={c}>Sum</GlassTableCell>)}</GlassTableRow></GlassTableFooter></GlassTable>
export default function Demo() {
  return <div className="flex w-full flex-col gap-6">
    <div className="relative isolate overflow-clip rounded-[28px] bg-[#cfe6f5] p-6 dark:bg-[#12324a]">
      <span aria-hidden className="absolute -bottom-10 -left-10 -z-10 size-72 rounded-full bg-[#c2410c]" /><span aria-hidden className="absolute -right-16 -top-10 -z-10 size-72 rounded-full bg-[#6d28d9]" />
      <GlassCard className="w-full"><T variant="bare" className="max-h-72" /></GlassCard>
    </div>
    <div className="relative isolate overflow-clip rounded-[28px] bg-[#cfe6f5] p-6 dark:bg-[#12324a]">
      <span aria-hidden className="absolute -bottom-10 -left-10 -z-10 size-72 rounded-full bg-[#c2410c]" /><span aria-hidden className="absolute -right-16 -top-10 -z-10 size-72 rounded-full bg-[#6d28d9]" />
      <T className="max-h-72" />
    </div>
  </div>
}
