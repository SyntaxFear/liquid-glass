import { useEffect, useState } from 'react'

import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

/** Who one is talking to: flat shapes where your video would be. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
    <path fill="#dfe6df" d="M0 0h640v400H0z" />
    <path fill="#a9c3c9" d="M60 40h170v150H60z" />
    <path fill="#f4d9a0" d="M60 132q40-22 84 0t86-8v66H60z" />
    <path fill="#8d6b4f" d="M470 70h130v12H470zM470 160h130v12H470z" />
    <path fill="#c8402f" d="M484 32h16v38h-16zM504 26h12v44h-12zM546 118h20v42h-20z" />
    <path fill="#2e5c6e" d="M520 34h18v36h-18zM484 112h14v48h-14zM502 122h16v38h-16z" />
    <path fill="#3d4f7c" d="M176 400c6-96 62-134 144-134s138 38 144 134z" />
    <path fill="#e2a57f" d="M288 220h64v60q-32 28-64 0z" />
    <ellipse cx="320" cy="176" rx="62" ry="74" fill="#eab28d" />
    <path fill="#3a2622" d="M250 190c-14-86 24-122 74-120 54 2 80 44 66 120-8-40-22-58-40-66-32 14-70 10-84 6-8 14-14 32-16 60z" />
  </svg>
)

/** How loud a voice is as it says a sentence. (Nothing listens here: give it what your call measures.) */
const VOICE = [0, 0.4, 0.8, 0.5, 0.9, 0.6, 0.2, 0.7, 1, 0.6, 0.3, 0.8, 0.5, 0.7, 0.2, 0]

// Mute and the camera turn red when they are off. While you speak a green ring stands round the microphone.
// The red button ends the call.
export default function Demo() {
  const [began, setBegan] = useState<number | null>(null)
  const [muted, setMuted] = useState(false)
  const [word, setWord] = useState(0)
  useEffect(() => setBegan(Date.now() - 724_000), [])
  useEffect(() => {
    if (muted) return setWord(0)
    if (word >= VOICE.length - 1) return
    const timer = setTimeout(() => setWord(word + 1), 160)
    return () => clearTimeout(timer)
  }, [muted, word])
  return (
    <div className="relative isolate h-[25rem] w-full max-w-2xl overflow-hidden rounded-[28px]">
      <Picture />
      {began ? (
        <GlassCallControls startedAt={began} className="absolute inset-x-0 bottom-5 px-4">
          <GlassCallControl kind="microphone" shortcut="mod+d" pressed={muted} onPressedChange={setMuted} level={VOICE[word]} />
          <GlassCallControl kind="camera" shortcut="mod+e" />
          <GlassCallControl kind="screen" />
          <GlassCallControl kind="hand" />
          <GlassCallAction kind="leave" onAction={() => setBegan(null)} />
        </GlassCallControls>
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-neutral-100 dark:bg-[#1c1d20]">
          <GlassEmptyState kind="done" title="The call has ended" actions={<GlassEmptyStateAction onClick={() => setBegan(Date.now())}>Call again</GlassEmptyStateAction>} />
        </div>
      )}
    </div>
  )
}
