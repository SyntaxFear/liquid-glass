import { useEffect, useState } from 'react'

import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { Glyph } from '@/components/liquid-glass/glass-parts'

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
  { id: 'tram', title: 'Night Tram', artist: 'Loma & Co', colours: ['#24304f', '#f7c873', '#c8402f'], beat: 0.24, notes: [69, 0, 76, 74, 72, 0, 69, 0, 67, 0, 72, 71, 69, 0, 0, 0, 69, 0, 76, 74, 77, 0, 76, 0, 72, 71, 69, 67, 69, 0, 0, 0] },
  { id: 'rain', title: 'Rain on Rustaveli', artist: 'Loma & Co', colours: ['#2f6f8f', '#8cc3d1', '#fdf6ea'], beat: 0.26, notes: [64, 67, 71, 67, 64, 67, 71, 74, 62, 66, 69, 66, 62, 66, 69, 72, 60, 64, 67, 64, 60, 64, 67, 71, 59, 62, 66, 69, 64, 0, 0, 0] },
  { id: 'river', title: 'The Long Way Home Along the River', artist: 'Loma & Co', colours: ['#8f5f7d', '#f6b38b', '#fff1c9'], beat: 0.22, notes: [72, 0, 0, 71, 69, 0, 67, 0, 65, 0, 0, 67, 69, 0, 0, 0, 72, 0, 0, 74, 76, 0, 72, 0, 71, 0, 69, 0, 67, 0, 0, 0] },
  { id: 'lamps', title: 'Lamps Go On', artist: 'The Harbour Clerks', colours: ['#3c2f55', '#ffcf5c', '#7a4f8f'], beat: 0.2, notes: [60, 67, 72, 67, 60, 67, 72, 0, 62, 69, 74, 69, 62, 69, 74, 0, 64, 71, 76, 71, 64, 71, 76, 0, 65, 72, 77, 72, 67, 0, 0, 0] },
  { id: 'salt', title: 'Salt', artist: 'The Harbour Clerks', colours: ['#dfe9e6', '#e4572e', '#2e5c6e'], beat: 0.28, notes: [57, 0, 64, 0, 69, 0, 64, 0, 55, 0, 62, 0, 67, 0, 62, 0, 53, 0, 60, 0, 65, 0, 60, 0, 57, 64, 69, 64, 57, 0, 0, 0] },
]

/** The sleeve: flat shapes in the colours of the song. */
const Cover = ({ colours: [ground, one, two] }: { colours: string[] }) => (
  <svg viewBox="0 0 64 64" aria-hidden>
    <path fill={ground} d="M0 0h64v64H0z" />
    <circle cx="42" cy="22" r="11" fill={one} />
    <path fill={two} d="M0 44q8-5 16 0t16 0 16 0 16 0v20H0z" />
  </svg>
)

/** The files, written once the page is there. */
function useFiles() {
  const [files, setFiles] = useState<string[]>([])
  useEffect(() => {
    const all = songs.map(({ notes, beat }) => tune(notes, beat))
    setFiles(all)
    return () => all.forEach((url) => URL.revokeObjectURL(url))
  }, [])
  return songs.map(({ id, title, artist, colours, notes, beat }, i) => ({ id, title, artist, src: files[i] ?? '', cover: <Cover colours={colours} />, duration: notes.length * beat + 1.2 }))
}

// A queue one can change. The three dots move a song up or take it off; on a phone the row is drawn aside.
// The song that is on plays to its end, also when it is taken off the list.
export default function Demo() {
  const tracks = useFiles()
  const [ids, setIds] = useState(songs.map((song) => song.id))
  const [song, setSong] = useState<string | null>('rain')
  const without = (id: string) => ids.filter((one) => one !== id)
  const next = (id: string) => {
    const rest = without(id)
    rest.splice(rest.indexOf(song ?? '') + 1, 0, id)
    setIds(rest)
  }
  return (
    <GlassPlaylist
      tracks={ids.flatMap((id) => tracks.find((track) => track.id === id) ?? [])}
      value={song}
      onValueChange={setSong}
      defaultRepeat="all"
      title="Up next"
      trackActions={({ id }) => [
        { label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setIds(without(id)) },
        { label: 'Play next', icon: <Glyph name="arrow-up" />, disabled: id === song, onSelect: () => next(id) },
      ]}
      className="w-[min(22rem,100%)]"
    />
  )
}
