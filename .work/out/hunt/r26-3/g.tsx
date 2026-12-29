import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const State = ({ v }: any) => <pre id="state">{JSON.stringify(v)}</pre>
export const Late = () => { const [items, set] = useState<any[]>([{ id: 'mug', title: 'Mug', price: 24, quantity: 1 }, { id: 'b', title: 'Book', price: 7, quantity: 9 }]); const [asked, setA] = useState<any[]>([])
  return <><GlassShoppingCart className="max-w-sm" items={items} onQuantityChange={async (id, q) => { setA((a) => [...a, q]); await wait(400); set((all) => all.map((i) => i.id === id ? { ...i, quantity: q } : i)) }} onRemove={(id) => set((a) => a.filter((i) => i.id !== id))} /><State v={[items.map((i) => i.quantity), asked]} /></> }
export const Code = () => <div className="flex flex-col gap-4"><p>Text</p><GlassCodeEditor aria-label="tall" maxRows={200} defaultValue={Array.from({ length: 90 }, (_, i) => `const line${i} = ${i}`).join('\n')} lang="ts" /><GlassCodeEditor aria-label="small" maxRows={8} defaultValue={Array.from({ length: 60 }, (_, i) => `const line${i} = ${i}`).join('\n')} lang="ts" /><footer>foot</footer></div>
export const Data = () => <div className="flex max-w-md flex-col gap-4 text-neutral-900 dark:text-white"><GlassLeaderboard items={[{ id: '1', name: 'Ana', score: '980' as any }, { id: '2', name: 'Ben', score: null }, { id: '3', name: 'Cy', score: '1200' as any }]} />
  <GlassGanttChart aria-label="Api" now="2026-12-29" tasks={[{ value: 'a', label: 'Angebotserstellung', start: '2026-12-21T09:00:00Z', end: '2026-12-29T17:00:00Z', progress: '50' as any }, { value: 'b', label: 'Bau', start: '2027-01-02', after: 'a' }]} /><GlassStorageMeter label="Datenträgerbereinigung" max={'128000000000' as any} data={[{ label: 'Fotos', value: '41000000000' as any }]} /><GlassActivityFeed aria-label="f" items={[]} /><GlassActivityFeed aria-label="g" items={[{ id: '1', people: [], action: 'System restarted', time: '2026-12-28 10:00' }]} /><GlassCommentThread aria-label="c" comments={[]} onSend={() => {}} /></div>
export const Kiosk = () => { const [v, setV] = useState(''); return <div className="h-[1200px]"><GlassInput aria-label="Name" inputMode="none" value={v} onValueChange={setV} /><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your name</GlassDialogTitle><GlassInput aria-label="Inner" inputMode="none" className="w-full" /><GlassVirtualKeyboard size="sm" className="w-full" /></GlassDialogContent></GlassDialog><GlassButton>x</GlassButton><GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></div> }
