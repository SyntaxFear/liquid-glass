import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'

/** A flat picture where you would have a photo: a lighthouse, at the right of a wide one. */
const coast = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="#f7c59f" d="M0 0h180v120H0z"/><path fill="#fbe0c3" d="M0 44h180v30H0z"/><path fill="#2f6f8f" d="M0 80h180v40H0z"/><path fill="#4487a5" d="M0 87h180v3H0zm0 12h180v3H0z"/><path fill="#fdf6ea" d="M30 58v24h16c-1-11-7-20-16-24zm-3 6v18H17c1-8 5-15 10-18z"/><path fill="#8a2f38" d="M14 84h36c-2 5-6 7-10 7H22c-4 0-7-3-8-7z"/><path fill="#4b3b47" d="M100 120c2-20 12-32 30-32s30 14 34 32z"/><path fill="#fff" d="M123 32h14l6 58h-26z"/><path fill="#c8402f" d="M121.700 46h16.600l1.300 13h-19.200zM119 72h22l1.400 14h-24.800z"/><path fill="#2b2b33" d="M120 28h20v5h-20z"/><path fill="#fff4d2" d="M125 18h10v10h-10z"/><path fill="#c8402f" d="m123 18 7-8 7 8z"/></svg>',
)}`

const shapes = [
  { ratio: 1, position: '78% 50%', says: '1, at 78%' },
  { ratio: '4 / 5', position: '0% 50%', says: '4 / 5, at 0%' },
  { ratio: 1, fit: 'contain', says: '1, contain' },
] as const

// One picture in three frames. `position` says which part of it stays in sight where the frame is
// narrower, and `fit="contain"` shows all of it. The child is a plain `<img>` here: any element fills
// the frame, a `<video>` or an `<iframe>` too.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-xl grid-cols-3 items-start gap-3 text-[13px] leading-[18px] sm:gap-5">
      {shapes.map(({ says, ...frame }) => (
        <li key={says}>
          <GlassAspectRatio {...frame} className="rounded-2xl">
            <img src={coast} alt="A lighthouse on a rock, and a boat" />
          </GlassAspectRatio>
          <p className="mt-2 px-1 text-neutral-600 dark:text-neutral-400">{says}</p>
        </li>
      ))}
    </ul>
  )
}
