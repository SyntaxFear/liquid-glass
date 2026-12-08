import { useRef, useState } from 'react'

import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

// Press it and say something in English: the words are written into the field while you speak, after what is
// there already, and stay when you send. Thrown away, the field is as it was. Firefox cannot hear words: there
// the field stays empty, and you have the sound alone.
export default function Demo() {
  const [text, setText] = useState('')
  const before = useRef('')
  const add = (words: string) => setText([before.current, words].filter(Boolean).join(' '))
  return (
    <div className="flex w-88 max-w-full flex-col items-end gap-3">
      <GlassTextarea rows={3} maxRows={6} value={text} onValueChange={setText} aria-label="Note" placeholder="Write a note, or say it" className="w-full" />
      <GlassVoiceInput
        transcribe
        lang="en-GB"
        labels={{ record: 'Dictate', send: 'Done' }}
        onOpenChange={(open) => open && (before.current = text)}
        onTranscript={add}
        onSend={(recording) => recording.text && add(recording.text)}
        onCancel={() => setText(before.current)}
      />
    </div>
  )
}
