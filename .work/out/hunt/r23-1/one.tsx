import { useEffect, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
export const Flip = () => (
  <GlassFlipCard aria-label="Weather" defaultFlipped className="h-96 w-96 p-5" onFlippedChange={log('flip')} front={<h3>Front</h3>}
    back={<div className="flex flex-col gap-3 pe-8">
      <GlassSelect aria-label="Unit" options={[{ value: 'c', label: 'Celsius' }, { value: 'f', label: 'Fahrenheit' }]} defaultValue="c" onValueChange={log('unit')} />
      <GlassCombobox aria-label="City" options={[{ value: 'p', label: 'Porto' }, { value: 'l', label: 'Lisbon' }]} onValueChange={log('city')} />
      <GlassDatePicker aria-label="Day" today="2026-10-10" />
      <GlassMonthPicker aria-label="Month" today="2026-10-10" />
      <GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><p>Words in a popover</p></GlassPopoverContent></GlassPopover>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><p>Words in a dialog</p></GlassDialogContent></GlassDialog>
    </div>} />
)
/** A long page, with a box in it whose words come from a server. */
export const Later = () => {
  const [text, set] = useState<string[] | null>(null)
  useEffect(() => { const t = setTimeout(() => set(Array.from({ length: 60 }, (_, i) => `Line ${i}`)), 700); return () => clearTimeout(t) }, [])
  return <main className="w-full"><h1>Page</h1>
    <div className="relative w-96"><div id="box" className="h-60 overflow-y-auto bg-white">{text ? text.map((t) => <p key={t}>{t}</p>) : 'Loading'}</div><GlassScrollProgress id="line" className="absolute" /></div>
    <div style={{ height: 2000 }} /></main>
}
/** More at the end. */
export const More = () => {
  const [n, set] = useState(30)
  return <div className="relative w-96"><div id="box" className="h-60 overflow-y-auto bg-white">{Array.from({ length: n }, (_, i) => <p key={i}>Line {i}</p>)}</div><GlassScrollProgress id="line" className="absolute" /><button onClick={() => set(n + 60)}>more</button></div>
}
export const TwoThemes = () => <div className="flex flex-col gap-3"><GlassThemeSwitcher options={['light', 'dark']} storageKey="a" target="#t" /><GlassThemeSwitcher options={['light', 'dark']} showLabel storageKey="b" target="#t" /><div id="t">x</div></div>
