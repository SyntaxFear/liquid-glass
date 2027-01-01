'use client'
import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
/** A blood donation: a card in a sheet, with the donor's number, where the arm hurts, the colour of the badge. */
export const Donor = () => {
  const [open, setOpen] = useState(false), [n, setN] = useState<number | null>(null)
  return <div className="p-2"><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>New donor</GlassSheetTrigger><GlassSheetContent><GlassForm className="contents" onSubmit={async (v: any) => { log(Object.entries(v).map(([k, x]) => `${k}:${String(x).slice(0, 60)}`).join(' ')); setOpen(false) }}><GlassSheetTitle>New donor</GlassSheetTitle><GlassSheetBody className="space-y-5">
    <GlassField name="number"><GlassFieldLabel>Donor number</GlassFieldLabel><GlassMaskedInput className="w-full" required uppercase mask="@@## #### ####" onValueChange={(v, d) => log(`n ${d.text}`)} /><GlassFieldError /></GlassField>
    <GlassField name="born"><GlassFieldLabel>Born</GlassFieldLabel><GlassMaskedInput className="w-full" literals mask="##/##/####" placeholder="DD/MM/YYYY" /><GlassFieldError /></GlassField>
    <GlassField name="arm"><GlassFieldLabel>Where does it hurt?</GlassFieldLabel><GlassDrawingCanvas required className="h-48" /><GlassFieldError /></GlassField>
    <GlassField name="badge"><GlassFieldLabel>Badge</GlassFieldLabel><GlassGradientPicker className="w-full" defaultValue="linear-gradient(90deg, #ff383c, #ff8d28)" /></GlassField>
    <GlassField><GlassFieldLabel>Millilitres</GlassFieldLabel><GlassCalculator size="sm" className="w-full" value={n} onValueChange={(x) => { log('ml ' + x); setN(x) }} /></GlassField>
  </GlassSheetBody><GlassSheetFooter><GlassFormMessage /><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
  <p>Given: {n ?? '–'}</p>{Array.from({ length: 40 }, (_, i) => <p key={i} className="py-2">Line {i}</p>)}<GlassBackToTop /></div>
}
