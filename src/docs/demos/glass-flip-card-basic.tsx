import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

// Press the card anywhere, or the button in its corner: it turns over. Press again on its way, and it turns
// back from where it is. The coloured shapes are only there for the glass to have something behind it.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-0 left-[12%] -z-10 size-40 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[10%] bottom-0 -z-10 size-48 rounded-full bg-[#ff9f0a]" />
      <GlassFlipCard
        aria-label="Word of the day"
        className="h-56 w-full max-w-80 p-5"
        front={
          <div className="flex h-full flex-col justify-between">
            <p className="text-[13px] font-medium opacity-70">Portuguese</p>
            <div>
              <p lang="pt" className="text-[34px] leading-tight font-semibold tracking-[-0.03em]">
                Saudade
              </p>
              <p className="mt-1 text-sm opacity-70">What does it mean?</p>
            </div>
          </div>
        }
        back={
          <div className="flex h-full flex-col justify-between">
            <p className="text-[13px] font-medium opacity-70">Noun</p>
            <div>
              <p className="text-[17px] leading-6 font-semibold">A longing for someone, or something, that is far away.</p>
              <p lang="pt" className="mt-2 text-sm opacity-70">
                Tenho saudades do mar.
              </p>
            </div>
          </div>
        }
      />
    </div>
  )
}
