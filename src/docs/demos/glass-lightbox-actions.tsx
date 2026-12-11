import { HugeiconsIcon } from '@hugeicons/react'
import { Download04Icon, Link01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassLightbox, GlassLightboxAction, GlassLightboxImage, type GlassLightboxPicture } from '@/components/liquid-glass/glass-lightbox'

/** A flat picture where you would have a photo: a chair, in the colours it is sold in. */
const chair = (wall: string, floor: string, seat: string, side: string, wood: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 150 120"><path fill="${wall}" d="M0 0h150v120H0z"/><path fill="${floor}" d="M0 88h150v32H0z"/><path fill="${wood}" d="m46 78-6 32h5l8-32zm52 0 8 32h5l-6-32zM56 78l-2 20h4l3-20zm34 0 3 20h4l-2-20z"/><path fill="${seat}" d="M48 22c0-6 4-9 10-9h34c6 0 10 3 10 9l3 42H45z"/><path fill="${side}" d="M36 48c6-2 11 1 12 8l1 10h52l1-10c1-7 6-10 12-8l-5 28c-1 5-4 8-9 8H50c-5 0-8-3-9-8z"/></svg>`,
  )}`

const views = [
  { alt: 'The chair in red', caption: 'Brick, in wool.', src: chair('#e9e2d6', '#cdbfa8', '#c8553d', '#a9442f', '#6b4a2b') },
  { alt: 'The chair in green', caption: 'Moss, in wool.', src: chair('#e4e8dd', '#c3c9b2', '#5d8a6b', '#47705a', '#6b4a2b') },
  { alt: 'The chair in yellow', caption: 'Straw, in linen.', src: chair('#dfe6ea', '#b9c6cc', '#d9a441', '#b9862c', '#4a3524') },
  { alt: 'The chair in blue', caption: 'Dusk, in linen.', src: chair('#efe3dc', '#d4beb1', '#3f6f9f', '#315a83', '#8a5a1c') },
  { alt: 'The chair in dark grey', caption: 'Slate, in wool.', src: chair('#e6e6e8', '#c5c5ca', '#4a4d57', '#393b44', '#8a5a1c') },
]

/** What stands beside Close, for the picture that is open. */
function Actions({ src, alt }: GlassLightboxPicture) {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    await navigator.clipboard.writeText(`https://example.com/chair#${alt.split(' ').at(-1)}`)
    setCopied(src)
  }
  return (
    <>
      <GlassLightboxAction label="Copy link" onClick={copy}>
        <HugeiconsIcon icon={copied === src ? Tick02Icon : Link01Icon} />
      </GlassLightboxAction>
      <GlassLightboxAction label="Download" asChild>
        <a href={src} download={`${alt}.svg`}>
          <HugeiconsIcon icon={Download04Icon} />
        </a>
      </GlassLightboxAction>
    </>
  )
}

// Three of five pictures stand on the page. The third has a number over it, and the two after it have no
// place of their own: go on to them, close, and they sink away where they are instead of flying home.
export default function Demo() {
  return (
    <GlassLightbox actions={(picture) => <Actions {...picture} />}>
      <div className="grid w-full max-w-md grid-cols-3 grid-rows-2 gap-2">
        <GlassLightboxImage {...views[0]} className="col-span-2 row-span-2 aspect-square" />
        <GlassLightboxImage {...views[1]} />
        <GlassLightboxImage {...views[2]}>
          <img src={views[2].src} alt={views[2].alt} className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-black/55 text-lg backdrop-blur-md font-semibold text-white">+{views.length - 3}</span>
        </GlassLightboxImage>
        {views.slice(3).map((view) => (
          <GlassLightboxImage key={view.alt} {...view} className="hidden" />
        ))}
      </div>
    </GlassLightbox>
  )
}
