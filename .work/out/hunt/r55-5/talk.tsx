import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const B: any[] = Array.from({ length: 7 }, (_, i) => ({ id: `${i}`, parentId: i % 2 ? `${i - 1}` : undefined, author: ['Ruth Vogel', 'Nia Adeyemi', 'Leo Marchetti'][i % 3], time: Date.now() - 9e6 + i * 1e5, body: `Number ${i}: look at the black line, and not at the wall, until the flags are over you.`, mine: i === 6 }))
function T() { const [l, set] = useState(B); const [n, setN] = useState(0); return <GlassCommentThread aria-label="Talk" comments={toCommentTree(l)} onEdit={async () => { await new Promise((r) => setTimeout(r, 300)); throw new Error('x') }} onSend={async (body, to) => { await new Promise((r) => setTimeout(r, 300)); setN(n + 1); if (n === 0) throw new Error('x'); set((a) => [...a, { id: `n${a.length}`, parentId: to?.id, author: 'Tea', mine: true, time: Date.now(), body }]) }} /> }
export function Page() { return <div className="mx-auto max-w-xl px-4 pb-4"><p className="h-40">An article.</p><T /></div> }
export function Sheet() { const [o, set] = useState(false); return <div className="p-6"><GlassButton onClick={() => set(true)}>Talk</GlassButton><GlassSheet open={o} onOpenChange={set}><GlassSheetContent><GlassSheetTitle>Talk</GlassSheetTitle><GlassSheetBody><T /></GlassSheetBody></GlassSheetContent></GlassSheet></div> }
