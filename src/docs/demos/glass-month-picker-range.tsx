import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

// Two of them are a report from one month to another: the first month is the `min` of the second. Press
// Show with nothing in them, or choose a first month after the last: the field shakes and says what is wrong.
export default function Demo() {
  const [from, setFrom] = useState<string | null>(null)
  const [to, setTo] = useState<string | null>(null)
  const [shown, setShown] = useState(false)
  return (
    <form
      className="flex h-[30rem] w-[30rem] max-w-full flex-col gap-4"
      onChange={() => setShown(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setShown(true)
      }}
    >
      <GlassFieldRow>
        <GlassField name="from">
          <GlassFieldLabel>From</GlassFieldLabel>
          <GlassMonthPicker required today="2026-10-16" min="2024-03" max="2026-10" value={from} onValueChange={setFrom} className="w-full" />
          <GlassFieldError match="valueMissing">Choose the first month.</GlassFieldError>
        </GlassField>
        <GlassField name="to">
          <GlassFieldLabel>To</GlassFieldLabel>
          <GlassMonthPicker required today="2026-10-16" min={from ?? '2024-03'} max="2026-10" value={to} onValueChange={setTo} className="w-full" />
          <GlassFieldError match="valueMissing">Choose the last month.</GlassFieldError>
          <GlassFieldError match="rangeUnderflow">This is before the first month.</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {shown ? 'Shown' : 'Show report'}
        </GlassButton>
      </div>
    </form>
  )
}
