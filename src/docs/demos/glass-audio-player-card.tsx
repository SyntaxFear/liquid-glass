import { useEffect, useState } from 'react'

import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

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

const songs = [
  { title: 'Night Tram', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { title: 'Rain on Rustaveli', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { title: 'The Long Way Home Along the River', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

// Three songs. Next while one plays, and the next one plays on; at the end of a song it goes on by itself.
// Previous goes back to the beginning of the song first, once it is three seconds in. The speed is one tap.
export default function Demo() {
  const [at, setAt] = useState(0)
  const [src, setSrc] = useState('')
  useEffect(() => {
    const url = tune(songs[at].notes, songs[at].beat)
    setSrc(url)
    return () => URL.revokeObjectURL(url)
  }, [at])
  const go = (by: number) => setAt((at + by + songs.length) % songs.length)
  const { title, colours } = songs[at]
  return <GlassAudioPlayer variant="card" src={src} title={title} artist="Loma & Co" cover={<Cover colours={colours} />} onPrevious={() => go(-1)} onNext={() => go(1)} onEnded={() => go(1)} />
}
