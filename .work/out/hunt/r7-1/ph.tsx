import { Suspense, use as useP, useState, useTransition } from 'react'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
const w: any = typeof window === 'undefined' ? {} : window
const say = (...a: any[]) => (w.log ??= []).push(Math.round(performance.now()) + ' ' + a.join(' '))
const F: any = {
  phone: (v: any, s: any) => <GlassPhoneInput aria-label="f" value={v} onValueChange={s} />,
  prompt: (v: any, s: any) => <GlassPromptInput aria-label="f" onSend={() => {}} value={v} onValueChange={s} {...({} as any)} />,
  rich: (v: any, s: any) => <GlassRichTextEditor aria-label="f" value={v} onValueChange={s} />,
}
const out: any = {}
const cache = new Map<string, any>()
const get = (k: string) => { if (!cache.has(k)) cache.set(k, new Promise((r) => setTimeout(() => r(k), 150))); return cache.get(k) }
const Hits = ({ q }: any) => <p>{q ? useP(get(q)) as string : 'none'}</p>
for (const k in F) {
  for (const ms of [100, 400, 800]) out[`late${ms}-${k}`] = () => { const [q, s] = useState(''); w.v = q; return <div className="grid w-80">{F[k](q, (v: any) => setTimeout(() => { say('set', v); s(v) }, ms))}</div> }
  out['nav-' + k] = () => { const [q, s] = useState(''); const [, start] = useTransition(); w.v = q; return <Suspense fallback="gone"><div className="grid w-80">{F[k](q, (v: any) => { say('told', v); start(() => s(v)) })}<Hits q={q} /></div></Suspense> }
  out['act-' + k] = () => { const [q, s] = useState(''); const [, start] = useTransition(); w.v = q; return <div className="grid w-80">{F[k](q, (v: any) => { start(async () => { await new Promise((r) => setTimeout(r, 200)); start(() => s(v)) }) })}</div> }
}
export default out
