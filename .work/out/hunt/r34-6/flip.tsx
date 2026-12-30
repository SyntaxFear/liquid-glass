import { useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
export { default as Basic } from '@/docs/demos/glass-flip-card-basic'
export { default as Actions } from '@/docs/demos/glass-flip-card-actions'
export { default as Pictures } from '@/docs/demos/glass-flip-card-pictures'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
export const Usage = () => (
<GlassFlipCard
  aria-label="Porto"
  className="h-56 w-72 p-5"
  front={<h3 className="pe-8">Porto</h3>}
  back={<p className="pe-8">Three nights, two trains, one long lunch.</p>}
/>
)
export const Kinds = () => {
  const [f, set] = useState(false), [n, next] = useState(0)
  return <div className="flex flex-wrap gap-6">
    <GlassFlipCard id="size" aria-label="Size" className="w-64 p-5 rotate-3 scale-90" front={<p>Short</p>} back={<p>{'Long words. '.repeat(40)}</p>} defaultFlipped={false} onFlippedChange={(x) => say('size', x)} />
    <GlassFlipCard id="btn" aria-label="Only the button" pressable={false} toggleLabel="Settings" className="h-40 w-64 p-5" front={<p id="fp">front</p>} back={<p>back</p>} />
    <GlassFlipCard id="none" aria-label="No button" controls={false} variant="bare" className="h-40 w-64" front={<div className="size-full bg-red-400">f</div>} back={<div className="size-full bg-blue-400">b</div>} />
    <GlassFlipCard id="held" aria-label="Held" flipped={f} onFlippedChange={(x) => { say('held', x); set(x) }} defaultFlipped className="h-40 w-64 p-5" front={<p>front <GlassSoftButton onClick={() => set(true)}>More</GlassSoftButton></p>} back={<p>back <GlassSoftButton onClick={() => set(false)}>Done</GlassSoftButton></p>} />
    <GlassFlipCard id="pile" key={n} aria-label="Pile" className="h-40 w-64 p-5" front={<p>Word {n}</p>} back={<p>Meaning {n} <GlassSoftButton onClick={() => next(n + 1)}>Next</GlassSoftButton></p>} />
  </div>
}
export const Form = () => (
  <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassFlipCard id="fc" aria-label="Pay" className="h-64 w-80 p-5" front={<label>Name <GlassInput name="name" defaultValue="x" /></label>} back={<label>Code <GlassInput name="code" required /></label>} /><GlassButton type="submit">Send</GlassButton>
  </form>
)
export const Full = () => (
  <GlassFlipCard id="full" aria-label="Full" className="h-[34rem] w-96 p-5" onFlippedChange={(x) => say('turn', x)} front={<div className="flex flex-col gap-3 pe-8">
    <GlassSelect label="Colour" options={['Red', 'Green'].map((x) => ({ value: x, label: x }))} />
    <GlassListbox aria-label="List" options={['One', 'Two'].map((x) => ({ value: x, label: x }))} />
    <GlassRating aria-label="Stars" />
    <Checkbox label="Tick" />
    <RadioGroup aria-label="Kind" options={[{ value: 'a', label: 'Aaa' }, { value: 'b', label: 'Bbb' }]} />
    <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Inside pop</GlassPopoverTitle></GlassPopoverContent></GlassPopover>
    <a href="#x">Link</a>
    <GlassScrollArea className="h-20" id="scr"><div className="h-60">words to scroll</div></GlassScrollArea><p id="plain">plain</p></div>} back={<p>back</p>} />
)
void GlassTooltip
