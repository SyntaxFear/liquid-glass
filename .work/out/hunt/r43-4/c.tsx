import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Late = () => { const [c, set] = useState<string[] | undefined>(); w.set = set; return <form className="p-6" id="f"><GlassAddressInput legend="Ship to" name="ship" countries={c} regions={{ US: [{ value: 'CA', label: 'California' }] }} onValueChange={(a) => { w.a = a }} /></form> }
export const LateCtl = () => { const [c, set] = useState<string[] | undefined>(); const [v, setV] = useState<any>(null); w.set = set; return <form className="p-6" id="f"><GlassAddressInput legend="Ship to" name="ship" value={v} countries={c} onValueChange={(a) => { w.a = a; setV(a) }} /></form> }
export const Ways = () => { const [d, set] = useState([{ from: 'A', to: 'B' }]); w.set = set; return <GlassFlowDiagram aria-label="x" data={d} /> }
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
const L: any = { readMore: 'Mehr lesen', readLess: 'Weniger', more: 'Mehr', loadMore: 'Weitere' }
export const Cut = () => <GlassCommentThread aria-label="k" locale="de" className="w-80" lines={2} labels={L} comments={[{ id: '1', author: 'Ana', body: 'wort '.repeat(80) }]} />
