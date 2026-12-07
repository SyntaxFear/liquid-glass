import { useEffect, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Trip = { title: string; about: string; guide: string; note: string }
const trip: Trip = {
  title: 'Three days under Kazbek',
  about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.',
  guide: 'Nino Beridze',
  note: 'Guide, speaks English',
}

/** The valley, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" className="size-full">
    <path fill="#bfe0f5" d="M0 0h320v144H0z" />
    <circle cx="250" cy="34" r="14" fill="#fff" />
    <path fill="#7f9bb3" d="m0 104 58-52 40 34 62-70 70 78 30-26 60 50v26H0z" />
    <path fill="#fff" d="m160 16 24 27-13 6-11-7-12 9-11-10z" />
    <path fill="#4e8a5b" d="M0 112c60-20 110-8 160 2s110 6 160-10v40H0z" />
  </svg>
)

// It loads for three seconds: the shape of the card stands in for it, and one light crosses all of
// its parts. Then the card fades in where the shape was, and nothing moves. Press the button to load
// it again. `fallback` is that shape: other GlassSkeletons, laid out as the card is.
export default function Demo() {
  const [shown, setShown] = useState<Trip | null>(null)
  useEffect(() => {
    if (shown) return
    const id = setTimeout(() => setShown(trip), 3000)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <GlassPanel className="w-full p-2">
        <GlassSkeleton
          loading={!shown}
          label="Loading the trip"
          fallback={
            <>
              <GlassSkeleton shape="block" className="h-36 rounded-[12px]" />
              <span className="block px-2 pt-4 pb-2">
                <GlassSkeleton className="w-4/5 text-[17px] leading-6" />
                <GlassSkeleton lines={3} className="mt-1 text-sm" />
                <span className="mt-4 flex items-center gap-3">
                  <GlassSkeleton shape="circle" className="size-10" />
                  <span className="flex-1">
                    <GlassSkeleton className="w-1/2 text-sm" />
                    <GlassSkeleton className="w-3/4 text-[13px] leading-5" />
                  </span>
                </span>
              </span>
            </>
          }
        >
          {shown && (
            <>
              <div className="h-36 overflow-hidden rounded-[12px]">
                <Picture />
              </div>
              <div className="px-2 pt-4 pb-2">
                <h3 className="text-[17px] leading-6 font-semibold">{shown.title}</h3>
                <p className="mt-1 text-sm opacity-70">{shown.about}</p>
                <div className="mt-4 flex items-center gap-3">
                  <GlassAvatar aria-hidden name={shown.guide} size="lg" />
                  <div>
                    <p className="text-sm font-medium">{shown.guide}</p>
                    <p className="text-[13px] leading-5 opacity-70">{shown.note}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </GlassSkeleton>
      </GlassPanel>
      <GlassButton size="sm" onClick={() => setShown(null)}>Load again</GlassButton>
    </div>
  )
}
