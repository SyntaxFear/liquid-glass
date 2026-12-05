import { useState } from 'react'

import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Hold the button and speak, and let go to send. Slide along the pill, to where it began, and let go there:
// nothing is sent. A tap leaves it open, with a cross and a button to send, and so do Enter and the space bar.
export default function Demo() {
  const [said, setSaid] = useState('Hold to talk')
  return (
    <div className="flex h-44 w-72 max-w-full flex-col items-center justify-center gap-5">
      <GlassVoiceInput mode="hold" size="lg" maxDuration={60} onSend={({ duration }) => setSaid(`Sent, ${Math.max(1, Math.round(duration))} s`)} onCancel={() => setSaid('Thrown away')} />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{said}</p>
    </div>
  )
}
