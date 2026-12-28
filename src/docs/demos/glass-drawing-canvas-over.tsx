import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'

/** Two rooms and a hall, from above. */
const Plan = () => (
  <svg role="img" aria-label="A flat from above: the kitchen, the hall and the bedroom" viewBox="0 0 480 260" className="block w-full bg-[#e4ebf2] text-[#3d5066]">
    <path d="M40 30h400v200H40zM200 30v70M200 150v80M290 230v-90M290 90V30M200 100h20M270 90h20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M56 46h52v28H56zM56 86h28v60H56zM330 60h84v70h-84zM330 60h84v20h-84zM60 180h60v34H60z" fill="currentColor" fillOpacity="0.18" />
    <g fill="currentColor" fontSize="14" fontWeight="500" textAnchor="middle">
      <text x="150" y="122">Kitchen</text>
      <text x="245" y="188">Hall</text>
      <text x="372" y="182">Bedroom</text>
    </g>
  </svg>
)

// Mark on the plan where it drips, and send it. Send it unmarked: it says what is missing. The ink stays where it
// belongs on the plan, whatever the width of the window.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('leak')))
      }}
    >
      <GlassField name="leak">
        <GlassFieldLabel>Where does it drip?</GlassFieldLabel>
        <GlassDrawingCanvas required colors={['#ff383c']} defaultBrush={{ thickness: 8 }}>
          <Plan />
        </GlassDrawingCanvas>
        <GlassFieldHint>A circle will do.</GlassFieldHint>
        <GlassInputError match="valueMissing">Mark the place first.</GlassInputError>
      </GlassField>
      <div className="flex h-12 items-center justify-between gap-4">
        <span className="min-w-0 text-sm text-neutral-600 dark:text-neutral-400">{picture ? 'Sent. We will be there tomorrow.' : 'Nothing sent yet'}</span>
        <div className="flex gap-2">
          {picture && <GlassButton type="reset">Again</GlassButton>}
          <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
            Send
          </GlassButton>
        </div>
      </div>
    </form>
  )
}
