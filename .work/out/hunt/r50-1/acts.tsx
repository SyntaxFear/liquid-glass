import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
const W: any = window
W.said ??= []
const I = () => <svg data-i="" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="6" width="16" height="12" rx="2" /></svg>
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const signIn = async (w: string) => { W.said.push(w); await wait(700); if (W.how) { const e = new Error('x'); e.name = W.how; throw e } }
export const Sign = () => <div className="max-w-80"><GlassSignInButtons onSignIn={signIn} last="passkey">
  <GlassSignInButton value="email" icon={<I />}>Continue with email</GlassSignInButton>
  <GlassSignInButton value="passkey" icon={<I />}>Continue with a passkey</GlassSignInButton>
  <GlassSignInButton value="work" icon={<I />} asChild>
    <a href="#work">Continue with work</a>
  </GlassSignInButton>
</GlassSignInButtons></div>
export function SignAll() {
  const [s, set] = useState<any>({})
  W.set = set
  return <GlassSignInButtons onSignIn={signIn} variant="glass" layout="row" size="md" lastLabel="Zuletzt" last="b" label="Anmelden" pendingLabel="Läuft" errorLabel={(e) => (e instanceof Error && /Abort|NotAllowed/.test(e.name) ? null : 'Ging nicht')} className="max-w-md" {...s}>
    <GlassSignInButton value="a">Mail</GlassSignInButton><GlassSignInButton value="b" icon={<I />}>Schlüssel</GlassSignInButton><GlassSignInButton value="c" icon={<I />}>Arbeit</GlassSignInButton></GlassSignInButtons>
}
export const Like = () => <div className="flex items-center gap-4"><GlassLikeButton count={1283} defaultPressed={false} onPressedChange={(l) => { W.said.push(l); return W.fail ? wait(400).then(() => Promise.reject(new Error('no'))) : wait(100) }} onPressError={(e: any) => W.said.push(e.message)} />
  <GlassLikeButton variant="soft" size="sm" count={0} label="Like the comment" /><GlassLikeButton icon={<I />} tone="blue" label="Helpful" showLabel count={48} countLabel={(n) => `${n} found it helpful`} /><GlassLikeButton /><GlassLikeButton count={999} label="k" locale="de" format={{}} disabled defaultPressed /><GlassLikeButton label="No" count={3} onPressedChange={(_, d) => d.cancel()} /><GlassLikeButton label="Big" count={999} size="lg" /></div>
export function Font() {
  const [font, setFont] = useState<string | null>('Georgia')
  return <form id="f" onSubmit={(e) => { e.preventDefault(); W.said.push(new FormData(e.currentTarget).get('font')) }}><GlassFontPicker aria-label="Font" name="font" required value={font} onValueChange={setFont} />
<p id="t" style={{ fontFamily: font ?? undefined }}>The text it is for</p><button>Save</button></form>
}
export const FontAll = () => <GlassFontPicker aria-label="Schrift" className="w-64" size="lg" defaultValue="Lora" suggested={['Lora', 'Icons']} suggestedLabel="Im Dokument" allLabel="Alle" placeholder="Schrift" empty="Keine" clearLabel="Leeren" onValueChange={(v) => W.said.push(v)} loadFont={(f) => { (W.loads ??= []).push(f); if (f === 'Font 1') return Promise.reject(new Error('x')) }}
  fonts={[{ family: 'Inter', css: 'var(--font-inter)', label: 'Inter Var', category: 'Sans serif' }, { family: 'Lora', category: 'Serif' }, { family: 'Icons', symbols: true }, { family: 'Mono One', category: 'Monospace' }, { family: 'Noto', category: 'Sans serif' }, ...Array.from({ length: 200 }, (_, i) => `Font ${i}`)]} />
