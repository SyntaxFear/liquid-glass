import { useState } from 'react'
import { flushSync } from 'react-dom'
import { K, room } from './kit'
const w = (typeof window === 'undefined' ? {} : window) as any
const CB: any = { treemap: ['active', 'onActiveChange'], hotspot: ['open', 'onOpenChange'], poll: ['value', 'onValueChange'], 'onboarding-checklist': ['value', 'onValueChange'], 'pdf-viewer': ['page', 'onPageChange'], 'dynamic-island': ['expanded', 'onExpandedChange'], 'barcode-scanner': ['active', 'onActiveChange'], 'gradient-panel': ['value', 'onValueChange'], 'gradient-picker': ['value', 'onValueChange'], 'masked-input': ['value', 'onValueChange'], 'word-cloud': ['active', 'onActiveChange'], 'time-zone-picker': ['value', 'onValueChange'] }
/** how: `yes` answers at once, `late` after 400 ms, `no` never. */
export const Cb = () => {
  const [s, set] = useState<any>({}); const [v, setV] = useState<any>()
  w.put = (n: any) => flushSync(() => { set(n); setV(n.v) }); w.K = K; w.room = room; w.v = v
  if (!s.k) return <p>none</p>
  const [a, b] = CB[s.k], said = (n: any) => { w.log.push(n); if (s.how === 'yes') setV(n); if (s.how === 'late') setTimeout(() => setV(n), 400) }
  return <form className="p-4" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') }}><div data-it="">{K[s.k]({ ...s.p, [a]: v, [b]: said })}</div><button data-send="" type="submit">Send</button><button type="reset">Reset</button></form>
}
