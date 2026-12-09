import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

// A PIN of four shows dots. The code on a ticket has letters in it, and takes nothing else. Send the
// form with a cell empty: it waits, and says so.
export default function Demo() {
  return (
    <GlassForm className="max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="ticket">
        <GlassFieldLabel>Ticket</GlassFieldLabel>
        <GlassOtpInput size="sm" groups={[4, 3]} pattern="alphanumeric" autoComplete="off" defaultValue="KZB4" required />
        <GlassFieldHint>Seven letters and digits, on its back.</GlassFieldHint>
        <GlassFieldError>The ticket has seven.</GlassFieldError>
      </GlassField>
      <GlassField name="pin">
        <GlassFieldLabel>PIN of the door</GlassFieldLabel>
        <GlassOtpInput length={4} mask autoComplete="off" required />
        <GlassFieldError>The PIN has four digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The door is open." className="ps-4" />
        <GlassFormSubmit pendingLabel="Opening" successLabel="Open" className="ms-auto">
          Open
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
