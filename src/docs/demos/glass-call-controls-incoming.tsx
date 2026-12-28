import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'

// Somebody calls. Answer waits for the line, then the buttons are those of the call. With `showLabels` the
// names stand under the discs.
export default function Demo() {
  const [call, setCall] = useState<{ began: number } | 'rings' | 'over'>('rings')
  const connect = () => new Promise<void>((done) => setTimeout(() => (setCall({ began: Date.now() }), done()), 1200))
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-8 py-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <GlassAvatar name="Nino Kapanadze" size="2xl" aria-hidden />
        <p className="text-[22px] leading-7 font-semibold">Nino Kapanadze</p>
      </div>
      {typeof call === 'object' ? (
        <GlassCallControls key="call" showLabels size="xl" startedAt={call.began}>
          {/* (The button that was pressed has gone: the focus goes on from here.) */}
          <GlassCallControl kind="microphone" autoFocus />
          <GlassCallControl kind="speaker" />
          <GlassCallAction kind="leave" onAction={() => setCall('over')} />
        </GlassCallControls>
      ) : (
        <GlassCallControls key="rings" showLabels size="xl" status={call === 'rings' ? 'Is calling…' : 'Call ended'}>
          {call === 'rings' && <GlassCallAction kind="decline" onAction={() => setCall('over')} />}
          <GlassCallAction key={String(call)} autoFocus={call === 'over'} kind="answer" label={call === 'rings' ? 'Answer' : 'Call back'} onAction={connect} />
        </GlassCallControls>
      )}
    </div>
  )
}
