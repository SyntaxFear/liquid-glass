import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const book = () => new Promise<void>((done) => setTimeout(done, 1200))

// Press Book at once: with `summary` everything that is missing also stands over the fields, and
// each line goes to its own. A line leaves as its field is put right. Reset puts the first values back.
export default function Demo() {
  return (
    <GlassForm summary="Before we can book" className="max-w-lg" onSubmit={book}>
      <GlassFieldRow>
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Who is it for?</GlassFieldError>
        </GlassField>
        <GlassField name="phone">
          <GlassFieldLabel>Phone</GlassFieldLabel>
          <GlassInput required type="tel" autoComplete="tel" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Which number can we call?</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput defaultValue={2} min={1} max={8} />
        <GlassFieldHint>More than eight? Call us.</GlassFieldHint>
      </GlassField>
      <GlassField name="note">
        <GlassFieldLabel optional="Optional">Note</GlassFieldLabel>
        <GlassTextarea rows={2} placeholder="A high chair, a birthday" className="w-full" />
      </GlassField>
      <div className="flex items-center gap-3">
        <GlassFormMessage sent="Booked for Friday, at eight." className="ps-4" />
        <GlassFormReset className="ms-auto" />
        <GlassFormSubmit pendingLabel="Booking" successLabel="Booked">
          Book
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
