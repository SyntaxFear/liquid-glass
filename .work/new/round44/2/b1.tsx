import { startTransition, useEffect, useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { useLate } from '/home/user/liquid-glass/.work/out/hunt/r44-2/late'
const w = () => window as any
export const Sign = () => {
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState<string | null>(null)
  useEffect(() => { w().told = [] }, [])
  return <div className="flex w-80 flex-col gap-10">
    <GlassSignInButtons id="promise" last="google" onSignIn={async (v) => { w().told.push(v); await new Promise((r) => setTimeout(r, 400)); if (w().fail) throw new Error('x') }}>
      {['google', 'apple', 'key'].map((v) => <GlassSignInButton key={v} value={v} icon={<svg viewBox="0 0 24 24" className="size-full"><circle cx="12" cy="12" r="9" fill="currentColor" /></svg>}>{'Continue with ' + v}</GlassSignInButton>)}
    </GlassSignInButtons>
    <GlassSignInButtons id="page" variant="glass" pending={pending} error={error} onSignIn={(v) => { w().told.push('p' + v); setError(undefined); setPending(v); setTimeout(() => startTransition(() => { setPending(null); setError(w().fail ? 'Wrong key' : undefined) }), 400) }}>
      {['google', 'apple'].map((v) => <GlassSignInButton key={v} value={v}>{'Go with ' + v}</GlassSignInButton>)}
    </GlassSignInButtons>
  </div>
}
const O = ['Projector', 'Whiteboard', 'Microphone', 'Coffee', 'Tea', 'Water', 'Flowers', 'Chairs'].map((label) => ({ value: label.toLowerCase(), label }))
export const Transfer = () => {
  const [v, set] = useLate<string[]>(['tea'])
  const [n, setN] = useState(8)
  useEffect(() => void (w().many = setN), [])
  return <form className="max-w-xl"><GlassTransferList aria-label="Room" name="room" options={O.slice(0, n)} value={v} onValueChange={set} filterable /></form>
}
export const TransferOwn = () => <div className="w-full max-w-xl"><GlassTransferList aria-label="Room" options={O} defaultValue={['tea']} /></div>
