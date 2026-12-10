import { useState } from 'react'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
const all = ['Ana Beridze', 'Kofi', 'Yuki Tanaka', 'Mateo', 'Priya Nair', 'Omar Haddad', 'Inga', 'Lucia Ortega']
export default function S() {
  const [names, set] = useState(all); const [hid, setHid] = useState(false); const W = window as any; W.names = set; W.all = all; W.hid = setHid
  const rm = (n: string) => set((w) => w.filter((o) => o !== n))
  return <div className="flex w-[700px] flex-col gap-8 p-4">
    <div className="w-80" id="g1"><GlassChipGroup aria-label="N">{names.map((n) => <GlassChip key={n} data-k={'c' + n} onRemove={() => rm(n)}>{n}</GlassChip>)}</GlassChipGroup><p data-k="p1">After</p></div>
    <div className="w-80" id="g2"><GlassChipGroup aria-label="C" className="flex-col">{names.slice(0, 5).map((n) => <GlassChip key={n} data-k={'v' + n} onRemove={() => rm(n)}>{n}</GlassChip>)}</GlassChipGroup><p data-k="p2">After</p></div>
    <div id="g4" hidden={hid}><GlassChipGroup aria-label="H">{names.map((n) => <GlassChip key={n} data-k={'h' + n} onRemove={() => rm(n)}>{n}</GlassChip>)}</GlassChipGroup><p data-k="p4">After</p></div>
    <GlassAttachmentGroup aria-label="F">{names.slice(0, 4).map((n) => <GlassAttachment key={n} data-k={'a' + n} file={{ name: n + '.pdf', size: 12000 }} onRemove={() => rm(n)} />)}</GlassAttachmentGroup>
  </div>
}
