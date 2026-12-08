import { useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

type Note = { id: number; url: string; duration: number }

// Press the microphone and say something: the button swells over the whole row and shows how loud you are. The
// same place sends it, the cross or Escape throws it away. What you send stands over the field as a player.
// Nothing leaves this page.
export default function Demo() {
  const [notes, setNotes] = useState<Note[]>([])
  const [speaking, setSpeaking] = useState(false)
  return (
    <div className="flex min-h-[15rem] w-88 max-w-full flex-col justify-end gap-2">
      <p className="max-w-[80%] self-start rounded-[20px] rounded-es-lg bg-white px-3.5 py-2 text-sm leading-5 dark:bg-[#26272b]">Which way is it from the station?</p>
      {notes.map(({ id, url, duration }) => (
        <GlassAudioPlayer key={id} src={url} duration={duration} label="Your voice message" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-lg bg-[#1e6ef4] text-white" />
      ))}
      <div className="mt-2 flex items-center justify-end gap-2">
        {!speaking && <GlassInput aria-label="Message" placeholder="Message" className="min-w-0 flex-1" />}
        <GlassVoiceInput
          className="w-full"
          onOpenChange={setSpeaking}
          onSend={({ blob, duration }) => setNotes((before) => [...before.slice(-1), { id: Date.now(), url: URL.createObjectURL(blob), duration }])}
        />
      </div>
    </div>
  )
}
