import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { later, pic, seed } from './kit'
const MIN = 60000
const DAY = pic('#cfe6f2', '#f2c14e', '#2b7a99'), NIGHT = pic('#101a33', '#8a5cf6', '#0e3b4a')
/** A kitchen timer over a photo: how long, how many, start. */
export function Cook() {
  const [time, setTime] = useState<number | null>(seed.time ?? null)
  const [dishes, setDishes] = useState<string[]>(seed.dishes ?? [])
  const [dish, setDish] = useState<string | null>(seed.dish ?? null)
  const [people, setPeople] = useState(seed.people ?? 4)
  const [left, setLeft] = useState<number | null>(seed.left ?? null)
  const [night, setNight] = useState(seed.night ?? false)
  const [mine, setMine] = useState<{ n: string; t: number }[]>(seed.mine ?? [])
  useEffect(() => { if (!seed.dishes) void later(0).then(() => { setDishes(['Eggs', 'Bread', 'Roast']); setDish('Bread'); setTime(45 * MIN) }) }, [])
  useEffect(() => { if (left === null || left <= 0) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t) }, [left])
  return (
    <main className="min-h-dvh bg-cover bg-center px-4 py-8" style={{ backgroundImage: `url("${night ? NIGHT : DAY}")` }}>
      <div className="mx-auto flex max-w-5xl flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <GlassThemeSwitcher storageKey={null} onValueChange={(t) => setNight(t === 'dark')} />
          <GlassThemeSwitcher compact storageKey={null} onValueChange={(t) => setNight(t === 'dark')} />
        </div>
        {left !== null && <GlassPanel data-left className="p-4 text-center text-lg">{left > 0 ? <>Ready in <GlassCounter value={left} /> s</> : 'Ready'}</GlassPanel>}
        <div className="grid gap-5 md:grid-cols-2">
          <GlassPanel className="grid gap-4 p-5">
            <GlassDurationPicker aria-label="Cook for" step={5} max={5 * 60 * MIN} value={time} onValueChange={setTime} className="w-full" />
            <output data-time>{time === null ? 'none' : `${time / MIN} min`}</output>
          </GlassPanel>
          <GlassPanel className="grid gap-4 p-5">
            <GlassWheelPicker aria-label="What for whom">
              <GlassWheel aria-label="Dish" options={dishes} value={dish} onValueChange={(d) => { setDish(d as string); setTime({ Eggs: 10, Bread: 45, Roast: 150 }[d as string]! * MIN) }} />
              <GlassWheel aria-label="People" unit="people" loop options={[1, 2, 3, 4, 5, 6, 7, 8]} value={people} onValueChange={(n) => setPeople(n as number)} />
            </GlassWheelPicker>
            <output data-dish>{dish} for {people}</output>
          </GlassPanel>
        </div>
        <div className="flex flex-wrap gap-3">
          <GlassConfetti active={left === 0}><GlassButton onClick={() => setLeft(3)}>{left === null ? 'Start' : 'Start again'}</GlassButton></GlassConfetti>
          <GlassButton onClick={() => setMine((m) => [...m, { n: `${dish} for ${people}`, t: time ?? 0 }])}>Keep it</GlassButton>
          <GlassButton onClick={() => { setTime(45 * MIN); setDish('Bread'); setPeople(4); setLeft(null) }}>Start over</GlassButton>
        </div>
        {mine.map((m, i) => <GlassPanel key={i} className="flex items-center justify-between p-3"><span>{m.n}, {m.t / MIN} min</span><GlassButton size="sm" onClick={() => setMine((all) => all.filter((_, k) => k !== i))}>Remove</GlassButton></GlassPanel>)}
      </div>
    </main>
  )
}
/** A bank: the PIN, then an amount, sent on a month. */
export function Bank() {
  const [pin, setPin] = useState(seed.pin ?? '')
  const [open, setOpen] = useState<boolean>(seed.open ?? false)
  const [wrong, setWrong] = useState(false)
  const [amount, setAmount] = useState(seed.amount ?? '')
  const [sent, setSent] = useState<string[]>(seed.sent ?? [])
  const try_ = async (v: string) => { await later(0, 400); if (v === '1234') { setOpen(true); setWrong(false) } else setWrong(true); setPin('') }
  return (
    <main className="min-h-dvh px-4 py-10 text-neutral-900 dark:text-white" style={{ backgroundImage: 'linear-gradient(160deg,#6ea8fe,#c084fc 55%,#fb7185)' }}>
      <div className="mx-auto grid w-full max-w-80 justify-items-center gap-6">
        {!open ? (
          <>
            <p role="status">{wrong ? 'Wrong code' : 'Enter your code'}</p>
            <GlassOtpInput aria-label="Code" length={4} mask value={pin} onValueChange={setPin} />
            <GlassNumberKeypad className="w-full" size="lg" letters maxLength={4} value={pin} onValueChange={setPin} onComplete={try_} />
          </>
        ) : (
          <>
            {sent.map((s, i) => <GlassPanel key={i} data-sent className="w-full p-3 text-center">{s} sent</GlassPanel>)}
            <output data-amount className="text-5xl font-semibold tabular-nums">${amount || '0'}</output>
            <GlassNumberKeypad className="w-full" type="decimal" maxLength={5} value={amount} onValueChange={setAmount} labels={{ pad: 'Amount' }} />
            <GlassButton size="lg" className="w-full" disabled={!Number(amount)} onClick={async () => { await later(0, 700); setSent((s) => [...s, `$${amount}`]); setAmount('') }}>Send</GlassButton>
            <GlassButton onClick={() => setOpen(false)}>Lock</GlassButton>
          </>
        )}
      </div>
    </main>
  )
}
