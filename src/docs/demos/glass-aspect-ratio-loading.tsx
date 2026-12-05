import { useEffect, useState } from 'react'

import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'

/** The same flat picture, as large as a photo and as the 24 px copy a server would send with the page. */
const pass = (width: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${(width * 2) / 3}" viewBox="0 0 180 120"><path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/></svg>`,
  )}`

const waits = [
  { name: 'A skeleton' },
  { name: 'Its main colour', placeholder: '#8fb3c4' },
  { name: 'A tiny copy, out of focus', placeholder: pass(24) },
  { name: 'One that never comes', placeholder: '#8fb3c4', lost: true },
]

// What holds the place while a picture is on its way. Press the button to wait for them again: each
// fades in over what waited, and nothing on the page moves. The last one says that it did not come.
export default function Demo() {
  const [here, setHere] = useState(true)
  useEffect(() => {
    if (here) return
    const timer = setTimeout(() => setHere(true), 1800)
    return () => clearTimeout(timer)
  }, [here])
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6 text-sm leading-5 text-neutral-900 dark:text-white">
      <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-5">
        {waits.map(({ name, placeholder, lost }) => (
          <li key={name}>
            <GlassAspectRatio ratio={3 / 2} className="rounded-2xl">
              <GlassImage src={here ? (lost ? 'data:image/png,lost' : pass(1800)) : undefined} alt="A road over a mountain pass" placeholder={placeholder} />
            </GlassAspectRatio>
            <p className="mt-2 px-1 text-neutral-600 dark:text-neutral-400">{name}</p>
          </li>
        ))}
      </ul>
      <GlassButton size="sm" disabled={!here} onClick={() => setHere(false)}>
        Load again
      </GlassButton>
    </div>
  )
}
