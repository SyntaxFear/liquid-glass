import { useEffect, useState } from 'react'

import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'

/** A flat picture where you would have a photo. */
const picture = (width: number, height: number, shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`

const bay = picture(200, 110, '<path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/>')

const notes = `Batumi, four days

Friday   The night train, second carriage. Coffee at the station.
Saturday The botanical garden before noon, it is hot after that.
Sunday   The boat at five. Nino has the tickets.
Monday   Home. The bread is from the shop on Gorgiladze Street.
`
const code = `import { readFile } from 'node:fs/promises'

/** The days of a trip, from its notes. */
export async function daysOf(file: string) {
  const text = await readFile(file, 'utf8')
  return text.split('\\n').filter((line) => /^[A-Z][a-z]+day/.test(line))
}
`

/** Where you would have a recording: a bell that rings three times, written into a WAV file. */
function bell() {
  const rate = 11025
  const size = rate * 4
  const wav = new DataView(new ArrayBuffer(44 + size))
  const head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((word, i) => wav.setUint32(i * 4, word, word < 0x50000000))
  for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128 + 60 * Math.sin((2 * Math.PI * 660 * i) / rate) * Math.exp((-3 * (i % rate)) / rate))
  return new Blob([wav], { type: 'audio/wav' })
}

const files: GlassQuickLookFile[] = [
  { name: 'The bay, in the evening.svg', size: 2_480_000, src: bay, thumbnail: bay },
  { name: 'Four days.txt', size: 312, src: `data:text/plain,${encodeURIComponent(notes)}` },
  { name: 'Harbour bell.wav', size: 44_144 },
  { name: 'days.ts', size: 284, src: `data:text/plain,${encodeURIComponent(code)}` },
  { name: 'Old photos.zip', size: 48_200_000, src: 'data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==' },
]

// Press a file, or the space bar on it: it is looked at without being opened. The arrow keys go to the
// next one, and the space bar or Escape puts it back.
export default function Demo() {
  const [sound, setSound] = useState<Blob>()
  useEffect(() => setSound(bell()), [])
  return (
    <GlassQuickLook files={files.map((file) => (file.name.endsWith('.wav') ? { ...file, src: sound } : file))}>
      <div className="flex max-w-lg flex-wrap justify-center gap-2">
        {files.map((file, i) => (
          <GlassQuickLookItem key={file.name} index={i} />
        ))}
      </div>
    </GlassQuickLook>
  )
}
