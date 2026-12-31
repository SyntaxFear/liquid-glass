import { useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassFollowButton, createToggleController } from '@/components/liquid-glass/glass-follow-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const W = window as any
const say = (n: string) => (...a: any[]) => { (W[n] ??= []).push(a.length > 1 ? a[0] : a[0]) }
export const Pin = () => {
  const [pin, setPin] = useState('')
  const [wrong, setWrong] = useState(false)
  const unlock = (p: string) => { say('unlock')(p); if (p !== '2580') { setWrong(true); setTimeout(() => setPin(''), 300) } else setWrong(false) }
  return <div className="flex w-72 flex-col items-center gap-4">
    <GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} />
    <p role="alert">{wrong ? 'Wrong' : ''}</p>
    <GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} corner={<GlassSoftButton variant="bare" onClick={say('forgot')}>Forgot?</GlassSoftButton>} />
  </div>
}
export const Amount = () => {
  const [a, setA] = useState('')
  const [off, setOff] = useState(false)
  W.off = setOff
  return <form onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)]) }} className="flex w-80 flex-col gap-3">
    <output>{a || '0'}</output>
    <GlassField name="amount"><GlassFieldLabel>Amount</GlassFieldLabel>
      <GlassNumberKeypad type="decimal" places={2} maxLength={5} size="lg" value={a} onValueChange={(v) => { say('said')(v); setA(v) }} onComplete={say('done')} disabled={off} required labels={{ delete: 'Rub out' }} />
      <GlassFieldError match="valueMissing">Enter an amount.</GlassFieldError></GlassField>
    <GlassButton type="submit">Pay</GlassButton><GlassButton type="reset">Clear</GlassButton></form>
}
export const Phone = () => <GlassNumberKeypad type="phone" letters className="w-full h-96" data-x="1" onValueChange={say('said')} name="tel" defaultValue="+9" maxLength={9} onComplete={say('done')} />
const ctl = createToggleController()
W.ctl = ctl
export const Follow = () => {
  const [person] = useState({ id: 1, name: 'Ana Beridze', followed: false })
  return <div className="flex flex-col items-start gap-4">
    <GlassFollowButton aria-label={`Follow ${person.name}`} defaultPressed={person.followed} onPressedChange={(f) => say('f')(f)} />
    <GlassFollowButton label="Join" pressedLabel="Joined" undoLabel="Leave" tone="green" variant="soft" size="lg" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('x')), 400))} onPressError={(e) => say('err')(String(e))} />
    <GlassFollowButton label="Subscribe" icon={null} onPressedChange={(_, d) => d.cancel()} />
    <GlassFollowButton iconOnly controller={ctl} className="mark" />
    <GlassFollowButton label="Connect" defaultPressed disabled size="sm" />
    <GlassFollowButton variant="soft" size="sm" label="A" /><GlassFollowButton variant="soft" label="B" />
  </div>
}
export const Tips = () => {
  const tips = [1, 2, 3, 4, 5].map((id) => ({ id, title: 'Tip ' + id, text: 'Text of the tip ' + id }))
  return <div className="p-10"><GlassCardStack aria-label="Tips" className="max-w-72" onValueChange={say('v')}>
    {tips.map((tip) => (<article key={tip.id}><h3>{tip.title}</h3><p>{tip.text}</p><a href="#x">more {tip.id}</a></article>))}
  </GlassCardStack></div>
}
export const Many = () => { const [v, setV] = useState(2); W.setV = setV; return <div className="p-10"><GlassCardStack aria-label="Many" loop variant="bare" controls={false} value={v} onValueChange={(n) => { say('v')(n); setV(n) }} className="h-56 w-72" countLabel={(c, n) => `Karte ${c} von ${n}`}>{Array.from({ length: 300 }, (_, i) => <div key={i} className="size-full rounded-[28px] bg-sky-300 p-5">Card {i}</div>)}</GlassCardStack></div> }
export const Answer = () => { const [l, set] = useState(['a', 'b', 'c']); return <div className="p-10"><button onClick={() => set((x) => ['new', ...x])}>Put before</button><GlassCardStack aria-label="Requests" className="w-72" onValueChange={say('v')} empty="All done">{l.map((x) => <div key={x}><p>Request {x}</p><GlassSoftButton onClick={() => set((y) => y.filter((z) => z !== x))}>Accept {x}</GlassSoftButton></div>)}</GlassCardStack></div> }
export const Menu = () => {
  const people = [{ value: 'a', name: 'Ana Beridze', email: 'ana@example.com', status: 'online' as const, statusLabel: 'Available' }, { value: 'b', name: 'Nino K', email: 'nino@example.com' }, { value: 'c', email: 'only@example.com', disabled: true }]
  const [who, setWho] = useState<string | null>('a')
  const user = people.find((p) => p.value === who) ?? null
  const items = <><GlassMenuItem onSelect={say('set')}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => { say('out')(1); setWho(null) }}>Sign out</GlassMenuItem></>
  return <><GlassNavbar><span>App</span><span className="ms-auto"><GlassUserMenu variant="plain" user={user} label="Bar">{items}</GlassUserMenu></span></GlassNavbar>
    <div className="mt-24 flex flex-wrap justify-between gap-6 p-10"><GlassUserMenu user={user} details className="mine">
    <GlassUserMenuAccounts accounts={people} value={who ?? undefined} onValueChange={(v) => { say('acc')(v); setTimeout(() => setWho(v), 200) }} />{items}</GlassUserMenu>
    <GlassUserMenu size="sm" details user={user} label="Small" />
    <GlassUserMenu user={user} label="Off" disabled>{items}</GlassUserMenu>
    <GlassUserMenu user={user} trigger={<button className="row">Row</button>} head={false} side="top" align="start">{items}</GlassUserMenu></div></>
}
