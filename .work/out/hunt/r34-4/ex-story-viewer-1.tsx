'use client'

import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

/** A flat picture where you would have a photo. */
const picture = (shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160">${shapes}</svg>`)}`

const people = [
  {
    id: 'nino',
    name: 'Nino',
    stories: [
      {
        id: 'bay',
        alt: 'A red boat in a bay at sunset',
        caption: 'Batumi, in the evening',
        when: '2h',
        src: picture('<path fill="#f6b38b" d="M0 0h90v160H0z"/><path fill="#f9cba0" d="M0 58h90v32H0z"/><circle cx="62" cy="74" r="11" fill="#fff1c9"/><path fill="#2f6f8f" d="M0 88h90v72H0z"/><path fill="#fdf6ea" d="M38 66v34h20c-2-16-10-28-20-34z"/><path fill="#c8402f" d="M20 104h48c-3 9-9 12-14 12H32c-5 0-10-4-12-12z"/><path fill="#4d8ba8" d="M0 126h52v4H0zM30 142h60v4H30z"/>'),
      },
      {
        id: 'lamp',
        alt: 'A street lamp over a wet street at night',
        caption: 'Rain again',
        when: '1h',
        src: picture('<path fill="#24304f" d="M0 0h90v160H0z"/><path fill="#33436b" d="M8 40h24v80H8zM62 24h22v96H62z"/><path fill="#ffd98a" d="M14 50h5v7h-5zM22 66h5v7h-5zM68 36h5v7h-5zM76 58h5v7h-5zM68 82h5v7h-5z"/><path fill="#111a30" d="M43 44h4v82h-4z"/><circle cx="45" cy="42" r="9" fill="#fff0b8"/><path fill="#18213b" d="M0 120h90v40H0z"/><path fill="#ffe9a6" d="M30 136h30v3H30zM36 146h18v3H36z"/>'),
      },
      {
        id: 'cat',
        alt: 'A ginger cat on a green sofa',
        when: '20m',
        src: picture('<path fill="#e9e2d3" d="M0 0h90v160H0z"/><path fill="#3f7a62" d="M6 78c0-8 6-12 12-12h54c6 0 12 4 12 12v52H6z"/><path fill="#2f5f4c" d="M0 96h14v40H0zM76 96h14v40H76zM14 112h62v20H14z"/><path fill="#d98841" d="M26 112c0-16 10-24 22-24s20 8 20 24zM32 88l-3-14 9 7h8l9-7-3 14c0 8-5 11-10 11s-10-3-10-11z"/><path fill="#7a4419" d="M38 86h2v3h-2zM46 86h2v3h-2z"/>'),
      },
    ],
  },
  {
    id: 'mateo',
    name: 'Mateo',
    stories: [
      {
        id: 'pass',
        alt: 'A road that winds up to snowy mountains',
        caption: 'Four hours up, one hour down',
        when: '5h',
        src: picture('<path fill="#bfe0ea" d="M0 0h90v160H0z"/><path fill="#7f97a8" d="M-6 100 26 40l20 34 14-22 36 48z"/><path fill="#fff" d="m26 40 9 15-8 4-7-3-3 1zM60 52l8 11-8 3-6-4z"/><path fill="#5f8f5a" d="M0 96h90v64H0z"/><path fill="#efe7d6" d="M36 160c4-16 26-18 22-28s-22-8-18-18 10-8 10-18h4c1 12-8 12-8 18s22 4 24 18-14 14-16 28z"/>'),
      },
      {
        id: 'tent',
        alt: 'A yellow tent under the stars',
        when: '3h',
        src: picture('<path fill="#1c2447" d="M0 0h90v160H0z"/><path fill="#fff" d="M14 22h2v2h-2zM40 12h2v2h-2zM70 30h2v2h-2zM56 48h2v2h-2zM24 56h2v2h-2zM80 62h2v2h-2z"/><path fill="#27493c" d="M0 112h90v48H0z"/><path fill="#f2b93b" d="m45 72 32 52H13z"/><path fill="#a86d12" d="m45 86 12 38H33z"/>'),
      },
    ],
  },
  {
    id: 'ines',
    name: 'Inès',
    stories: [
      {
        id: 'cups',
        alt: 'Two cups of coffee on a round table',
        caption: 'You are late',
        when: '8h',
        src: picture('<path fill="#c96f4a" d="M0 0h90v160H0z"/><circle cx="45" cy="86" r="40" fill="#f3e6d0"/><circle cx="32" cy="78" r="12" fill="#fff"/><circle cx="32" cy="78" r="8" fill="#5b3420"/><circle cx="60" cy="96" r="12" fill="#fff"/><circle cx="60" cy="96" r="8" fill="#5b3420"/><path fill="#d9b98c" d="M40 58h18v6H40z"/>'),
      },
    ],
  },
]

// Press somebody. A press on the picture goes on, one at its first edge goes back; hold it to look for longer.
export default function Demo() {
  return <GlassStoryViewer people={people} />
}
