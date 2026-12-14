import { FavouriteIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRating } from '@/components/liquid-glass/glass-rating'

// In a GlassField each row is named by its label. `allowHalf` splits a star in two, `icon` and `tone` make
// it something else, and one that is `required` keeps the form until it has a score: press Send at once.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-72 max-w-full flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Food ${data.get('food')}, service ${data.get('service') ?? 'none'}, again ${data.get('again') ?? 'none'}`)
      }}
    >
      <GlassField name="food">
        <GlassFieldLabel>The food</GlassFieldLabel>
        <GlassRating required />
        <GlassFieldError match="valueMissing">Give it a star or more.</GlassFieldError>
      </GlassField>
      <GlassField name="service">
        <GlassFieldLabel>The service</GlassFieldLabel>
        <GlassRating allowHalf defaultValue={3.5} />
        <GlassFieldHint>Half a star counts too.</GlassFieldHint>
      </GlassField>
      <GlassField name="again">
        <GlassFieldLabel>Would you come again?</GlassFieldLabel>
        <GlassRating max={3} tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} valueLabel={(value, max) => `${value} of ${max} hearts`} />
      </GlassField>
      <div className="flex min-h-10 items-center justify-between gap-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          Send
        </GlassButton>
      </div>
    </form>
  )
}
