import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

// One large avatar over a cover: `glass` sets it in a rim of clear glass that bends the picture
// behind it, and the dot is cut out of the rim too. The cover is flat colour in plain DOM.
export default function Demo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-black/10 bg-white text-center dark:border-white/15 dark:bg-white/5">
      <div className="relative isolate h-32">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#7cc6fe]">
          <span className="absolute top-4 right-12 size-16 rounded-full bg-[#ffd60a]" />
          <span className="absolute -bottom-52 -left-24 size-80 rounded-full bg-[#0a7d55]" />
          <span className="absolute -right-20 -bottom-60 size-80 rounded-full bg-[#ff6b3d]" />
        </div>
        <GlassAvatar size="2xl" variant="glass" name="Ana Beridze" src={portrait} status="online" className="absolute -bottom-8 left-1/2 -translate-x-1/2" />
      </div>
      <p className="mt-11 text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Ana Beridze</p>
      <p className="mb-6 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Guide, north coast</p>
    </div>
  )
}
