'use client'

import { useEffect, useRef, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'

/** Where you would have an album: a tune for a music box, a note (or a rest) for every beat, written into a WAV file. */
function tune(notes: number[], beat: number) {
  const rate = 11025
  const size = Math.floor((notes.length * beat + 1.2) * rate)
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  const sound = new Float32Array(size)
  notes.forEach((note, n) => {
    const from = Math.floor(n * beat * rate)
    const turn = (2 * Math.PI * 440 * 2 ** ((note - 69) / 12)) / rate
    for (let i = 0; note && from + i < size && i < rate * 1.2; i++) sound[from + i] += Math.sin(turn * i) * Math.exp((-4.5 * i) / rate) * Math.min(1, i / 60) * (n % 4 ? 0.22 : 0.34)
  })
  sound.forEach((value, i) => wav.setUint8(44 + i, 128 + 127 * Math.max(-1, Math.min(1, value))))
  return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}

const NOTES = [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0]
const BEAT = 0.3

const LINES = [
  { time: 0, text: 'The last tram leaves at two' },
  { time: 4.8, text: 'With nobody but you' },
  { time: 9.6, text: '' },
  { time: 14.4, text: 'Rain writes on every pane' },
  { time: 19.2, text: 'The street, and then again the street' },
  { time: 24, text: 'And I am on the hill' },
  { time: 28.8, text: 'With one lamp burning still' },
  { time: 33.6, text: 'Ring once when you go by' },
]

// Press play: the line that is sung is lit, and the others go by. Press a line, and the song goes there.
export default function Demo() {
  const audio = useRef<HTMLAudioElement>(null)
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = tune([...NOTES, ...NOTES, ...NOTES, ...NOTES], BEAT)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [])
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <GlassLyrics media={audio} lines={LINES} className="h-72" />
      <GlassAudioPlayer ref={audio} src={src} label="Night Tram" className="w-full" />
    </div>
  )
}
