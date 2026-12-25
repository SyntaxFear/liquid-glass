import { useState } from 'react'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const all = Array.from({ length: 14 }, (_, i) => ({ id: 'v' + i, name: 'Name ' + i }))
const W = window as any
export default function S() {
  const [rows, set] = useState(all)
  W.rows = set
  return (
    <div className="relative w-full overflow-clip p-4" style={{ height: 420 }}>
      <div className="absolute inset-0">{Array.from({ length: 21 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * 20, height: 10, background: ['#e33', '#36f', '#2a4'][i % 3] }} />)}</div>
      <div className="relative">
        {W.kind === 'att' ? <GlassAttachmentGroup aria-label="F">{rows.map((n) => <GlassAttachment key={n.id} file={{ name: n.name + '.pdf', size: 12000 }} onRemove={() => {}} />)}</GlassAttachmentGroup>
        : <GlassChipGroup aria-label="N">{rows.map((n) => <GlassChip key={n.id} onRemove={() => {}}>{n.name}</GlassChip>)}</GlassChipGroup>}
        <div className="mt-4 flex items-center gap-4"><GlassButton surface="liquid" size="lg">Glass under it</GlassButton><GlassCard surface="clear" className="p-6">A card under it</GlassCard></div>
      </div>
    </div>
  )
}
