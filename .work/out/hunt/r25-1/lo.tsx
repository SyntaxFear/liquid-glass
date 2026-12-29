import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassInput } from '@/components/liquid-glass/glass-input'
/** A shop's sign-in in a dialog: email leads to a second step and back, the server knows the last way; signed in, the dialog closes. */
export const Login = () => {
  const [open, so] = useState(false), [step, ss] = useState<'ways' | 'mail'>('ways'), [who, sw] = useState(''), [last, sl] = useState<string | null>(null), [n, sn] = useState(0)
  const go = async (v: string) => { if (v === 'email') return ss('mail'); await new Promise((r) => setTimeout(r, 600)); sn((x) => x + 1); if (n === 0) throw new Error('cancelled at the bank'); sl(v); sw(v); so(false) }
  return <main className="p-6"><p data-who="">{who}</p><GlassDialog open={open} onOpenChange={so}><GlassDialogTrigger>Sign in</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle>{step === 'ways' ? <GlassSignInButtons last={last} onSignIn={go} errorLabel={(e) => (e as Error).message}><GlassSignInButton value="email">Email</GlassSignInButton><GlassSignInButton value="bank">Bank</GlassSignInButton><GlassSignInButton value="help" asChild><a href="#help">Help</a></GlassSignInButton></GlassSignInButtons> : <><GlassInput aria-label="Email" autoFocus /><button onClick={() => ss('ways')}>Back</button></>}</GlassDialogContent></GlassDialog></main>
}
/** A till: codes typed one after the other, into a basket by the server, which does not know one. */
export const Till = () => {
  const [on, so] = useState(false), [list, set] = useState<string[]>([]), [msg, sm] = useState('')
  return <main className="p-6"><div className="w-80"><GlassBarcodeScanner continuous active={on} onActiveChange={so} onProblem={(p) => sm(p)} onScan={async ({ value, typed }) => { await new Promise((r) => setTimeout(r, 200)); if (value === '000') return sm('unknown'); set((l) => [...l, value + (typed ? 't' : '')]) }} /></div><p data-l="">{list.join(',')} {msg}</p></main>
}
