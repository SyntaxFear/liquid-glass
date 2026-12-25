// Older parts of the kit, beside others in one pane: what one of them holds is no business of its neighbours.
import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '../../src/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '../../src/components/liquid-glass/glass-field'
import { GlassInput } from '../../src/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText } from '../../src/components/liquid-glass/glass-input-group'
import { GlassKnob } from '../../src/components/liquid-glass/glass-knob'
import { GlassNumberInput } from '../../src/components/liquid-glass/glass-number-input'
import { GlassPanel } from '../../src/components/liquid-glass/glass-panel'
import { RadioGroup } from '../../src/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '../../src/components/liquid-glass/controls/RangeSlider'
import { GlassTextarea } from '../../src/components/liquid-glass/glass-textarea'

const Address = () => (
  <GlassInputGroup className="w-64">
    <GlassInputGroupText data-t="">https://</GlassInputGroupText>
    <GlassInputGroupInput aria-label="Address" defaultValue="example.com" />
  </GlassInputGroup>
)
export const Basic = () => (
  <GlassPanel className="grid gap-4 p-5">
    <Address />
    <GlassNumberInput aria-label="Guests" layout="stacked" defaultValue={1} min={1} max={9} />
    <GlassTextarea aria-label="Note" />
    <GlassInput aria-label="Code" disabled />
  </GlassPanel>
)
export const Alone = () => (
  <div className="grid gap-4 p-5">
    <GlassPanel className="p-5"><Address /></GlassPanel>
    <GlassPanel className="p-5"><GlassNumberInput aria-label="Guests" layout="stacked" defaultValue={1} min={1} max={9} /></GlassPanel>
  </div>
)
export const Behind = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="grid gap-4 p-5">
      <GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Nino" /></GlassField>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Over it</GlassDialogTitle></GlassDialogContent></GlassDialog>
    </div>
  )
}
/** Controls with a label of their own, which bring a Field of their own, in a Field that is off and then on. */
export const Labelled = () => {
  const [off, setOff] = useState(true)
  const options = ['North', 'South'].map((label) => ({ value: label, label }))
  return (
    <div className="grid gap-4 p-5">
      <button type="button" onClick={() => setOff(!off)}>Turn</button>
      <GlassField disabled={off}><GlassKnob label="Volume" defaultValue={40} /></GlassField>
      <GlassField disabled={off}><RangeSlider label="Length" showValue /></GlassField>
      <GlassField disabled={off}><RadioGroup label="Side" options={options} /></GlassField>
    </div>
  )
}
