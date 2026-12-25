import { useState } from 'react'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
const q = new URLSearchParams(location.search)
const all = ['Ana Beridze', 'Kofi', 'Yuki Tanaka', 'Mateo', 'Priya Nair', 'Omar Haddad', 'Inga', 'Lucía Ortega'].slice(0, +(q.get('n') ?? 8))
export default function S() {
  const [names, set] = useState(all)
  const [beside, setBeside] = useState('x')
  Object.assign(window as any, { names: set, beside: setBeside })
  const g = q.get('g') ?? ''
  return (
    <div className="h-[1600px] pt-40"><div id="around" className={q.get('around') ?? 'p-6'}>
      {q.get('b') && <span id="b">{beside}</span>}
      {q.get('att') ? <GlassAttachmentGroup aria-label="Files" layout={q.get('strip') ? 'strip' : 'wrap'} className={g}>{names.map((n) => <GlassAttachment key={n} file={{ name: n + '.pdf', size: 12000 }} onRemove={() => {}} />)}</GlassAttachmentGroup>
      : <GlassChipGroup aria-label="Names" className={g}>{names.map((n) => <GlassChip key={n} onRemove={() => {}}>{n}</GlassChip>)}</GlassChipGroup>}
    </div><p id="after">After</p></div>
  )
}
