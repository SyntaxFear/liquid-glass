import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const useBusy = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((k) => k + 1), 100); return () => clearInterval(t) }, []); return n }

/** A card typed wrong, then one of the kept ones is taken; or the form is emptied by its page. */
export const CardKept = () => {
  const [card, setCard] = useState<GlassCardValue | null>(null)
  return (
    <div className="grid gap-4">
      <GlassField name="card">
        <GlassFieldLabel>Card</GlassFieldLabel>
        <GlassCardInput value={card} onValueChange={setCard} className="w-full" />
        <GlassFieldError match="customError" />
      </GlassField>
      <GlassButton onClick={() => setCard({ number: '4242424242424242', expiry: '12/34', cvc: '123' })}>Visa 4242</GlassButton>
      <GlassButton onClick={() => setCard(null)}>Empty</GlassButton>
    </div>
  )
}
export const CardBusy = () => { useBusy(); const [card, setCard] = useState<GlassCardValue | null>(null); return <GlassCardInput aria-label="Card" value={card} onValueChange={(v) => { setCard({ ...v }); log('card')(v) }} brands={['visa', 'amex']} labels={{ number: 'Card' }} /> }

const tree = (): GlassCascaderOption[] => ['Europe', 'Asia'].map((a) => ({ value: a, label: a, children: Array.from({ length: 30 }, (_, i) => ({ value: `${a}${i}`, label: `${a} ${i}`, children: Array.from({ length: 20 }, (_, k) => ({ value: `${i}-${k}`, label: `City ${i}-${k}` })) })) }))
export const CascBusy = () => { useBusy(); const [v, set] = useState<string[] | null>(null); return <GlassCascader aria-label="Place" search="Search" options={tree()} value={v ? [...v] : null} onValueChange={(n) => { set(n); log('casc')(n) }} /> }
/** Another firm's folders under the same ids. */
export const CascFirm = () => {
  const [firm, setFirm] = useState('A')
  return <div className="grid gap-3"><GlassButton onClick={() => setFirm('B')}>Other firm</GlassButton><GlassCascader aria-label="Folder" options={[{ value: 'docs', label: `Docs ${firm}`, children: [] }]} loadChildren={async () => { await new Promise((d) => setTimeout(d, 100)); return [{ value: '1', label: `Plan of ${firm}` }] }} /></div>
}
export const WheelBusy = () => { useBusy(); const [h, set] = useState(3); return <GlassWheelPicker aria-label="Time"><GlassWheel aria-label="Hours" unit="hours" options={Array.from({ length: 24 }, (_, i) => i)} value={h} onValueChange={(v) => { set(v); log('wheel')(v) }} /><GlassWheel aria-label="Min" loop options={Array.from({ length: 12 }, (_, i) => ({ value: i * 5, label: String(i * 5).padStart(2, '0') }))} /></GlassWheelPicker> }
export const WheelLate = () => { const [o, set] = useState<string[]>([]); useEffect(() => { const t = setTimeout(() => set(['Small', 'Medium', 'Large']), 1300); return () => clearTimeout(t) }, []); return <form id="f"><GlassWheelPicker aria-label="Size" name="size" options={o} defaultValue="Medium" /></form> }
export const WheelHid = () => { const [on, set] = useState(false); return <div><GlassButton onClick={() => set(!on)}>Show</GlassButton><div style={{ display: on ? 'block' : 'none' }}><GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Large" /></div></div> }

const Long = ({ name }: { name: string }) => <div>{Array.from({ length: 60 }, (_, i) => <p key={i}>{name} line {i}</p>)}</div>
/** An app's shell: the part that scrolls is each page's own. */
export const Shell = () => {
  const [page, set] = useState('Inbox')
  return <div className="relative h-[500px] w-[600px]"><nav className="flex gap-2"><GlassButton onClick={() => set('Inbox')}>Inbox</GlassButton><GlassButton onClick={() => set('Sent')}>Sent</GlassButton></nav><main key={page} id="box" className="h-[460px] overflow-y-auto"><Long name={page} /></main><GlassBackToTop className="absolute" /></div>
}
export const Filter = () => { const [n, set] = useState(true); return <div><div className="fixed top-2 left-2 z-10"><GlassButton onClick={() => set(!n)}>Filter</GlassButton></div>{n ? <Long name="All" /> : <p>One</p>}<GlassBackToTop showProgress /></div> }

export const TabsBusy = () => {
  useBusy()
  const [items, setItems] = useState(['a', 'b', 'c', 'd'].map((v) => ({ value: v, label: `File ${v}.tsx` }))), [v, set] = useState<string | null>('b')
  return <GlassBrowserTabs aria-label="Files" items={items.map((i) => ({ ...i, icon: <i>x</i> }))} onItemsChange={(n) => setItems(n)} value={v} onValueChange={(n) => { set(n); log('tab')(n) }} onAdd={() => { const id = `n${items.length}`; setTimeout(() => { setItems((a) => [...a, { value: id, label: 'New' }]); set(id) }, 200) }}>{items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value} keepMounted><input aria-label={`in ${i.value}`} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs>
}
export const TabsRename = () => { const [n, set] = useState('Untitled'); return <GlassBrowserTabs aria-label="Files" items={[{ value: '1', label: n }, { value: '2', label: 'Two' }]} defaultValue="1"><GlassBrowserTabsPanel value="1"><input aria-label="name" value={n} onChange={(e) => set(e.target.value)} /></GlassBrowserTabsPanel></GlassBrowserTabs> }
