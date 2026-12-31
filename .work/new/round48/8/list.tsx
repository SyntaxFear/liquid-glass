'use client'
// A long list of letters with ticks, edge to edge as on a phone, Action Bar last in it; Back to Top, or the button that writes a new one, beside it in the page's frame.
import { useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
const w = globalThis as any; w.L = []; const say = (s: string) => () => w.L.push(s)
const I = () => <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7" /></svg>
const List = ({ words, fixed }: { words?: boolean; fixed?: boolean }) => {
  const [chosen, setChosen] = useState<number[]>([])
  return <main><h1 className="p-4 text-xl font-semibold">Letters</h1><ul>{Array.from({ length: 60 }, (_, i) => <li key={i}><label className="flex gap-3 p-3 px-4"><CheckboxPlain checked={chosen.includes(i)} onChange={() => setChosen((c) => c.includes(i) ? c.filter((x) => x !== i) : [...c, i])} />Letter {i}</label></li>)}</ul>
    <GlassActionBar count={chosen.length} className={fixed ? 'fixed inset-x-0' : ''} onClear={() => { say('clear')(); setChosen([]) }}><GlassToolbarButton priority={1} showLabel={words} label="Archive" icon={<I />} onSelect={say('Archive')} /><GlassToolbarButton label="Move" icon={<I />} showLabel={words} onSelect={say('Move')} /><GlassToolbarButton label="Label" icon={<I />} onSelect={say('Label')} /><GlassToolbarButton label="Delete" icon={<I />} destructive onSelect={say('Delete')} /></GlassActionBar></main>
}
const Btt = () => <GlassBackToTop onClick={say('top')} />
const Fab = () => <GlassFloatingActionButton label="Write" onClick={say('write')} />
const Dial = () => <GlassFloatingActionButton label="Add" actions={['Photo', 'Note'].map((label) => ({ label, icon: <I />, onSelect: say(label) }))} />
export const TopAfter = () => <><List words /><Btt /></>
export const TopBefore = () => <><Btt /><List words /></>
export const TopIcons = () => <><List /><Btt /></>
export const TopFixed = () => <><List words fixed /><Btt /></>
export const FabAfter = () => <><List words /><Fab /></>
export const FabBefore = () => <><Fab /><List words /></>
export const FabIcons = () => <><List /><Fab /></>
export const DialAfter = () => <><List words /><Dial /></>
