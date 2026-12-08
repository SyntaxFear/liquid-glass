import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** The server: it takes a second, and knows one address already. */
const join = async (email: string) => {
  await new Promise((done) => setTimeout(done, 1200))
  return email !== 'mina@example.com'
}

// Press Join with the fields empty: the caret goes to the first one that is wrong. Fill them in and
// press it again: the fields wait while the button says so. With mina@example.com the answer comes
// back under the field it is about.
// Behind the form, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-80"
        onSubmit={async ({ email }: { email: string }) => {
          if (!(await join(email))) return { email: 'That address has an account.' }
        }}
      >
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your name.</GlassFieldError>
        </GlassField>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="mina@example.com" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        {/* The line beside its button: it comes and goes without moving anything. */}
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="You are in. Look for our letter." className="ps-4" />
          <GlassFormSubmit pendingLabel="Joining" successLabel="Joined" className="ms-auto">
            Join
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
