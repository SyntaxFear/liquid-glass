import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const FONTS = [{ family: 'Inter', category: 'Sans serif' }, { family: 'DejaVu Serif', category: 'Serif' }, { family: 'Loma', category: 'Sans serif' }, { family: 'JetBrains Mono', category: 'Monospace' }, { family: 'Printer' }]

export const Basic = () => <GlassFontPicker aria-label="Font" onValueChange={log('said')} />
export const Ours = () => <GlassFontPicker aria-label="Font" fonts={FONTS} defaultValue="DejaVu Serif" onValueChange={log('said')} />
export const Empty = () => <GlassFontPicker aria-label="Font" fonts={[]} empty="None to choose" />
export const Long = () => <GlassFontPicker aria-label="Font" fonts={['A Font Whose Family Has a Name That Does Not Fit In Any Field Of Ours']} defaultValue="A Font Whose Family Has a Name That Does Not Fit In Any Field Of Ours" className="w-40" />
export const Many = () => <GlassFontPicker aria-label="Font" fonts={Array.from({ length: 600 }, (_, i) => `Font ${i + 1}`)} loadFont={log('asked')} defaultValue="Font 400" />
/** The first time that Font 2 is asked for it fails, Font 3 throws. */
export const Failing = () => (
  <GlassFontPicker
    aria-label="Font"
    fonts={['Font 1', 'Font 2', 'Font 3']}
    loadFont={(family) => {
      log('asked')(family)
      const times = w.asked.filter((f: string) => f === family).length
      if (family === 'Font 3' && times === 1) throw new Error('no')
      return family === 'Font 2' && times === 1 ? Promise.reject(new Error('no')) : undefined
    }}
  />
)
export const Suggested = () => <GlassFontPicker aria-label="Font" fonts={FONTS} suggested={['Loma', 'Nothing', 'Loma', 'Printer']} suggestedLabel="In this document" />
export const Odd = () => (
  <div className="flex flex-col gap-3">
    <GlassFontPicker aria-label="Twice" fonts={['Inter', 'Inter', { family: "D'Oh \"Q\"" }]} value={"D'Oh \"Q\""} />
    <GlassFontPicker aria-label="Css" fonts={[{ family: 'Brand', label: 'Our brand', css: 'var(--brand)' }, { family: 'Icons', symbols: true }, 'ui-serif']} defaultValue="Brand" />
    <GlassFontPicker aria-label="Unknown" fonts={['Inter']} defaultValue="Futura" />
    <GlassFontPicker aria-label="Nothing" value="" />
  </div>
)
export const Refusing = () => <GlassFontPicker aria-label="Font" fonts={FONTS} value="Inter" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>('Inter')
  return <GlassFontPicker aria-label="Font" fonts={FONTS} value={value} onValueChange={(next) => void setTimeout(() => set(next), 80)} />
}
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <fieldset disabled={off}>
        <GlassField name="font">
          <GlassFieldLabel>Font</GlassFieldLabel>
          <GlassFontPicker required fonts={FONTS} />
          <GlassFieldError match="valueMissing">Choose one.</GlassFieldError>
        </GlassField>
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Changing = () => {
  const [fonts, set] = useState(['Inter', 'Loma'])
  w.only = set
  return <GlassFontPicker aria-label="Font" fonts={fonts} loadFont={log('asked')} defaultValue="Inter" onValueChange={log('said')} />
}
