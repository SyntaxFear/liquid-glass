import { useState } from 'react'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
const W = window as any; W.said = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function Clear() {
  const [card, setCard] = useState<GlassCardValue | null>(null); const [who, setWho] = useState('')
  return <GlassForm onSubmit={async () => { await wait(200); setCard(null); setWho('') }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput id="who" required value={who} onValueChange={(v: any) => setWho(v)} /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
    <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={(c) => setCard(c)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
}
export function Tabs() { const [t, set] = useState<GlassBrowserTab[]>(['a', 'b', 'c'].map((v) => ({ value: v, label: 'File ' + v }))); return <GlassBrowserTabs items={t} onItemsChange={(n) => { W.said.push(n.map((x) => x.value).join('')); set(n) }} /> }

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
export function InDialog() { const [busy, setBusy] = useState(false); const [card, setCard] = useState<GlassCardValue | null>(null); const [who, setWho] = useState('')
  return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Add</GlassDialogTitle><GlassForm onSubmit={async () => { setBusy(true); await wait(200); setBusy(false); setCard(null); setWho('') }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput id="who" required value={who} disabled={busy} onValueChange={(v: any) => setWho(v)} /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
    <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required disabled={busy} className="w-full" value={card} onValueChange={(c) => setCard(c)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog> }
export function NoBusy() { const [busy, setBusy] = useState(false); const [card, setCard] = useState<GlassCardValue | null>(null); const [who, setWho] = useState('')
  return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Add</GlassDialogTitle><GlassForm onSubmit={async () => { setBusy(true); await wait(200); setBusy(false); setCard(null); setWho('') }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput id="who" required value={who} onValueChange={(v: any) => setWho(v)} /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
    <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={(c) => setCard(c)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog> }
export function Busy() {
  const [card, setCard] = useState<GlassCardValue | null>(null); const [who, setWho] = useState(''); const [busy,setBusy]=useState(false)
  return <GlassForm onSubmit={async () => { setBusy(true); await wait(200); setBusy(false); setCard(null); setWho('') }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput id="who" required disabled={busy} value={who} onValueChange={(v: any) => setWho(v)} /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
    <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required disabled={busy} className="w-full" value={card} onValueChange={(c) => setCard(c)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
}
