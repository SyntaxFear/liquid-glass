import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

// Without `upload` the files go with the form, under the field's name. Press Send with none: the
// field shakes and says so. Three at most, each up to 2 MB: what does not fit is named under the well
// with the reason, and what does goes in all the same. `size="sm"` is the well as one row.
export default function Demo() {
  return (
    <GlassForm
      className="max-w-96"
      onSubmit={async ({ papers }: { papers: File | File[] }) => {
        // Here they are, with every other value of the form: `papers` is a File, or an array of them.
        await new Promise((done) => setTimeout(done, 400 * [papers].flat().length))
      }}
    >
      <GlassField name="papers">
        <GlassFieldLabel>Papers for the guide</GlassFieldLabel>
        <GlassFileUpload size="sm" multiple required accept=".pdf,image/*" maxFiles={3} maxSize={2_000_000} hint="PDF or pictures, up to 2 MB" className="w-full" />
        <GlassFieldHint>Passports, insurance, the booking: three at most.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Add one paper at least.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Sent. Kofi has them now." className="ps-4" />
        <GlassFormSubmit className="ms-auto">Send</GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
