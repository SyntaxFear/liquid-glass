import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

/** Where you would have a recording: a murmur with no words in it, as loud as the digits say, written into a WAV file. */
function murmur(syllables: string) {
  const rate = 8000
  const each = 0.21
  const size = Math.floor(syllables.length * each * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  let turn = 0
  for (let i = 0; i < size; i++) {
    const at = i / rate / each
    const loud = Number(syllables[Math.floor(at)]) / 9
    turn += (2 * Math.PI * (150 + 45 * loud - 12 * (at % 1))) / rate
    wav.setUint8(44 + i, 128 + 90 * loud * Math.sin(Math.PI * (at % 1)) ** 0.7 * (0.7 * Math.sin(turn) + 0.3 * Math.sin(2 * turn)))
  }
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

// Play one, and then the other: the first one stops. Press on the bars or drag along them: the drop swells
// into a lens, and the sound goes on from where it is let go. The bars are read from the files. The answer lies
// on a blue of its own, so it takes `tone="current"`.
export default function Demo() {
  const [notes, setNotes] = useState({ hers: '', yours: '' })
  useEffect(() => {
    const made = { hers: murmur('0587026430796302574200386740296850037420'), yours: murmur('0476305820694037200') }
    setNotes(made)
    return () => Object.values(made).forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="ps-4 text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, 9:12</p>
      <GlassAudioPlayer src={notes.hers} label="Voice note from Amara" className="rounded-[28px] rounded-es-[6px]" />
      <GlassAudioPlayer src={notes.yours} label="Your answer" tone="current" className="w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white" />
    </div>
  )
}
