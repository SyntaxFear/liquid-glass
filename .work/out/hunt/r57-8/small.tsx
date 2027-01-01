'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
const towns = [{ value: 'AMS', label: 'Amsterdam' }, { value: 'ATH', label: 'Athens' }, { value: 'LIS', label: 'Lisbon' }, { value: 'OSL', label: 'Oslo' }]
export function Reset() { const [said, say] = useState(''); const [late, setLate] = useState<typeof towns>([]); const [v, setV] = useState<string | null>('OSL')
  useEffect(() => { const t = setTimeout(() => setLate(towns), 1500); return () => clearTimeout(t) }, [])
  return <form className="grid w-80 gap-3 p-4" onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassCombobox options={towns} defaultValue="AMS" className="w-full" /></GlassField>
    <GlassField name="late"><GlassFieldLabel>Late</GlassFieldLabel><GlassCombobox options={late} defaultValue="LIS" className="w-full" /></GlassField>
    <GlassField name="mine"><GlassFieldLabel>Mine</GlassFieldLabel><GlassCombobox options={towns} value={v} onValueChange={setV} className="w-full" /></GlassField>
    <GlassField name="many"><GlassFieldLabel>Many</GlassFieldLabel><GlassMultiSelect options={towns} defaultValue={['AMS']} className="w-full" /></GlassField>
    <button>Send</button><button type="reset">Reset</button><button type="button" onClick={() => setV('ATH')}>outside</button><output>{said}</output></form> }
export function Kiosk() { const name = useRef<HTMLInputElement>(null); const [win, setWin] = useState(false); const [kb, setKb] = useState(false)
  return <main className="p-4"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput ref={name} inputMode="none" className="w-80" /></GlassField>
    <GlassSheet><GlassSheetTrigger>Keys</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Keyboard</GlassSheetTitle><GlassVirtualKeyboard target={name} className="w-full" /></GlassSheetContent></GlassSheet>
    <button onClick={() => setWin(true)}>Window</button>
    <GlassFloatingWindow open={win} onOpenChange={setWin} title="Note" defaultPosition={{ x: 400, y: 20 }}><div className="p-4"><textarea aria-label="Note" className="border" /><button onClick={() => setKb(true)}>Keyboard</button></div></GlassFloatingWindow>
    {kb && <div className="fixed bottom-2 left-2"><GlassVirtualKeyboard className="w-[36rem]" /></div>}</main> }
const many = Array.from({ length: 30 }, (_, i) => ({ id: `m${i}`, group: 'Mail', title: `Mail ${i}`, time: Date.now() - i * 6e5 - 1, read: i > 12 }))
/** Unread ones first, as a mail app has them. */
export function News() { const [items, set] = useState(many); const n = useRef(0)
  return <main className="p-4"><GlassNotificationCenter items={[...items].sort((a: any, b: any) => +a.read - +b.read)} onItemsChange={(x: any) => set(x)} /><button onClick={() => set((l) => [{ id: `n${n.current++}`, group: 'Mail', title: `New ${n.current}`, time: Date.now(), read: false }, ...l])}>news</button></main> }
