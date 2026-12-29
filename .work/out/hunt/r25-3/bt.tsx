import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const W: any = { en: ['Home', 'Letter to Ada', 'Budget'], de: ['Startseite', 'Geschäftsbedingungen', 'Haushaltsübersicht 2026'], ka: ['მთავარი', 'საკონსტიტუციო სასამართლო', 'ბიუჯეტი'], ar: ['الرئيسية', 'رسالة إلى آدا', 'الميزانية السنوية'] }
const items = (): GlassBrowserTab[] => W[document.documentElement.lang].map((label: string, i: number) => ({ value: 'v' + i, label, unsaved: i === 1, icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg> }))
export const Places = () => <Everywhere of={(c, i) => <GlassBrowserTabs key={i} aria-label="Files" defaultItems={items()} onAdd={() => {}} size={(['md', 'lg', 'sm'] as const)[i % 3]} variant={i === 9 ? 'plain' : 'glass'} className={c} />} />
export const One = () => <GlassBrowserTabs aria-label="Files" defaultItems={items()} onAdd={() => {}} />
export const Later = () => <LaterTab><GlassBrowserTabs aria-label="Files" defaultItems={items()} defaultValue="v2" onAdd={() => {}} /></LaterTab>
// Notes: every tab loads its text; typing marks it unsaved; the server renames it as it saves; closing asks the server, which refuses one
export function Notes() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([]), [v, setV] = useState<string | null>(null), [text, setText] = useState<Record<string, string>>({}), [log, setLog] = useState('')
  const set = (k: string, x: Partial<GlassBrowserTab>) => setTabs((l) => l.map((t) => (t.value === k ? { ...t, ...x } : t)))
  const add = () => { const k = 'n' + Object.keys(text).length; setText((t) => ({ ...t, [k]: '' })); setTabs((l) => [...l, { value: k, label: 'New note', loading: true }]); setV(k); setTimeout(() => set(k, { loading: false }), 300) }
  return <GlassBrowserTabs aria-label="Notes" items={tabs} onItemsChange={setTabs} value={v} onValueChange={setV} onAdd={add} onClose={(t) => new Promise((r) => setTimeout(() => { setLog((l) => l + ' ' + t.value); r(!t.unsaved) }, 200))}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}><GlassTextarea aria-label={'text ' + t.value} value={text[t.value]} onValueChange={(x: string) => { setText((a) => ({ ...a, [t.value]: x })); set(t.value, { unsaved: true }); setTimeout(() => set(t.value, { label: x.slice(0, 24) || 'New note', unsaved: false }), 1200) }} /></GlassBrowserTabsPanel>)}<p data-log="">{log} {tabs.map((t) => t.value).join()} v={String(v)}</p></GlassBrowserTabs>
}
