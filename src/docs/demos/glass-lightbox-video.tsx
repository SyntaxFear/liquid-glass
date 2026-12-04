import { useState } from 'react'

import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const SEA = '<path fill="#f6b38b" d="M0 0h160v90H0z"/><path fill="#f9cba0" d="M0 30h160v28H0z"/><circle cx="118" cy="34" r="10" fill="#fff1c9"/>'
const BOAT = '<path fill="#fdf6ea" d="M62 28v30h20c-2-14-10-25-20-30zm-3 7v23H46c1-10 6-18 13-23z"/><path fill="#c8402f" d="M42 61h46c-3 7-8 9-12 9H52c-5 0-9-4-10-9z"/>'
const WAVES = '<path fill="#2f6f8f" d="M-20 64c10-4 10 4 20 0s10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0v40H-20z"/>'

/** The still: a flat picture where you would have the first frame. */
const still = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90">${SEA}${BOAT}${WAVES}</svg>`)}`

/** Where you would have `<video src="/boat.mp4" controls autoPlay />`: the same picture, moving. */
function Player() {
  const [plays, setPlays] = useState(true)
  const state = plays ? '' : '[animation-play-state:paused]!'
  return (
    <div className="relative overflow-hidden">
      <style>{'@keyframes boat{50%{transform:translateY(3px) rotate(3deg)}}@keyframes waves{to{transform:translateX(20px)}}'}</style>
      <svg viewBox="0 0 160 90" aria-label="A boat on the waves" role="img" className="size-full">
        <g dangerouslySetInnerHTML={{ __html: SEA }} />
        <g className={`origin-[64px_66px] motion-safe:[animation:boat_3s_ease-in-out_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: BOAT }} />
        <g className={`motion-safe:[animation:waves_2.4s_linear_infinite] ${state}`} dangerouslySetInnerHTML={{ __html: WAVES }} />
      </svg>
      <button type="button" aria-label={plays ? 'Pause' : 'Play'} onClick={() => setPlays(!plays)} className="absolute bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-white">
        <Glyph name={plays ? 'pause' : 'play'} className="size-5" />
      </button>
    </div>
  )
}

// The thumbnail is a still. It flies up like any picture, and the player takes its place once it has
// landed; closed, the still flies home. The controls go away after three seconds, the player stays.
export default function Demo() {
  return (
    <GlassLightbox label="Video">
      <GlassLightboxImage src={still} alt="A boat on the waves" caption="Off Batumi, twelve seconds." video={<Player />} className="aspect-video w-full max-w-sm" />
    </GlassLightbox>
  )
}
