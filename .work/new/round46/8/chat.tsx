import { useEffect, useRef, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const act = (f: () => void) => { (window as any).act = f }
const text = 'The ferry leaves the north pier at nine and calls at both islands before noon. '.repeat(60).split(' ')
const useWords = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => (window as any).STOP || set((n) => n % 2000 + 1), 40); return () => clearInterval(t) }, []); return n }
const Bubble = ({ spans }: any) => { const n = useWords(); return <div className="h-40 overflow-hidden rounded-2xl bg-blue-700 p-4 text-white">{spans ? text.slice(0, n).map((w, i) => <span key={i}>{w} </span>) : text.slice(0, n).join(' ')}</div> }
/** an assistant's page: the answer comes word by word, below it are offers, the composer is pinned */
const Chat = ({ spans, start = 0, menu, dialog }: any) => { const [side, set] = useState('Harbour'); useEffect(() => act(() => set('Mountain')), [])
  return <><GlassNavbar className="fixed inset-x-4 top-4 z-10"><span>Assistant</span></GlassNavbar>
  <div className="space-y-4 p-4 pt-24"><div style={{ height: start }} /><Bubble spans={spans} />
    {(side === 'Harbour' ? ['bg-amber-400', 'bg-red-600', 'bg-emerald-800'] : ['bg-black', 'bg-yellow-300', 'bg-white']).map((c) => <a key={side + c} className={`block h-32 rounded-2xl ${c}`}>{side}</a>)}<div className="h-96" /></div>
  <div className="fixed inset-x-4 bottom-4 z-10"><GlassCard className="flex items-center gap-2 p-3"><GlassInput aria-label="Ask" placeholder="Ask" /><GlassButton>Send</GlassButton></GlassCard></div>
  {menu && <div className="fixed left-8 top-24 z-10"><GlassSelect label="Model" className="w-60" defaultValue="a" options={['a','b','c','d','e'].map((value) => ({ value, label: 'Model ' + value }))} /></div>}
  {dialog && <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Share this chat</GlassDialogTitle><p>Anyone with the link can read it.</p></GlassDialogContent></GlassDialog>}</> }
export const Spans = () => <Chat spans />
export const Text = () => <Chat />
export const SpansLow = () => <Chat spans start={200} />
export const TextLow = () => <Chat start={200} />
export const SpansSelect = () => <Chat spans menu />
export const TextSelect = () => <Chat menu />
export const SpansDialog = () => <Chat spans dialog />
