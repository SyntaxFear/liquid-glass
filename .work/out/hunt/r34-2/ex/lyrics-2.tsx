'use client'

import { useState } from 'react'

import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'

/** As it stands in an .lrc file. */
const SONG = `[ti:Lullaby for a boat]
[00:01.00]Schlaf, kleines Boot
[00:05.00]Der Hafen hält die Lampe hoch
[00:10.00]Die Netze träumen schon
[00:15.00]
[00:19.00]Schlaf, kleines Boot
[00:24.00]Der Morgen kennt den Weg`

const MEANS = ['Sleep, little boat', 'The harbour holds the lamp up high', 'The nets are dreaming now', undefined, 'Sleep, little boat', 'The morning knows the way']

// The lines come out of an .lrc file, and each has what it means under it. Here the clock is the demo's own
// (`value`): press a line, and it is the one that is sung.
export default function Demo() {
  const [time, setTime] = useState(5)
  return <GlassLyrics value={time} onValueChange={setTime} lines={parseLyrics(SONG).map((line, i) => ({ ...line, translation: MEANS[i] }))} className="h-80 max-w-sm" />
}
