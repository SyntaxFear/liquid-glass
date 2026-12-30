import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
export const Ends = () => { const [log, say] = useState(''), [n, set] = useState(3); const go = (w: string) => new Promise<void>((d, f) => setTimeout(() => { say((l) => l + w); w === 'bad' ? f(new Error('x')) : w === 'off' ? f(new DOMException('x', 'AbortError')) : d() }, 400)); return <div className="flex flex-col gap-4 p-4">
  <button onClick={() => set(n - 1)}>less</button><output id="out">{log}</output>
  <GlassPanel className="p-6"><GlassSignInButtons id="a" onSignIn={go} last="bad" className="w-full max-w-sm mx-auto">{['ok', 'bad', 'off'].slice(0, n).map((w) => <GlassSignInButton key={w} value={w}>{`Continue with ${w}`}</GlassSignInButton>)}</GlassSignInButtons></GlassPanel>
  <GlassSignInButtons id="b" variant="glass" layout="row" onSignIn={go} last="c">{['a', 'b', 'c', 'd', 'e'].map((w) => <GlassSignInButton key={w} value={w} className="rounded-xl">{w.toUpperCase()}</GlassSignInButton>)}</GlassSignInButtons>
  <GlassSignInButtons id="c" variant="glass" size="md" onSignIn={go}><GlassSignInButton value="one" className="w-64 text-lg p-6">The only one</GlassSignInButton></GlassSignInButtons>
</div> }
