import { Building03Icon, FingerPrintIcon, SmartPhone01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

const ways = [
  ['passkey', 'Passkey', FingerPrintIcon],
  ['phone', 'Phone', SmartPhone01Icon],
  ['work', 'Work', Building03Icon],
] as const

const signIn = () => new Promise((done) => setTimeout(done, 1500))

// On the page itself they are glass, and with short names they stand side by side. Make the window
// narrow: those that have no more room go under the others.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-80 w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0f766e] p-6">
      <div aria-hidden className="absolute -start-16 -top-20 -z-1 size-72 rounded-full bg-[#134e4a]" />
      <div aria-hidden className="absolute end-10 -bottom-24 -z-1 size-64 rounded-full bg-[#ccfbf1]" />
      <GlassSignInButtons variant="glass" layout="row" onSignIn={signIn} last="phone" className="max-w-lg">
        {ways.map(([value, name, icon]) => (
          <GlassSignInButton key={value} value={value} icon={<HugeiconsIcon icon={icon} />}>
            {name}
          </GlassSignInButton>
        ))}
      </GlassSignInButtons>
    </div>
  )
}
