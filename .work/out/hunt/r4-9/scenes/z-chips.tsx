import { useState } from 'react'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
const q = new URLSearchParams(location.search)
const all = ['Ana Beridze', 'Kofi', 'Yuki Tanaka', 'Mateo', 'Priya Nair', 'Omar Haddad', 'Inga', 'Lucía Ortega']
export default function S() {
  const [names, set] = useState(all)
  ;(window as any).names = set
  const g = q.get('g') ?? 'mx-auto max-w-md'
  const att = !!q.get('att')
  return (
    <div className={q.get('around') ?? 'p-6'}>
      {att ? (
        <GlassAttachmentGroup aria-label="Files" className={g}>
          {names.map((n) => <GlassAttachment key={n} file={{ name: n + '.pdf', size: 12000 }} onRemove={() => set((w) => w.filter((o) => o !== n))} />)}
        </GlassAttachmentGroup>
      ) : (
        <GlassChipGroup aria-label="Names" className={g}>
          {names.map((n) => <GlassChip key={n} onRemove={() => set((w) => w.filter((o) => o !== n))}>{n}</GlassChip>)}
        </GlassChipGroup>
      )}
      <p id="after">After</p>
    </div>
  )
}
