import { Building03Icon, FingerPrintIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'

/** Your sign-in: it takes a second and a half, and a passkey is not known here. */
const signIn = async (way: string) => {
  await new Promise((done) => setTimeout(done, 1500))
  if (way === 'passkey') throw new Error('No passkey')
}

// Press one: a spinner stands where its icon was, and the others wait until it is over. The passkey
// fails, and that is said under them. It says too which one was taken the last time.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm p-6">
      <h3 className="text-center text-[22px] leading-7 font-semibold">Welcome back</h3>
      <p className="mt-1 mb-6 text-center text-sm opacity-70">Your trips are where you left them.</p>
      <GlassSignInButtons onSignIn={signIn} last="email" errorLabel="There is no passkey for this page yet. Try another way.">
        <GlassSignInButton value="email" icon={<HugeiconsIcon icon={Mail01Icon} />}>
          Continue with email
        </GlassSignInButton>
        <GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={FingerPrintIcon} />}>
          Continue with a passkey
        </GlassSignInButton>
        <GlassSignInButton value="work" icon={<HugeiconsIcon icon={Building03Icon} />}>
          Continue with work
        </GlassSignInButton>
      </GlassSignInButtons>
    </GlassPanel>
  )
}
