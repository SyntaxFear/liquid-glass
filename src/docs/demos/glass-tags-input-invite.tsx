import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

// Paste a list of addresses, one to a line or with commas: each becomes a chip. One that is no address
// stays in the field, which says why. Five guests are the most.
export default function Demo() {
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassTagsInput
          inputMode="email"
          required
          max={5}
          validate={(tag) => (/^\S+@\S+\.\S+$/.test(tag) ? undefined : 'That is not an address.')}
          defaultValue={['mina@example.com', 'tomas@example.com']}
          placeholder="Email addresses"
          className="w-full"
        />
        <GlassFieldHint>They get the plan of the trip.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Invite somebody.</GlassFieldError>
        <GlassFieldError match="customError">Enter a whole address, five at most.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="They are invited." className="ps-4" />
        <GlassFormSubmit pendingLabel="Inviting" successLabel="Invited" className="ms-auto">
          Invite
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
