import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

// Options written as elements, and a form that is sent the same way with no script at all. Press Continue
// at once: the seat is `required`, so its field shakes and says what is missing. Once a seat is chosen
// there is no way back to "Choose a seat"; the meal, which may stay empty, keeps its first line.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="flex w-full max-w-lg flex-col gap-5"
      onChange={() => setSent('')}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setSent(`Seat ${data.get('seat')}, meal ${data.get('meal') || 'none'}`)
      }}
    >
      <GlassFieldRow>
        <GlassField name="seat">
          <GlassFieldLabel>Seat</GlassFieldLabel>
          <GlassNativeSelect required placeholder="Choose a seat" className="w-full">
            <optgroup label="Window">
              <option value="12A">12A</option>
              <option value="14A">14A</option>
              <option value="14F">14F, extra room</option>
            </optgroup>
            <optgroup label="Aisle">
              <option value="12C">12C</option>
              <option value="15D" disabled>
                15D, taken
              </option>
            </optgroup>
          </GlassNativeSelect>
          <GlassFieldError match="valueMissing">Choose a seat.</GlassFieldError>
        </GlassField>
        <GlassField name="meal">
          <GlassFieldLabel>Meal</GlassFieldLabel>
          <GlassNativeSelect placeholder="No meal" className="w-full">
            <option value="vegetarian">Vegetarian</option>
            <option value="halal">Halal</option>
            <option value="gluten-free">Gluten-free</option>
          </GlassNativeSelect>
          <GlassFieldHint>Ordered a day before.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
      <div className="flex min-h-10 items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {sent}
        </span>
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Continue
        </GlassButton>
      </div>
    </form>
  )
}
