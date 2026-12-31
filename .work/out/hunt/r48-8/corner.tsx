'use client'
// What floats over a page in one corner: a list with ticks, and whatever parts the test asks for.
import { useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
const w = globalThis as any; w.L = []; const say = (s: string) => () => w.L.push(s); w.toast = toast
const I = () => <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7" /></svg>
export const Page = () => {
  const [parts, setParts] = useState<string[]>([]); w.setParts = setParts
  const [chosen, setChosen] = useState<number[]>([]); w.setChosen = setChosen
  const [n, setN] = useState(60); w.setN = setN
  const on = (s: string) => parts.includes(s)
  const all: Record<string, any> = {
    fab: <GlassFloatingActionButton key="fab" label="Add" onClick={say('fab')} />,
    dial: <GlassFloatingActionButton key="dial" label="Add" actions={['Photo', 'Note', 'Place'].map((label) => ({ label, icon: <I />, onSelect: say(label) }))} />,
    btt: <GlassBackToTop key="btt" onClick={say('top')} />,
    btt24: <GlassBackToTop key="btt24" className="bottom-24" onClick={say('top')} />,
    bar: <GlassActionBar key="bar" count={chosen.length} onClear={() => { say('clear')(); setChosen([]) }}><GlassToolbarButton priority={1} label="Archive" icon={<I />} onSelect={say('Archive')} /><GlassToolbarButton label="Move" icon={<I />} onSelect={say('Move')} /><GlassToolbarButton label="Label" icon={<I />} onSelect={say('Label')} /><GlassToolbarButton label="Delete" icon={<I />} destructive onSelect={say('Delete')} /></GlassActionBar>,
    cookie: <GlassCookieConsent key="cookie" storageKey="k1" categories={[{ id: 'a', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'b', label: 'Statistics', description: 'Which pages are read.' }]} />,
    cookieEnd: <GlassCookieConsent key="cookieEnd" align="end" storageKey="k1" categories={[{ id: 'a', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'b', label: 'Statistics', description: 'Which pages are read.' }]} />,
    win: <GlassFloatingWindow key="win" defaultOpen title="Call" width={280}><p>Hello</p><button onClick={say('win')}>End</button></GlassFloatingWindow>,
    pill: <GlassFloatingWindow key="pill" defaultOpen defaultMinimized title="Call" width={280}><p>Hello</p></GlassFloatingWindow>,
    dock: <div key="dock" className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center"><div className="pointer-events-auto"><GlassDock aria-label="Apps">{['Mail', 'Notes', 'Music', 'Bin'].map((l) => <GlassDockItem key={l} label={l} icon={<I />} onSelect={say(l)} />)}</GlassDock></div></div>,
    call: <GlassCallControls key="call" startedAt={Date.now()} className="fixed inset-x-0 bottom-5 px-4 z-30"><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallAction kind="leave" onAction={say('leave')} /></GlassCallControls>,
  }
  return <main className="p-4"><h1>Letters</h1><ul>{Array.from({ length: n }, (_, i) => <li key={i}><label className="flex gap-3 p-3"><CheckboxPlain checked={chosen.includes(i)} onChange={() => setChosen((c) => c.includes(i) ? c.filter((x) => x !== i) : [...c, i])} />Letter {i}</label></li>)}</ul>{parts.map((s) => all[s])}{on('toaster') || <GlassToaster />}</main>
}
