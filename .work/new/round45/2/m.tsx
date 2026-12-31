import { useState } from 'react'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
export function Board() {
  const [list, setList] = useState(['Bread and cheese', 'Call Nino', 'The boat leaves at five from the third pier, bring the papers', 'Keys', 'Coffee', 'Tickets', 'A gift for Ana', 'Water the plants'])
  return <GlassMasonryGrid role="list" aria-label="Notes">{list.map((t) => <GlassPanel key={t} role="listitem" className="p-5"><button data-del="" onClick={() => setList(list.filter((n) => n !== t))}>Delete</button><p>{t}</p></GlassPanel>)}</GlassMasonryGrid>
}
