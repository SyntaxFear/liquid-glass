import { useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a)
const wav = (s: number) => { const n = 8000 * s, b = new DataView(new ArrayBuffer(44 + n)); const w = (o: number, t: string) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) }
const eps = ['One', 'Two', 'Three'].map((t, i) => ({ id: t, title: `Episode ${t}`, artist: 'Night Talk', src: wav(2), duration: 2 + i * 0 }))
const names = ['Ana Beridze', 'Yuki Ono', 'Tom Hale', 'Lena Vogt', 'Kwame Mensah']
export function Pod() {
  const [list, setList] = useState(eps), [feed, setFeed] = useState<any[]>(() => names.map((n, i) => ({ id: `l${i}`, people: [{ name: n }], action: 'liked Episode One', group: 'one', time: Date.now() - (i + 1) * 60e3 })).concat(Array.from({ length: 14 }, (_, i) => ({ id: `c${i}`, people: [{ name: names[i % 5] }], action: 'wrote a word', body: 'It is a fine one, and I heard it twice on the way.', time: Date.now() - (30 + i * 200) * 60e3 } as any)))), [notes, setNotes] = useState('')
  W.like = (n: string) => setFeed((f) => [{ id: `x${f.length}`, people: [{ name: n }], action: 'liked Episode One', group: 'one', time: Date.now(), unread: true }, ...f]); W.readAll = () => setFeed((f) => f.map((e) => ({ ...e, unread: false })))
  return <div className="min-h-screen bg-white p-4 text-neutral-900 dark:bg-[#1c1c1e] dark:text-white"><div className="mx-auto grid max-w-md grid-cols-1 gap-4">
    <GlassPlaylist title="To check" tracks={list} speeds={[1, 2]} onValueChange={(v) => log('ep', v)} onRepeatChange={(r) => log('repeat', r)} onShuffleChange={(s) => log('shuffle', s)} />
    <div className="flex gap-2"><GlassButton onClick={() => setList([...eps].reverse())}>Newest first</GlassButton><GlassSheet><GlassSheetTrigger>What happened</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>What happened</GlassSheetTitle><GlassSheetBody><GlassActivityFeed aria-label="What happened" hold items={feed} /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
    <GlassCodeEditor title="notes.json" lang="json" rows={3} value={notes} onValueChange={setNotes} /><GlassTextarea aria-label="Other" /><GlassVirtualKeyboard className="w-full" extra={['{', '"', '[']} />
  </div></div> }
