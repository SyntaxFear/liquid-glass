import { useEffect, useRef, useState, type ReactNode } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSignInButton, GlassSignInButtons, type GlassSignInButtonsProps } from '@/components/liquid-glass/glass-sign-in-buttons'

type Set = Partial<Omit<GlassSignInButtonsProps, 'children'>>
type W = Window & { el?: unknown; one?: unknown; told?: string[]; ways?: ((how?: unknown) => void)[]; sent?: number; set?: (o: Set) => void; again?: () => void; gone?: () => void }
const w = () => window as W

/** A new element on each render, as one writes it. */
const Dot = () => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="8" />
  </svg>
)
const Three = ({ a = 'Continue with email', b = 'Continue with a passkey', c = 'Continue with work' }: { a?: ReactNode; b?: ReactNode; c?: ReactNode }) => (
  <>
    <GlassSignInButton value="email" icon={<Dot />}>
      {a}
    </GlassSignInButton>
    <GlassSignInButton value="passkey" icon={<Dot />}>
      {b}
    </GlassSignInButton>
    <GlassSignInButton value="work">{c}</GlassSignInButton>
  </>
)

export const Basic = () => (
  <GlassSignInButtons last="email">
    <Three />
  </GlassSignInButtons>
)
export const Long = () => (
  <GlassSignInButtons last="email" error="The service has answered that this account belongs to somebody else, and that is all it wants to say.">
    <Three a="Continue with the account of the school that your children go to" b="Donaudampfschifffahrtsgesellschaftskapitän" c="المتابعة بحساب العمل" />
  </GlassSignInButtons>
)
export const Many = () => (
  <GlassSignInButtons variant="glass" layout="row" last="3">
    {Array.from({ length: 9 }, (_, i) => (
      <GlassSignInButton key={i} value={String(i)} icon={<Dot />}>{`Way ${i}`}</GlassSignInButton>
    ))}
  </GlassSignInButtons>
)
/** `told` is what `onSignIn` heard, `ways` ends each: with nothing it is well, with something it is an error. */
function Told({ children, start = {} }: { children: ReactNode; start?: Set }) {
  const [more, put] = useState<Set>(start)
  const [there, setThere] = useState(true)
  const [, again] = useState(0)
  useEffect(() => {
    w().told = []
    w().ways = []
    w().set = (o) => put((was) => ({ ...was, ...o }))
    w().again = () => again((n) => n + 1)
    w().gone = () => setThere(false)
  }, [])
  const signIn = (way: string) => {
    w().told?.push(way)
    return new Promise<void>((well, bad) => w().ways?.push((how) => (how ? bad(how) : well())))
  }
  return there ? (
    <GlassSignInButtons ref={(el) => void (w().el = el)} data-mine="" onSignIn={signIn} {...more}>
      {children}
    </GlassSignInButtons>
  ) : null
}
export const Page = () => (
  <div className="w-80 p-4">
    <Told>
      <Three />
    </Told>
  </div>
)
export const Row = () => (
  <div className="w-[30rem] max-w-full p-4">
    <Told start={{ layout: 'row' }}>
      <Three a="Email" b="Passkey" c="Work" />
    </Told>
  </div>
)
export const OnGlass = () => (
  <GlassPanel className="w-80 p-4">
    <GlassSignInButtons error="That did not work." last="email">
      <Three />
    </GlassSignInButtons>
  </GlassPanel>
)
/** In a form, with a link among them, one that is off, one that says no itself. */
export function InForm() {
  const link = useRef<HTMLAnchorElement>(null)
  return (
    <form
      className="w-80 p-4"
      onSubmit={(event) => {
        event.preventDefault()
        w().sent = (w().sent ?? 0) + 1
      }}
    >
      <Told>
        <GlassSignInButton value="email" ref={(el) => void (w().one = el)} id="one" className="rounded-xl">
          Email
        </GlassSignInButton>
        <GlassSignInButton value="work" icon={<Dot />} asChild>
          <a ref={link} href="#work" id="link">
            Work
          </a>
        </GlassSignInButton>
        <GlassSignInButton value="off" id="off" disabled>
          Off
        </GlassSignInButton>
        <GlassSignInButton value="no" id="no" onClick={(event) => event.preventDefault()}>
          No
        </GlassSignInButton>
      </Told>
      <input name="field" />
    </form>
  )
}
