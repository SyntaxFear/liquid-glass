import { useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const S = ({ tip }: { tip: boolean }) => { const [items, set] = useState<any[]>([{ id: '1', people: [{ name: 'Ana' }], action: 'came', time: Date.now() }]); const add = (name: string, mine: boolean) => set((l) => [{ id: `${l.length + 1}`, people: [{ name }], action: 'wrote', time: Date.now(), mine }, ...l])
  return <main className="w-96 p-4 pt-12"><GlassActivityFeed aria-label="F" hold={tip ? !items[0].mine : true} items={items} /><GlassButton onClick={() => add('You', true)}>Post</GlassButton><GlassButton onClick={() => add('Luka', false)}>Other</GlassButton></main> }
export const Now = () => <S tip={false} />
export const Tip = () => <S tip />
