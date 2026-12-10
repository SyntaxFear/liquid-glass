import { GlassCard } from '@/components/liquid-glass'
import { GlassButton } from '@/components/liquid-glass'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
const T = ({ variant }: { variant?: 'bare' }) => (
  <GlassTable variant={variant} stickyHeader stickyColumn className="max-h-44" aria-label="T">
    <GlassTableHeader><GlassTableRow>{'abcdefgh'.split('').map((c) => <GlassTableHead key={c}>Column {c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader>
    <GlassTableBody>{[1, 2, 3, 4, 5, 6, 7].map((r) => <GlassTableRow key={r} selected={r === 3}>{'abcdefgh'.split('').map((c) => <GlassTableCell key={c}>Cell {c}{r}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody>
  </GlassTable>
)
export default function Demo() {
  return (
    <div className="relative isolate flex w-full flex-col items-center gap-4 overflow-clip rounded-[28px] bg-[#7dd3fc] p-4">
      <div aria-hidden className="absolute -bottom-10 -left-10 -z-10 size-72 rounded-full bg-[#134e4a]" />
      <GlassCard className="w-full max-w-md"><T variant="bare" /></GlassCard>
      <GlassDialog>
        <GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>All of it</GlassDialogTitle>
          <div className="flex flex-col gap-3">
            <T />
            <GlassItemGroup aria-label="I"><GlassItem title="One" description="Pressed" onClick={() => {}} selected /><GlassItem title="Two" description="Menu" onClick={() => {}} swipeActions={[{ label: 'Delete', icon: 'x', tone: 'red', onSelect: () => {} }]} /></GlassItemGroup>
            <GlassDescriptionList><GlassDescriptionItem label="Name" copy>Ana</GlassDescriptionItem></GlassDescriptionList>
          </div>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
