import { useState } from 'react'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const q = new URLSearchParams(location.search)
export default function S() {
  const [ids, set] = useState(['a', 'b', 'c', 'd', 'e'])
  ;(window as any).ids = set
  return (
    <div className="max-w-md p-6">
      {q.get('k') === 'item' ? (
        <GlassItemGroup aria-label="I">
          {ids.map((id) => <GlassItem key={id} title={'Item ' + id} description="A line about it" swipeActions={[{ label: 'Archive', icon: <b>A</b>, tone: 'blue', removes: true, onSelect: () => set((w) => w.filter((o) => o !== id)) }] as any} />)}
        </GlassItemGroup>
      ) : <GlassFileUpload aria-label="F" multiple upload={() => new Promise((r) => setTimeout(() => r(1), 200))} />}
      <p id="after">After</p>
    </div>
  )
}
