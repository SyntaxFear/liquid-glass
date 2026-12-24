import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Point a phone's camera at it. The squares run together like drops, and come in from the middle outwards
// when the code is first seen. It is dark on light on a dark page too, and the link stands under it for
// whoever reads this on the phone itself.
// Behind the card, the Press demo's fine grid on the page's own colour: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCard className="flex w-64 flex-col items-center rounded-[56px] p-4 pb-6 text-center">
        <GlassQrCode value="https://tide.app/i/7QK2" label="QR code for tide.app/i/7QK2" className="w-full" />
        <p className="mt-4 text-[17px] leading-6 font-semibold">Night train to Batumi</p>
        <p className="text-[13px] leading-5 opacity-70">tide.app/i/7QK2</p>
      </GlassCard>
    </div>
  )
}
