import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

/** A flat picture where you would have a photo. */
const bay = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1100" viewBox="0 0 200 110"><path fill="#f6b38b" d="M0 0h200v110H0z"/><path fill="#f9cba0" d="M0 32h200v38H0z"/><circle cx="146" cy="38" r="13" fill="#fff1c9"/><path fill="#b0607a" d="m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z"/><path fill="#2f6f8f" d="M0 70h200v40H0z"/><path fill="#3f86a6" d="M0 78h200v4H0zm0 14h200v4H0z"/><path fill="#fff1c9" d="M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z"/><path fill="#fdf6ea" d="M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z"/><path fill="#c8402f" d="M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z"/></svg>',
)}`

// The frame has its shape before the picture is there, so nothing under it moves when it comes; until
// then the picture's main colour holds its place. The caption lies on frosted glass, 8 px in from the
// edge, with corners that run along the frame's.
export default function Demo() {
  return (
    <GlassAspectRatio ratio={3 / 2} caption="The last evening, from the pier at Batumi." className="max-w-md">
      <GlassImage src={bay} alt="A boat with white sails in a bay, the sun low behind the hills" placeholder="#f6b38b" />
    </GlassAspectRatio>
  )
}
