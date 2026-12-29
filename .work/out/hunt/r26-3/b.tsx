import { useEffect, useState } from 'react'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const kept = <T,>(k: string, d: T): [T, (f: T | ((v: T) => T)) => void] => { const [v, s] = useState<T>(() => JSON.parse(localStorage.getItem(k) ?? 'null') ?? d); useEffect(() => localStorage.setItem(k, JSON.stringify(v))); return [v, s] }
export const Article = () => {
  const [list, setList] = kept<any[]>('comments', [
    { id: 1, author: 'Ana Beridze', time: '2026-12-28T10:00:00Z', body: 'Is the road open?\n\nI want to come on Friday, see https://example.com/a/very/long/address/that/goes/on/and/on/without/end.html' },
    { id: 2, parentId: 1, author: 'Mina Sato', time: '2026-12-28T11:00:00Z', body: 'Yes.', mine: true },
  ])
  const [fail, setFail] = useState(false)
  return <article className="mx-auto flex max-w-2xl flex-col gap-6 text-neutral-900 dark:text-white">
    <h1 className="text-3xl font-semibold">The road to Zemo</h1>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassTestimonial name="Ana Beridze" lines={3} rating={5}>The oven went at six in the morning. We were open again by noon, and I have told everyone in the street about it since, because nobody else came on a Sunday, and nobody else would have had the part with them in the car.</GlassTestimonial>
      <GlassTestimonial name="Ben" lines={3}>Good.</GlassTestimonial></div>
    <GlassButton onClick={() => setFail(!fail)}>{fail ? 'Server is down' : 'Server is up'}</GlassButton>
    <GlassCommentThread aria-label="Comments" comments={toCommentTree(list as any)}
      onSend={async (body, to) => { await wait(400); if (fail) throw new Error('no'); setList((all) => [...all, { id: Date.now(), parentId: (to as any)?.id, author: 'Mina Sato', time: new Date().toISOString(), body, mine: true }]) }}
      onLike={(c: any, liked) => setList((all) => all.map((x) => x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x))}
      onEdit={async (c: any, body) => { await wait(400); setList((all) => all.map((x) => x.id === c.id ? { ...x, body, edited: true } : x)) }}
      onRemove={(c: any) => setList((all) => all.filter((x) => x.id !== c.id))} />
    <pre id="state" className="text-xs whitespace-pre-wrap wrap-anywhere">{JSON.stringify(list.map((l) => [l.parentId, l.body.slice(0, 30), l.liked, l.likes]))}</pre>
    <footer>foot</footer></article>
}
const MIN = 60_000
export const Cook = () => {
  const [time, setTime] = kept<number | null>('time', 45 * MIN)
  const [sent, setSent] = useState('')
  const [n, setN] = useState(0)
  return <div className="flex flex-col items-start gap-5 text-neutral-900 dark:text-white">
    <div className="flex flex-wrap items-center gap-4"><GlassDurationPicker aria-label="Cook for" value={time} step={5} onValueChange={(v) => (setTime(v), setN((x) => x + 1))} />
    <GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * MIN} max={10 * MIN} /></div>
    <div className="flex gap-2"><GlassButton onClick={() => setTime(90 * MIN)}>1 h 30</GlassButton><GlassButton onClick={() => setTime(null)}>None</GlassButton></div>
    <GlassDialog><GlassDialogTrigger>New timer</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New timer</GlassDialogTitle>
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
        <GlassField name="d"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker units={['days', 'hours', 'minutes']} defaultValue={MIN * 1500} className="w-full" /></GlassField>
        <GlassButton type="submit">Start</GlassButton><GlassButton type="reset">Reset</GlassButton></form></GlassDialogContent></GlassDialog>
    <pre id="state" className="whitespace-pre-wrap wrap-anywhere">{String(time === null ? null : time / MIN)} {n} {sent}</pre>
  </div>
}
const STOP = new Set('the and a of to it is was we i in for'.split(' '))
export const Words = () => {
  const [text, setText] = useState('We loved the quiet garden and the quiet breakfast in the garden. Breakfast was long, the garden was green, and it was quiet.')
  const [side, setSide] = useState('a')
  const count: Record<string, number> = {}
  for (const w of text.toLowerCase().match(/\p{L}+/gu) ?? []) if (!STOP.has(w)) count[w] = (count[w] ?? 0) + 1
  const data = Object.entries(count).map(([label, value]) => ({ label, value }))
  return <div className="flex flex-col gap-5 text-neutral-900 dark:text-white"><h1 className="text-2xl font-semibold">What guests wrote</h1>
    <GlassTextarea aria-label="Text" value={text} onValueChange={setText} />
    <GlassTabs aria-label="which" value={side} onValueChange={setSide} options={[{ value: 'a', label: 'Text' }, { value: 'b', label: 'Phrases' }, { value: 'c', label: 'One' }, { value: 'd', label: 'None' }]} />
    <GlassWordCloud aria-label="Words" data={side === 'a' ? data : side === 'b' ? [{ label: 'Sehr freundliches Personal', value: 90 }, { label: 'Frühstück', value: 88 }, { label: 'Lebensmittelgeschäft nebenan', value: 60 }, { label: '静かな庭', value: 40 }, { label: 'წყნარი ბაღი', value: 30 }, { label: '👍', value: 30 }] : side === 'c' ? [{ label: 'quiet', value: 3 }] : []} />
    <div className="grid grid-cols-2 gap-4"><GlassWordCloud aria-label="L" height={160} data={data} className="border" /><GlassWordCloud aria-label="R" height={160} data={data.slice(0, 5)} className="border" /></div><footer>foot</footer></div>
}
