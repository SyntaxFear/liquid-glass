import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
const w = window as any
const wait = () => new Promise((y) => setTimeout(y, 200))
/** As with every service whose client answers `{ error }` and does not throw. */
const auth = { signIn: async (_way: string) => { await wait(); return { error: w.fine ? null : { message: 'This account is locked.' } } } }
export const Kept = () => {
  const [error, setError] = useState<string>()
  return <GlassSignInButtons error={error} onSignIn={async (way) => { const { error } = await auth.signIn(way); if (error) setError(error.message) }}><GlassSignInButton value="email">Continue with email</GlassSignInButton></GlassSignInButtons>
}
export const Cleared = () => {
  const [error, setError] = useState('')
  return <GlassSignInButtons error={error} onSignIn={async (way) => { setError(''); const { error } = await auth.signIn(way); setError(error?.message ?? '') }}><GlassSignInButton value="email">Continue with email</GlassSignInButton></GlassSignInButtons>
}
